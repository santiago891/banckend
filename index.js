import express from 'express';
import indexRoutes from './routes/indexRoutes.js'

const app = express();


app.listen(4000);
app.use(indexRoutes)


console.log('Servidor corriendo en el puerto 4000');







