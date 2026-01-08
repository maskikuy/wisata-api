// File: controllers/TourismSpots.js
import TourismSpot from "../models/TourismSpotModel.js";

// 1. MELIHAT SEMUA WISATA
export const getSpots = async (req, res) => {
    try {
        const response = await TourismSpot.findAll();
        res.status(200).json(response);
    } catch (error) {
        res.status(500).json({msg: error.message});
    }
}

// 2. MELIHAT DETAIL 1 WISATA
export const getSpotById = async (req, res) => {
    try {
        const response = await TourismSpot.findOne({
            where: {
                id: req.params.id
            }
        });
        res.status(200).json(response);
    } catch (error) {
        res.status(500).json({msg: error.message});
    }
}

// 3. MENAMBAH WISATA BARU
export const createSpot = async (req, res) => {
    const { name, description, city, latitude, longitude, image_url } = req.body;
    try {
        await TourismSpot.create({
            name: name,
            description: description,
            city: city,
            latitude: latitude,
            longitude: longitude,
            image_url: image_url
        });
        res.status(201).json({msg: "Data Wisata Berhasil Ditambahkan!"});
    } catch (error) {
        res.status(400).json({msg: error.message});
    }
}

// 4. MENGHAPUS WISATA
export const deleteSpot = async (req, res) => {
    try {
        await TourismSpot.destroy({
            where: {
                id: req.params.id
            }
        });
        res.status(200).json({msg: "Data Wisata Dihapus"});
    } catch (error) {
        res.status(400).json({msg: error.message});
    }
}