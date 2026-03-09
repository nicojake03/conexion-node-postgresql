const { Pool } = require('pg');

// Reemplazar con tus propias credenciales
const pool = new Pool({
  user: 'postgres',
  host: 'localhost',
  database: 'postgres',
  password: '1234',
  port: 5432
});

async function verificarConexion() {
  try {

    const client = await pool.connect();

    console.log("✅ Conexión a PostgreSQL exitosa");

    client.release();

  } catch (err) {

    console.error("❌ Error al conectar a PostgreSQL");
    console.error(err);

  }
}

verificarConexion();