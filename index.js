import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import db from "./config/database.js";
import router from "./routes/index.js";
import swaggerUi from "swagger-ui-express";
import { apiDocumentation } from "./docs/apiDocs.js";

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(apiDocumentation));
// --- BARU: Agar folder 'public' bisa dibuka di browser ---
app.use(express.static("public")); 
// --------------------------------------------------------

app.use(router);

(async () => {
    try {
        await db.authenticate();
        console.log('Database Connected... (Aman terkendali!)');
    } catch (error) {
        console.error('Connection error:', error);
    }
})();

const port = process.env.APP_PORT || 5000;
app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});