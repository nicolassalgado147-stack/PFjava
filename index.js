const express = require('express');
const app = express();

// 1. CONFIGURACIÓN DEL PUERTO
const PORT = 3000;

// 2. MIDDLEWARES DE LA APLICACIÓN
// Middleware para parsear bodies de solicitudes con formato URL-encoded
app.use(express.urlencoded({ extended: true }));
// Middleware para parsear bodies de solicitudes con formato JSON (necesario para la API de reportes)
app.use(express.json()); 

// 3. DEFINICIÓN DE RUTAS/APIs

// Rutas/APIs existentes
app.use('/pacientes', require('./routes/pacientes'));
app.use('/doctores', require('./routes/doctores'));
app.use('/enfermeros', require('./routes/enfermeros'));
app.use('/citas', require('./routes/citas'));
app.use('/habitaciones', require('./routes/habitaciones'));
app.use('/medicamentos', require('./routes/medicamentos'));
app.use('/especialidades', require('./routes/especialidades'));
app.use('/areas', require('./routes/areas'));
app.use('/historiales', require('./routes/historiales'));
app.use('/estado', require('./routes/estado'));

// Nueva ruta para generar y enviar reportes (Debe existir el archivo routes/reportes.js)
app.use('/reportes', require('./routes/reportes')); 


// Ruta principal (Home)
app.get('/', (req, res) => {
    res.send(
        `
        <h1>Sistema Hospitalario</h1>
        <ul>
            <li><a href="/pacientes">Pacientes</a></li>
            <li><a href="/doctores">Doctores</a></li>
            <li><a href="/enfermeros">Enfermeros</a></li>
            <li><a href="/citas">Citas</a></li>
            <li><a href="/habitaciones">Habitaciones</a></li>
            <li><a href="/medicamentos">Medicamentos</a></li>
            <li><a href="/especialidades">Especialidades</a></li>
            <li><a href="/areas">Areas</a></li>
            <li><a href="/historiales">Historiales</a></li>
            <li><a href="/estado">Estado</a></li>
            <li><a href="/reportes/send">Enviar Reporte (POST)</a></li>
        </ul>
        `
    );
});


// 4. INICIALIZACIÓN DEL SERVIDOR
app.listen(PORT, () => {
    console.log(`Servidor escuchando en http://localhost:${PORT}`);
});