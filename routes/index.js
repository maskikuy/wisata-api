import express from "express";
import { getUsers, Register } from "../controllers/Users.js";

// PERHATIKAN BARIS DI BAWAH INI:
// Pastikan mengambil dari "../controllers/TourismSpots.js"
// BUKAN dari "../models/..."
// Kalau nama file kamu TourismSpot.js (tanpa S), ubah jadi begini:
import { 
    getSpots, 
    getSpotById, 
    createSpot, 
    deleteSpot 
} from "../controllers/TourismSpots.js"; // <-- Sesuaikan tulisan ini

const router = express.Router();

// --- ROUTE USER ---
router.get('/users', getUsers);
router.post('/users', Register);

// --- ROUTE WISATA ---
router.get('/spots', getSpots);
router.get('/spots/:id', getSpotById);
router.post('/spots', createSpot);
router.delete('/spots/:id', deleteSpot);

export default router;