import mongoose from 'mongoose';
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

import {Alumnos} from './Backend/Controller/controller.js';

dotenv.config();
mongoose.connect(process.env.url_db)
.then(() => console.log('Conexión exitosa a la base de datos'))
.catch((error) => console.error('Error al conectar a la base de datos:', error));

const app = express();
app.use(cors());
app.listen(4000, () => console.log('Servidor iniciado en el puerto 4000'));

Alumnos ();
