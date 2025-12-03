const bcrypt = require("bcrypt");
const jwt = require('jsonwebtoken');
const multer = require('../middleware/upload')
const JWT_SECRET = process.env.JWT_SECRET
const User = require("../model/user_model");
const path = require("path");
const fs = require('fs')

exports.register = async (req,res) => {
    const { username , password} = req.body
    console.log(username+""+password)
    if(!username || !password) return res.status(400).json({message: "Missing username or password"})
    try {
        const existing = await User.checkuser(username);
        if(existing) return res.status(400).json({message: "username already exists"});
        const hashed = await bcrypt.hash(password,10)   
        console.log(username,hashed)
        const id = await User.regis(username,hashed)
        res.status(201).json({message: "user registered successfully",id: id.toString()})
    } catch (e) {
        console.log(e);
        res.status(500).json({message: "registration failed",error: e.message})
    }
}

exports.login = async (req,res) => {
    const {username,password} = req.body
    console.log(req.body)
    try {  
        const user = await User.checkuser(username);
        if(!user) return res.status(400).json({message: "username or password invalid "}) 
        const ok = await bcrypt.compare(password, user.password);
        if(!ok) return res.status(400).json({message: "username or password invalid  "})
        const token = jwt.sign(
            { id: user.id_user , username: user.username},
            JWT_SECRET  ,
            {expiresIn: "12h"}
        );
        const profile = { id: user.id_user , username: user.username};
        res.status(200).json({token,profile})
    } catch (e) {
        console.log(e);
        res.status(500).json({message: "login failed",error: e.message});
    }
};

exports.deleteuser = async (req,res) => {
    const {id} = req.params
    const jwt = req.headers.jwt
    console.log(id,jwt)
    try {
        if(jwt == null) return res.status(401).json({message: "access denind"})
        const rm = await User.deleteuser(id)
        res.status(200).json({message: "delete successfully"})
    } catch (e) {
        console.log(e);
        res.status(500).json({message: "delete failed",error: e.message})
    }        
}

exports.updateuser = async (req,res) => {
    const {id} = req.params;
    const {username, type} = req.body;
    const jwt = req.headers.jwt;

    console.log(id, username, type, jwt);

    try {
        if(!jwt) return res.status(401).json({message: "access denied"});
        
        const existing = await User.checkuser(username);
        if(existing) return res.status(400).json({message: "username already exists"});
        
        await User.updateuser(id, username);
        res.status(200).json({message: "update success"});
    } catch (e) {
        console.log(e);
        res.status(500).json({message: "update failed", error: e.message});
    }
}

exports.userdata = async (req,res) => {
    try{
        const data = await User.userdata()
        if(!data) return res.status(400).json({message: "fetch data failed"});
        res.status(200).json({message: "success sended data",data: data})
    } catch (e) {
        console.log(e);
        res.status(500).json({message: "data send failed",error: e.message});
    }
}

exports.upload = async (req, res) => {
    const jwt = req.body.jwt
    if(jwt == null) return res.status(401).json({message: "access denind"})
        try {
    const id = req.params.id;
    if(!req.file) return res.status(400).json({message: "no file upload"})
        const upload = req.file
        const filename = upload.filename;
        if (req.file) {
            const basePath = `${req.protocol}://${req.get('host')}/public/image/`;

            // check user
            const existing = await User.checkid(id);

            // ลบไฟล์เก่า (ถ้ามีและอยู่ในโฟลเดอร์ upload)
            if (existing && existing.img_user && existing.img_user.startsWith(basePath)) {

                // ดึงชื่อไฟล์เก่า
                const oldFilename = existing.img_user.replace(basePath, '');

                // path แบบเต็มของไฟล์เก่า
                const oldFilePath = path.join(__dirname, '../public/image/', oldFilename);
                
                fs.unlink(oldFilePath, (err) => {
                    if (err) {
                        console.error('Error deleting old image:', err.message);
                    }
                });
            }
            
            // อัปเดตชื่อไฟล์ใหม่ลงใน body
            upload.img_user = `${basePath}${filename}`;
        }
        
        // เรียก DB update
        await User.upload(req.file.filename,id);
        console.log(filename)
        console.log(id)

        res.status(200).json({ message: "upload success"});

    } catch (e) {
        console.log(e);
        res.status(500).json({ message: "update failed", error: e.message });
    }
};
