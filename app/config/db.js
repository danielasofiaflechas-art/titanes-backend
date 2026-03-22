import mysql from 'mysql2/promise';

// Aquí creamos la conexión
const pool = mysql.createPool({
  host: 'localhost',      
  user: 'root',           // Usuario por defecto de MySQL
  password: '',           
  database: 'prueba288', 
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

export default pool;