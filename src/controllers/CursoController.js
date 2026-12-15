const Controller = require('./Controller');
const CursoServices = require('../services/CursoServices');

const cursoServices = new CursoServices();

class CursoController extends Controller {
  constructor() {
    // Entrega o service de curso ao controller genérico
    super(cursoServices);
  }

  // Métodos específicos de Curso entram aqui
}

module.exports = CursoController;
