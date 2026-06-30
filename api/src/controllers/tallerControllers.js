import Taller from '../models/Taller.js';

// GET /api/Talleres -> retorna todas las Tallers
const getAll = async (req, res) => {
  try {
    const talleres = await Taller.findAll();
    res.json(talleres);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al obtener los Talleres' });
  }
};

// GET /api/Tallers/:id -> retorna una Taller por id o 404
const getById = async (req, res) => {
  try {
    const { id } = req.params;
    const taller = await Taller.findByPk(id);

    if (!taller) {
      return res.status(404).json({ error: 'Taller no encontrado' });
    }

    res.json(taller);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al obtener el taller' });
  }
};

export { getAll, getById };
