const Controller = require('./Controller');
const CategoriaServices = require('../services/CategoriaServices');

const categoriaServices = new CategoriaServices();

class CategoriaController extends Controller {
  constructor() {
    // Entrega o service de categoria ao controller genérico
    super(categoriaServices);
  }

  // Métodos específicos de Categoria entram aqui
}

module.exports = CategoriaController;
