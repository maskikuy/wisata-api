// File: middleware/Auth.js
import User from "../models/UserModel.js";

// 1. Satpam Pengecek API KEY (Apakah dia terdaftar?)
export const verifyApiKey = async (req, res, next) => {
    // Kita cek apakah user mengirim key lewat query url (?apikey=...)
    // atau lewat header
    const key = req.query.apikey || req.headers['api-key'];

    if(!key) return res.status(401).json({msg: "Maaf, Anda tidak punya akses! Masukkan API Key."});

    const user = await User.findOne({
        where: {
            api_key: key
        }
    });

    if(!user) return res.status(403).json({msg: "API Key tidak valid!"});

    // Kalau ketemu, simpan data user ke dalam request biar bisa dipake selanjutnya
    req.user = user;
    next(); // Lanjut ke proses berikutnya
}

// 2. Satpam Khusus ADMIN (Apakah dia bos?)
export const adminOnly = async (req, res, next) => {
    const user = req.user; // Ambil data user dari fungsi verifyApiKey di atas

    if(user.role !== "admin") {
        return res.status(403).json({msg: "Akses Ditolak! Khusus Admin."});
    }

    next(); // Silakan masuk bos
}