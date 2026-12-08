import { Aventurero, Gremio } from '../models/index.js';

// GET ALL
export const obtenerAventureros = async (req, res) => {
  try {
    const aventureros = await Aventurero.findAll({
      include: [{ model: Gremio, as: 'gremio' }]
    });
    return res.status(200).json(aventureros);
  } catch (error) {
    return res.status(500).json({ mensaje: 'Error al obtener los aventureros', error: error.message });
  }
};

// GET 
export const obtenerAventureroPorId = async (req, res) => {
  try {
    const { id } = req.params;
    const aventurero = await Aventurero.findByPk(id, {
      include: [{ model: Gremio, as: 'gremio' }]
    });

    if (!aventurero) {
      return res.status(404).json({ mensaje: `No existe un aventurero con el ID ${id}` });
    }

    return res.status(200).json(aventurero);
  } catch (error) {
    return res.status(500).json({ mensaje: 'Error al buscar el aventurero', error: error.message });
  }
};

// POST 
export const crearAventurero = async (req, res) => {
  try {
    const { nombre, clase, nivel, gremioId } = req.body;

    if (!nombre || !clase || !gremioId) {
      return res.status(400).json({ mensaje: 'Los campos nombre, clase y gremioId son obligatorios' });
    }

    const gremioExiste = await Gremio.findByPk(gremioId);
    if (!gremioExiste) {
      return res.status(404).json({ mensaje: `El gremio con ID ${gremioId} no existe` });
    }

    const nuevoAventurero = await Aventurero.create({ nombre, clase, nivel, gremioId });
    return res.status(201).json(nuevoAventurero);
  } catch (error) {
    if (error.name === 'SequelizeValidationError') {
      return res.status(400).json({
        mensaje: 'Error de validación en los datos enviados',
        detalles: error.errors.map(e => e.message)
      });
    }
    return res.status(500).json({ mensaje: 'Error al crear el aventurero', error: error.message });
  }
};

// PUT 
export const actualizarAventurero = async (req, res) => {
  try {
    const { id } = req.params;
    const { gremioId } = req.body;

    const aventurero = await Aventurero.findByPk(id);
    if (!aventurero) {
      return res.status(404).json({ mensaje: `No existe un aventurero con el ID ${id}` });
    }

    if (gremioId !== undefined) {
      const gremioExiste = await Gremio.findByPk(gremioId);
      if (!gremioExiste) {
        return res.status(404).json({ mensaje: `El gremio con ID ${gremioId} no existe` });
      }
    }

    await aventurero.update(req.body);
    return res.status(200).json(aventurero);
  } catch (error) {
    if (error.name === 'SequelizeValidationError') {
      return res.status(400).json({
        mensaje: 'Error de validación al actualizar',
        detalles: error.errors.map(e => e.message)
      });
    }
    return res.status(500).json({ mensaje: 'Error al actualizar el aventurero', error: error.message });
  }
};

// DELETE 
export const eliminarAventurero = async (req, res) => {
  try {
    const { id } = req.params;
    const aventurero = await Aventurero.findByPk(id);

    if (!aventurero) {
      return res.status(404).json({ mensaje: `No existe un aventurero con el ID ${id}` });
    }

    await aventurero.destroy();
    return res.status(200).json({ mensaje: 'Aventurero eliminado correctamente' });
  } catch (error) {
    return res.status(500).json({ mensaje: 'Error al eliminar el aventurero', error: error.message });
  }
};