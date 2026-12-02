const URL_BASE = "http://localhost:3000/tareas";

async function probarAPI() {
    console.log("1. Consultar todas");
    let res = await fetch(URL_BASE);
    console.log(await res.json());

    console.log("2. Crear nueva tarea");
    res = await fetch(URL_BASE, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ titulo: "Subir proyecto a GitHub" })
    });
    console.log(await res.json());

    console.log("3. Consultar por id (id 3)");
    res = await fetch(`${URL_BASE}/3`);
    console.log(await res.json());

    console.log("4. Actualizar tarea (id 2)");
    res = await fetch(`${URL_BASE}/2`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            titulo: "Tarea 2 actualizada",
            completada: true
        })
    });
    console.log(await res.json());

    console.log("5. Eliminar tarea (id 1)");
    res = await fetch(`${URL_BASE}/1`, {
        method: "DELETE"
    });
    console.log(await res.json());

    console.log("Resultado final en memoria");
    res = await fetch(URL_BASE);
    console.log(await res.json());
}

probarAPI();