const express = require('express');
const router = express.Router();
const Task = require('../models/Task');
const Backlog = require('../models/Backlog');
const mongoose = require('mongoose');

// obtener las tareas
router.get('/', async (req, res) => {
  try {
    const tasks = await Task.find().sort({ fecha: -1 });
    res.status(200).json(tasks);
  } catch (error) {
    res.status(500).json({ error: 'Error obteniendo tareas' });
  }
});

// crear tareas
router.post('/', async (req, res) => {
  try {
    const { titulo, descripcion, tecnologia, estado } = req.body;

    if (!titulo) {
      return res.status(400).json({ error: 'Título obligatorio' });
    }

    if (estado && !['pending', 'done'].includes(estado)) {
      return res.status(400).json({ error: 'Estado no válido' });
    }

    const task = new Task({
      titulo,
      descripcion,
      tecnologia,
      estado
    });

    await task.save();
    res.status(201).json(task);

  } catch (error) {
    res.status(500).json({ error: 'Error creando tarea' });
  }
});

// actualizar tareas (estado)
router.patch('/:id', async (req, res) => {
  const { id } = req.params;
  const { estado } = req.body;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ error: 'ID inválido' });
  }

  if (!['pending', 'done'].includes(estado)) {
    return res.status(400).json({ error: 'Estado no válido' });
  }

  try {
    const updatedTask = await Task.findByIdAndUpdate(
      id,
      { estado },
      { new: true }
    );

    if (!updatedTask) {
      return res.status(404).json({ error: 'Tarea no encontrada' });
    }

    res.status(200).json(updatedTask);

  } catch (error) {
    res.status(500).json({ error: 'Error actualizando estado' });
  }
});

// borrar tarea y añadirla al backlog
router.delete('/:id', async (req, res) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ error: 'ID inválido' });
  }

  try {
    const task = await Task.findById(id);
    if (!task) {
      return res.status(404).json({ error: 'Tarea no encontrada' });
    }

    const backlogEntry = new Backlog({
      titulo: task.titulo,
      descripcion: task.descripcion,
      tecnologia: task.tecnologia,
      estado: task.estado,
      fechaOriginal: task.fecha
    });

    await backlogEntry.save();
    await Task.findByIdAndDelete(id);

    res.status(200).json({
      mensaje: 'Tarea eliminada y guardada en backlog',
      backlog: backlogEntry
    });

  } catch (error) {
    res.status(500).json({ error: 'Error eliminando tarea' });
  }
});

module.exports = router;