const { Op } = require('sequelize');

const Controller = require('./Controller');
const CursoServices = require('../services/CursoServices');

const cursoServices = new CursoServices();

class CursoController extends Controller {
  constructor() {
    // Entrega o service de curso ao controller genérico
    super(cursoServices);
  }

  // GET /cursos?data_inicial=2023-01-01&data_final=2023-12-31
  // Filtra os cursos pela data de início. Os dois filtros são opcionais.
  async pegaCursos(req, res) {
    const { data_inicial, data_final } = req.query;
    const where = {};

    if (data_inicial || data_final) {
      where.data_inicio = {};
    }
    // Op.gte = maior ou igual (>=)
    if (data_inicial) {
      where.data_inicio[Op.gte] = data_inicial;
    }
    // Op.lte = menor ou igual (<=)
    if (data_final) {
      where.data_inicio[Op.lte] = data_final;
    }

    try {
      const listaCursos = await cursoServices.pegaTodosOsRegistros(where);
      return res.status(200).json(listaCursos);
    } catch (erro) {
      return res.status(500).json({ erro: erro.message });
    }
  }
}

module.exports = CursoController;
