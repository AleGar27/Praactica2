import { Tabla } from "../models/alumnos.models.js"

Tabla.create({
    nombre: "Jennifer",
    edad: 20,
    
})

export const test  = () => console.log("Funciona el controlador")