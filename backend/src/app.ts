import cors from "cors";
import express from "express";
/* import { verificarAuth } from "./middleware/auth.js"; */
import { getDatabase } from "./module/sqlitedb/dbInstance.js";

const app = express();

app.use(
    cors({
        origin: process.env.CORS_ORIGIN,
        credentials: true,
    })
);

app.use(express.json());


app.get("/health", async (req, res) => {
    try {
        const db = getDatabase();

        await db.consultar?.("SELECT 1");

        return res.json({
            status: "ok",
            timestamp: new Date(),
        });

    } catch (err) {
        console.error("❌ Healthcheck falhou:", err);

        return res.status(500).json({
            status: "erro",
            mensagem: "Sistema instável",
        });
    }
});

app.get("/crash", (req, res) => {
    res.json({ mensagem: "Crashando em 2s..." });

    setTimeout(() => {
        throw new Error("CRASH INTENCIONAL");
    }, 2000);
});

app.use((err: any, req: any, res: any, next: any) => {
    console.error("❌ Erro interno:", err);

    res.status(500).json({
        sucesso: false,
        mensagem: "Erro interno no servidor. Contate o suporte."
    });
});

export default app;