const mysql = require('mysql2/promise');

const pool = mysql.createPool({
  host: '10.0.6.39',
  user: 'estudiante',
  password: 'Informatica-165', // Cambia según tu configuración MySQL
  database: 'web_reservas',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// Probar conexión
pool.getConnection()
  .then(connection => {
    console.log('✅ Conexión a MySQL exitosa');
    connection.release();
  })
  .catch(err => {
    console.error('❌ Error conectando a MySQL:', err.message);
  });

module.exports = pool;
