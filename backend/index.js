require('dotenv').config();
const express = require('express');
const mysql = require('mysql2'); // Usamos mysql2 para tu DB de Aiven
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// Creamos la conexión con los detalles de tu imagen
const connection = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  port: process.env.DB_PORT,
  ssl: {
    rejectUnauthorized: false // Importante para que Aiven acepte la conexión
  }
});

connection.connect((err) => {
  if (err) {
    console.error('Error conectando al conjuro: ' + err.stack);
    return;
  }
  console.log('¡Conectado exitosamente a la base de datos de Aiven!');
});

// Ruta de prueba
app.get('/test', (req, res) => {
  connection.query('SELECT "Hola desde el conjuro" AS mensaje', (error, results) => {
    if (error) throw error;
    res.json(results[0]);
  });
});

// Función para crear la tabla si no existe
const crearTabla = () => {
  const sql = `
    CREATE TABLE IF NOT EXISTS usuarios (
      id INT AUTO_INCREMENT PRIMARY KEY,
      nombre VARCHAR(100),
      email VARCHAR(100)
    )`;
  
  connection.query(sql, (err, result) => {
    if (err) throw err;
    console.log("Tabla 'usuarios' lista en el conjuro.");
  });
};

crearTabla();

app.listen(3000, () => {
  console.log('Servidor escuchando en http://localhost:3000');
});

// Ruta para registrar un nuevo usuario
app.post('/usuarios', (req, res) => {
  const { nombre, email } = req.body;
  const sql = 'INSERT INTO usuarios (nombre, email) VALUES (?, ?)';
  
  connection.query(sql, [nombre, email], (err, result) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json({ mensaje: "Usuario guardado", id: result.insertId });
  });
});

// Ruta para ver todos los usuarios
app.get('/usuarios', (req, res) => {
  connection.query('SELECT * FROM usuarios', (err, results) => {
    if (err) throw err;
    res.json(results);
  });
});