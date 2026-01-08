import { Sequelize } from "sequelize";
import dotenv from "dotenv";

dotenv.config();

const db = new Sequelize(process.env.DB_NAME, process.env.DB_USER, "", { // <-- GANTI DISINI
    host: process.env.DB_HOST,
    dialect: process.env.DB_DIALECT,
    logging: false 
});

export default db;