import { Schema, model } from "mongoose";
const alumnoSchema = new Schema({
    Alumno:String,
    Materias:String,
    Calificaciones:Number,
    Faltas:Number,
    Promedio:Number,
    Grado:Number})
export const Tabla_Alumnos = model('Registro de Alumnos ', alumnoSchema);