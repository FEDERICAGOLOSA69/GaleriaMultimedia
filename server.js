require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');


const multimediaRoutes = require('./routes/multimediaRoutes');

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/api/multimedia', multimediaRoutes);

app.use(express.static(path.join(__dirname, 'public')));

app.use('/uploads', express.static('uploads'));

app.get('/', (req, res) => {

    res.sendFile(path.join(__dirname, 'public', 'index.html'));

});

console.log("✅ Ruta multimedia cargada");

// Puerto
const PORT = process.env.PORT || 3000;



// Conexión a MongoDB
mongoose.connect(process.env.MONGO_URI)
.then(() => {
    console.log('✅ Conectado a MongoDB Atlas');
})
.catch((error) => {
    console.log('❌ Error de conexión:', error);
});

// Ruta de prueba
// app.get('/', (req, res) => {
//     res.send('Servidor funcionando correctamente 🚀');
// });

app.get('/api/test', (req, res) => {
    res.send('SI FUNCIONA');
});

// Iniciar servidor
app.listen(PORT, () => {
    console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
});