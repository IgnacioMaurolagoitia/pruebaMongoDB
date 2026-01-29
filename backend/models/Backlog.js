const mongoose = require('mongoose');

const BacklogSchema = new mongoose.Schema({
  titulo: String,
  descripcion: String,
  tecnologia: String,
  estado: String,
  fechaOriginal: Date,
  fechaBorrado: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Backlog', BacklogSchema);