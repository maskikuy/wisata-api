// File: controllers/Users.js
import User from "../models/UserModel.js";
import bcrypt from "bcrypt";
import { v4 as uuidv4 } from "uuid"; // Alat pembuat kode unik

// 1. Fungsi untuk MENDAFTAR (Register)
export const Register = async (req, res) => {
    const { name, email, password, confPassword } = req.body;

    // Cek apakah password dan confirm password sama
    if (password !== confPassword) return res.status(400).json({msg: "Password dan Confirm Password tidak cocok"});

    // Enkripsi password (biar aman)
    const salt = await bcrypt.genSalt();
    const hashPassword = await bcrypt.hash(password, salt);

    // GENERATE API KEY (Ini fitur utama tugasmu)
    // Hasilnya bakal kayak: "sk-8923-kwnd-2384..."
    const newApiKey = "sk-" + uuidv4(); 

    try {
        await User.create({
            name: name,
            email: email,
            password: hashPassword,
            api_key: newApiKey // Simpan API Key ke database
        });
        res.json({
            msg: "Register Berhasil!",
            your_api_key: newApiKey // Tampilkan key ke user
        });
    } catch (error) {
        console.log(error);
        res.status(400).json({msg: "Email sudah terdaftar atau error lain"});
    }
}

// 2. Fungsi untuk MELIHAT SEMUA USER (Buat ngecek aja)
export const getUsers = async (req, res) => {
    try {
        const users = await User.findAll({
            attributes: ['id', 'name', 'email', 'api_key'] // Kita intip API Key mereka
        });
        res.json(users);
    } catch (error) {
        console.log(error);
    }
}
export const Login = async (req, res) => {
    try {
        // 1. Cari user berdasarkan email
        const user = await User.findOne({
            where: {
                email: req.body.email
            }
        });

        // 2. Kalau email tidak ada
        if(!user) return res.status(404).json({msg: "Email tidak ditemukan!"});

        // 3. Cek Password (Perbandingan langsung)
        if(req.body.password !== user.password) {
            return res.status(400).json({msg: "Password Salah!"});
        }

        // 4. Login Sukses -> Kirimkan API KEY-nya lagi
        res.status(200).json({
            msg: "Login Berhasil!",
            name: user.name,
            role: user.role,
            your_api_key: user.api_key  // <-- Ini yang paling penting
        });

    } catch (error) {
        res.status(500).json({msg: error.message});
    }
}