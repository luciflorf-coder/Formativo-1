import { Gremio, Aventurero } from '../models/index.js';

// GET ALL 
export const obtenerGremios = async (req, res) => {
  try {
    const gremios = await Gremio.findAll({
      include: [{ model: Aventurero, as: 'aventureros' }]
    });
    return res.status(200).json(gremios);
  } catch (error) {
    return res.status(500).json({ mensaje: 'Error al obtener los gremios', error: error.message });
  }
};

// GET 
export const obtenerGremioPorId = async (req, res) => {
  try {
    const { id } = req.params;
    const gremio = await Gremio.findByPk(id, {
      include: [{ model: Aventurero, as: 'aventureros' }]
    });

    if (!gremio) {
      return res.status(404).json({ mensaje: `No existe un gremio con el ID ${id}` });
    }

    return res.status(200).json(gremio);
  } catch (error) {
    return res.status(500).json({ mensaje: 'Error al buscar el gremio', error: error.message });
  }
};

// POST 
export const crearGremio = async (req, res) => {
  try {
    const { nombre, ciudadSede, rangoMinimo } = req.body;

    if (!nombre || !ciudadSede) {
      return res.status(400).json({ mensaje: 'Los campos nombre y ciudadSede son obligatorios' });
    }

    const nuevoGremio = await Gremio.create({ nombre, ciudadSede, rangoMinimo });
    return res.status(201).json(nuevoGremio);
  } catch (error) {
    if (error.name === 'SequelizeValidationError' || error.name === 'SequelizeUniqueConstraintError') {
      return res.status(400).json({
        mensaje: 'Error de validación en los datos enviados',
        detalles: error.errors.map(e => e.message)
      });
    }
    return res.status(500).json({ mensaje: 'Error al crear el gremio', error: error.message });
  }
};

// PUT 
export const actualizarGremio = async (req, res) => {
  try {
    const { id } = req.params;
    const gremio = await Gremio.findByPk(id);

    if (!gremio) {
      return res.status(404).json({ mensaje: `No existe un gremio con el ID ${id}` });
    }

    // Al llamar .update() sobre la instancia, devuelve el objeto actualizado directamente
    await gremio.update(req.body);
    return res.status(200).json(gremio);
  } catch (error) {
    if (error.name === 'SequelizeValidationError' || error.name === 'SequelizeUniqueConstraintError') {
      return res.status(400).json({
        mensaje: 'Error de validación al actualizar',
        detalles: error.errors.map(e => e.message)
      });
    }
    return res.status(500).json({ mensaje: 'Error al actualizar el gremio', error: error.message });
  }
};

// DELETE 
export const eliminarGremio = async (req, res) => {
  try {
    const { id } = req.params;
    const gremio = await Gremio.findByPk(id);

    if (!gremio) {
      return res.status(404).json({ mensaje: `No existe un gremio con el ID ${id}` });
    }

    await gremio.destroy();
    return res.status(200).json({ mensaje: 'Gremio eliminado correctamente' });
  } catch (error) {
    if (error.name === 'SequelizeForeignKeyConstraintError') {
      return res.status(409).json({
        mensaje: 'No se puede eliminar el gremio porque tiene aventureros registrados'
      });
    }
    return res.status(500).json({ mensaje: 'Error al eliminar el gremio', error: error.message });
  }
};