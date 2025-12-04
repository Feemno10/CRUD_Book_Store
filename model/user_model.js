const {pool} = require("./conn");

async function checkuser(username) {
    const conn = await pool.getConnection();
    try {
        const rows = await conn.query("SELECT * FROM user WHERE username = ?",[username]);
        return rows[0] || null;
    } finally { conn.release() }
}

async function checkid(id) {
    const conn = await pool.getConnection();
    try {
        const rows = await conn.query("SELECT * FROM user WHERE id_u = ?",[id]);
        return rows[0] || null;
    } finally { conn.release() }
}


async function regis(username, password) {
    const conn = await pool.getConnection();
    try {
        const result = await conn.query(
            "INSERT INTO user (username, password) VALUES (?, ?)",
            [username, password]
        );
        return result.insertId; // ส่งกลับ id ของ user
    } finally {
        conn.release();
    }
}

async function deleteuser(id) {
    const conn = await pool.getConnection();
    try {
        const d = await conn.query(
            "DELETE FROM user WHERE id_u = ?",
            [id]
        )
    } finally {
        {conn.release()}
    }
}

async function userdata() {
    const conn = await pool.getConnection();
    try {
        const result = await conn.query("SELECT * FROM user");
        return result;
    } finally { conn.release() }
}

async function updateuser(id,username) {
    const conn = await pool.getConnection();
    try {
        const update = await conn.query(
            "UPDATE user SET username = ? WHERE id_u = ?",
            [username,id]
        )
    } finally { conn.release() }
}

async function upload(imageUrl, id) {
    const conn = await pool.getConnection();
    try {
        const result = await conn.query(
            "UPDATE user SET img_user = ? WHERE id_u = ?",
            [imageUrl, id]
        );
        return result.affectedRows > 0;
    } finally {
        conn.release();
    }
}



module.exports = {checkuser, regis , deleteuser , userdata, updateuser, upload , checkid}