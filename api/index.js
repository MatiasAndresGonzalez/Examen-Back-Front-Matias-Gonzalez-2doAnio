import dotenv from 'dotenv';
import express from 'express';
import cors from 'cors';
import sequelize from './src/models/index.js';

import libroRoutes from './src/routes/libroRoutes.js';
import tallerRoutes from './src/routes/tallerRoutes.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.use('/api/libros', libroRoutes);
app.use('/api/talleres', tallerRoutes);

sequelize
    .authenticate()
    .then(() => {
        console.log('Conexion a la base de datos OK');
        // sequelize.sync({ alter: true }); // descomentar para sincronizar modelos (lo hace el alumno manualmente)
        app.listen(PORT, () => {
            console.log(`Servidor corriendo en http://localhost:${PORT}`);
        });
    })
    .catch((error) => {
        console.error('Error al conectar la base de datos:', error.message);
    });
