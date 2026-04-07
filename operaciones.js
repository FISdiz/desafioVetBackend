const fs = require("fs");

function registroCitas(nombre, edad, animal, color, enfermedad) {
    const nuevaCita = {
        nombre: nombre,
        edad: edad,
        animal: animal,
        color: color,
        enfermedad: enfermedad,
    };
    // 1. Leer el archivo y convertirlo en arreglo de JS
    const citas = JSON.parse(fs.readFileSync("citas.json", "utf-8"));

    // 2. Agregar la nueva cita al arreglo
    citas.push(nuevaCita);

    // 3. Convertir el arreglo a string JSON y sobreescribir el archivo
    fs.writeFileSync("citas.json", JSON.stringify(citas, null, 2));
}

function leerCitas(archivoCitas) {
    const citas = JSON.parse(fs.readFileSync(archivoCitas, "utf-8"));
    console.log(citas);
}

module.exports = {
    registrar: registroCitas,
    leer: leerCitas,
};
