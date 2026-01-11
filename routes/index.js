import express from "express";
import { getUsers, Register } from "../controllers/Users.js";
import { getUsers, Register, Login } from "../controllers/Users.js";
import { 
    getSpots, 
    getSpotById, 
    createSpot, 
    deleteSpot 
} from "../controllers/TourismSpots.js";


// Import Satpam yang baru dibuat
import { verifyApiKey, adminOnly } from "../middleware/Auth.js";

const router = express.Router();

// --- ROUTE USER ---
router.get('/users', getUsers); // Bisa dilihat siapa aja (buat ngecek)
router.post('/users', Register); // Daftar bebas
router.post('/login', Login);

// --- ROUTE WISATA (DENGAN KEAMANAN) ---

// 1. Melihat Data: Bebas (Publik)
router.get('/spots', getSpots);
router.get('/spots/:id', getSpotById);

// 2. Menambah Data: Harus Punya API Key & Harus ADMIN
// Urutannya: Cek Key dulu -> Cek Role Admin -> Baru boleh Create
router.post('/spots', verifyApiKey, adminOnly, createSpot);

// 3. Menghapus Data: Harus Punya API Key & Harus ADMIN
router.delete('/spots/:id', verifyApiKey, adminOnly, deleteSpot);

export default router;