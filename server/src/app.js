const express = require('express');
const supabase = require('./config/db');

const app = express();

app.get('/', async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('computer')
      .select('id')
      .limit(1);

    if (error) throw error;

    res.json({ message: 'Conexión a la base de datos OK', sampleComputerId: data[0]?.id || null });
  } catch (error) {
    console.error('Error conectando a la base:', error);
    res.status(500).json({ message: 'Error conectando a la base de datos' });
  }
});

module.exports = app;
