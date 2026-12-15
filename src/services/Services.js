// Service genérico: serve para qualquer model.
// Cada service específico diz, no construtor, qual model usar.
const database = require('../database/models');

class Services {
  constructor(nomeDoModel) {
    // Nome do model, igual ao modelName (ex.: 'Pessoa')
    this.model = nomeDoModel;
  }

  // Busca todos os registros do model (SELECT * FROM tabela)
  async pegaTodosOsRegistros() {
    return database[this.model].findAll();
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

  // Cria um registro novo (INSERT) e devolve o registro criado
  async criaRegistro(dadosDoRegistro) {
    return database[this.model].create(dadosDoRegistro);
  }

  // Atualiza o registro com o id informado (UPDATE ... WHERE id)
  // Devolve true se algum registro foi alterado, false se o id não existe
  async atualizaRegistro(dadosAtualizados, id) {
    const [quantidadeAtualizada] = await database[this.model].update(
      dadosAtualizados,
      { where: { id } },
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
