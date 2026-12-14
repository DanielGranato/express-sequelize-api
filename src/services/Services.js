// Service genérico: serve para qualquer model.
// Cada service específico diz, no construtor, qual model usar.
const database = require('../models');

class Services {
  constructor(nomeDoModel) {
    // Nome do model, igual ao modelName (ex.: 'Pessoa')
    this.model = nomeDoModel;
  }

  // Busca todos os registros do model (SELECT * FROM tabela)
  async pegaTodosOsRegistros() {
    return database[this.model].findAll();
  }
}

module.exports = Services;
