const Services = require('./Services');

class CursoServices extends Services {
  constructor() {
    // Nome igual ao modelName do model: database['Curso']
    super('Curso');
  }

  // Métodos específicos de Curso entram aqui
}

module.exports = CursoServices;
