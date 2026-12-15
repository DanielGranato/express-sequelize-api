const Services = require('./Services');

class MatriculaServices extends Services {
  constructor() {
    // Nome igual ao modelName do model: database['Matricula']
    super('Matricula');
  }

  // Métodos específicos de Matricula entram aqui
}

module.exports = MatriculaServices;
