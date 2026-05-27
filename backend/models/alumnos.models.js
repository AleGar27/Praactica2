import {Schema, model} from "mongoose"

const Esqueleto = new Schema({
    nombre: String,
    edad: Number,
    
})   


export const Tabla = new model("Tabla de alumnos reprobados", Esqueleto)