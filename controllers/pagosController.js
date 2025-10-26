const db = require('../config/db');

const getPagos = async (req, res) => {
  try {
    const [rows] = await db.query('SELECT nombre FROM pagos;');
    res.json(rows);
  } catch (error) {
    console.error('Error al obtener pagos:', error);
    res.status(500).json({ error: 'Error al consultar la base de datos' });
  }
};

module.exports = { getPagos };
