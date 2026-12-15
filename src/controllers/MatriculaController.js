const Controller = require('./Controller');
const MatriculaServices = require('../services/MatriculaServices');

const matriculaServices = new MatriculaServices();

class MatriculaController extends Controller {
  constructor() {
    // Entrega o service de matricula ao controller genérico
    super(matriculaServices);
  }

  // Métodos específicos de Matricula entram aqui
}

module.exports = MatriculaController;
