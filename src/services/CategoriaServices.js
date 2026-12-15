const Services = require('./Services');

class CategoriaServices extends Services {
  constructor() {
    // Nome igual ao modelName do model: database['Categoria']
    super('Categoria');
  }

  // Métodos específicos de Categoria entram aqui
}

module.exports = CategoriaServices;
