import Libro from '../models/Libro.js';

// GET /api/Libros -> retorna todas las Libros
const getAll = async (req, res) => {
  try {
    const libros = await Libro.findAll();
    res.json(libros);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al obtener los Libros' });
  }
};

// GET /api/Libros/:id -> retorna una Libro por id o 404
const getById = async (req, res) => {
  try {
    const { id } = req.params;
    const libro = await Libro.findByPk(id);

    if (!libro) {
      return res.status(404).json({ error: 'Libro no encontrado' });
    }

    res.json(libro);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al obtener el libro' });
  }
};

export { getAll, getById };
