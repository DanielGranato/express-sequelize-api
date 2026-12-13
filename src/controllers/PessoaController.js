// index.js de models devolve um objeto com todos os models (database.Pessoa, ...)
const database = require('../models');

class PessoaController {
  // Lista todas as pessoas da tabela "pessoas"
  static async pegaTodasAsPessoas(req, res) {
    try {
      // findAll() equivale a "SELECT * FROM pessoas"
      const listaDePessoas = await database.Pessoa.findAll();
      return res.status(200).json(listaDePessoas);
    } catch (erro) {
      return res.status(500).json({ erro: erro.message });
    }
  }
}

module.exports = PessoaController;
