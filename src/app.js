import express from "express"; 
import cors from "cors";
import TareasRouter from "./service/TareasService.js";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.send("API de Tareas funcionando correctamente");
});

app.use("/tareas", TareasRouter);

export default app;