import { Router } from "express";

const TareasRouter = Router();

const tareas = [
    {
        id: 1,
        titulo: "Tarea 1",
        completada: false
    },
    {
        id: 2,
        titulo: "Tarea 2",
        completada: false
    }
];

let ultimoId = 2;

TareasRouter.get("/", (req, res) => {
    return res.status(200).json(tareas);
});

TareasRouter.get("/:id", (req, res) => {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
        return res.status(400).json({ error: "El ID debe ser un número válido" });
    }
    const tarea = tareas.find(t => t.id === id);
    if (!tarea) {
        return res.status(404).json({ error: "Tarea no encontrada" });
    }
    return res.status(200).json(tarea);
});

TareasRouter.post("/", (req, res) => {
    const { titulo } = req.body;
    if (!titulo || typeof titulo !== "string" || titulo.trim() === "") {
        return res.status(400).json({ error: "El título es obligatorio y debe ser texto válido" });
    }
    ultimoId++;
    const nuevaTarea = {
        id: ultimoId,
        titulo: titulo.trim(),
        completada: false
    };
    tareas.push(nuevaTarea);
    return res.status(201).json(nuevaTarea);
});

TareasRouter.patch("/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const { titulo, completada } = req.body;
    if (isNaN(id)) {
        return res.status(400).json({ error: "El ID debe ser un número válido" });
    }
    if (!titulo || typeof titulo !== "string" || titulo.trim() === "") {
        return res.status(400).json({ error: "El título es obligatorio y debe ser texto válido" });
    }
    if (typeof completada !== "boolean") {
        return res.status(400).json({ error: "El campo 'completada' es obligatorio y debe ser true o false" });
    }
    const tarea = tareas.find(t => t.id === id);
    if (!tarea) {
        return res.status(404).json({ error: "Tarea no encontrada" });
    }
    tarea.titulo = titulo.trim();
    tarea.completada = completada;
    return res.status(200).json(tarea);
});

TareasRouter.delete("/:id", (req, res) => {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
        return res.status(400).json({ error: "El ID debe ser un número válido" });
    }
    const indice = tareas.findIndex(t => t.id === id);
    if (indice === -1) {
        return res.status(404).json({ error: "Tarea no encontrada" });
    }
    const [tareaEliminada] = tareas.splice(indice, 1);
    return res.status(200).json({
        mensaje: "Tarea eliminada correctamente",
        tarea: tareaEliminada
    });
});

export default TareasRouter;