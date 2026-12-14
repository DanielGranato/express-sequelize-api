const Controller = require('./Controller');
const PessoaServices = require('../services/PessoaServices');

const pessoaServices = new PessoaServices();

class PessoaController extends Controller {
  constructor() {
    // Entrega o service de pessoa ao controller genérico
    super(pessoaServices);
  }

  // Métodos específicos de Pessoa entram aqui
}

module.exports = PessoaController;
