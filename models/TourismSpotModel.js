// File: models/TourismSpotModel.js
import { Sequelize } from "sequelize";
import db from "../config/database.js";

const { DataTypes } = Sequelize;

// Mendefinisikan struktur tabel tourism_spots
const TourismSpot = db.define('tourism_spots', {
    name: {
        type: DataTypes.STRING,
        allowNull: false
    },
    description: {
        type: DataTypes.TEXT
    },
    city: {
        type: DataTypes.STRING
    },
    latitude: {
        type: DataTypes.FLOAT,
        allowNull: false
    },
    longitude: {
        type: DataTypes.FLOAT,
        allowNull: false
    },
    image_url: {
        type: DataTypes.STRING
    }
}, {
    freezeTableName: true
});

// PENTING: Ini yang bikin error tadi hilang (export default)
export default TourismSpot;