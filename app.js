const express = require('express');
const cors = require('cors');
const multer = require('multer')
const app = express();
const path = require('path')
const dotenv = require('dotenv');
dotenv.config();

const port = process.env.PORT

app.use(cors());
app.use(express.json());    
app.use(express.urlencoded({extended:true}));

app.use('/public', express.static(path.join(__dirname, 'public')));


app.get('/',(req,res)=>{
    res.status(404).json({success: false, message: "เปิดบริการแล้ว"});
});

app.use('/api/auth',require("./routes/authroutes"));

app.listen(port,()=>{
    console.log(`server started at port ${port}`);
}); 