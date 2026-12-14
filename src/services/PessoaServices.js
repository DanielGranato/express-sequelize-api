const Services = require('./Services');

class PessoaServices extends Services {
  constructor() {
    // Passa 'Pessoa' para o construtor do Services: database['Pessoa']
    super('Pessoa');
  }

  // Métodos específicos de Pessoa entram aqui
}

module.exports = PessoaServices;
