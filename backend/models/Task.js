const mongoose = require('mongoose');

const TaskSchema = new mongoose.Schema({
  titulo: { type: String, required: true },
  descripcion: { type: String, default: '' },
  tecnologia: {
    type: String,
    enum: ['Java', 'JS', 'Python', 'C#', 'Other'],
    default: 'Other'
  },
  estado: {
    type: String,
    enum: ['pending', 'done'],
    default: 'pending'
  },
  fecha: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Task', TaskSchema);
