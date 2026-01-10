import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import db from "./config/database.js";
import router from "./routes/index.js";
import swaggerUi from "swagger-ui-express";
import { apiDocumentation } from "./docs/apiDocs.js";

// PENTING: Import model harus ada biar tabelnya dibuat
import User from "./models/UserModel.js";
import TourismSpot from "./models/TourismSpotModel.js";

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(apiDocumentation));
app.use(express.static("public")); 

app.use(router);

(async () => {
    try {
        await db.authenticate();
        console.log('Database Connected... (Aman terkendali!)');
        
        // --- BAGIAN BARU (RESET DATABASE) ---
        // Perintah ini akan menghapus tabel lama & bikin baru dengan kolom 'city'
        //await db.sync({ force: true });
        console.log("✅ Tabel berhasil di-reset! Kolom 'city' sudah ada.");
        // ------------------------------------

    } catch (error) {
        console.error('Connection error:', error);
    }
})();

const port = process.env.APP_PORT || 5000;
app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});