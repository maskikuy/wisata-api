import express from "express";
// 1. Pastikan Login di-import dari controller
import { getUsers, Register, Login } from "../controllers/Users.js"; 

import { 
    getSpots, 
    getSpotById, 
    createSpot, 
    deleteSpot 
} from "../controllers/TourismSpots.js";
import { verifyApiKey, adminOnly } from "../middleware/Auth.js";

const router = express.Router();

// --- ROUTE USER ---
router.get('/users', getUsers);
router.post('/users', Register);

// 2. INI KUNCI PENTINGNYA (Route Login) 👇
router.post('/login', Login); 
// ----------------------------------------

// --- ROUTE WISATA ---
router.get('/spots', getSpots);
router.get('/spots/:id', getSpotById);
router.post('/spots', verifyApiKey, adminOnly, createSpot);
router.delete('/spots/:id', verifyApiKey, adminOnly, deleteSpot);

export default router;