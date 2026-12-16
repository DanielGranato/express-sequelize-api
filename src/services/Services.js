// Service genérico: serve para qualquer model.
// Cada service específico diz, no construtor, qual model usar.
const database = require('../database/models');

class Services {
  constructor(nomeDoModel) {
    // Nome do model, igual ao modelName (ex.: 'Pessoa')
    this.model = nomeDoModel;
  }

  // Busca todos os registros do model (SELECT * FROM tabela)
  // O where é opcional: sem ele, traz tudo.
  async pegaTodosOsRegistros(where = {}) {
    return database[this.model].findAll({ where: { ...where } });
  }

  // Busca todos os registros aplicando um escopo definido no model
  // (ex.: 'todosOsRegistros' em Pessoa)
  async pegaRegistrosPorEscopo(escopo) {
    return database[this.model].scope(escopo).findAll();
  }

  // Busca um registro pela chave primária; devolve null se não existir
  async pegaUmRegistroPorId(id) {
    return database[this.model].findByPk(id);
  }

  // Busca um registro por qualquer condição (ex.: { id: 1, estudante_id: 2 })
  async pegaUmRegistro(where) {
    return database[this.model].findOne({ where: { ...where } });
  }

  // Busca e conta ao mesmo tempo: devolve { count, rows }.
  // Aceita as opções do findAndCountAll (where, limit, order, group...).
  async pegaEContaRegistros(options) {
    return database[this.model].findAndCountAll({ ...options });
  }

  // Cria um registro novo (INSERT) e devolve o registro criado
  async criaRegistro(dadosDoRegistro) {
    return database[this.model].create(dadosDoRegistro);
  }

  // Atualiza os registros que atendem ao where (UPDATE ... WHERE ...)
  // Devolve true se algum registro foi alterado, false se o id não existe
  // O terceiro parâmetro é opcional: quando recebe uma transação, o update
  // faz parte dela (só vale se a transação inteira for confirmada).
  async atualizaRegistro(dadosAtualizados, where, transacao = null) {
    const [quantidadeAtualizada] = await database[this.model].update(
      dadosAtualizados,
      { where: { ...where }, transaction: transacao },
    );
    return quantidadeAtualizada > 0;
  }

  // Apaga o registro com o id informado (DELETE ... WHERE id)
  // Devolve true se algum registro foi apagado, false se o id não existe
  async excluiRegistro(id) {
    const quantidadeApagada = await database[this.model].destroy({ where: { id } });
    return quantidadeApagada > 0;
  }
}

module.exports = Services;
