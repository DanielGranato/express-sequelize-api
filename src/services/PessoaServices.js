const Services = require('./Services');

class PessoaServices extends Services {
  constructor() {
    // Passa 'Pessoa' para o construtor do Services: database['Pessoa']
    super('Pessoa');
  }

  // Lista todas as pessoas, ativas e inativas (ignora o defaultScope)
  async pegaPessoasEscopoTodos() {
    return super.pegaRegistrosPorEscopo('todosOsRegistros');
  }

  // Matrículas confirmadas ('matriculado') de um estudante.
  // Devolve null se a pessoa não existir.
  async pegaMatriculasAtivasPorEstudante(id) {
    const estudante = await super.pegaUmRegistroPorId(id);
    if (!estudante) {
      return null;
    }
    // MIXIN: getAulasMatriculadas() não foi escrito por nós. O Sequelize o criou
    // a partir do alias 'aulasMatriculadas' em models/pessoa.js ("get" + alias),
    // já com o filtro status = 'matriculado' da associação.
    return estudante.getAulasMatriculadas();
  }

  // Todas as matrículas de um estudante, de qualquer status.
  async pegaTodasAsMatriculasPorEstudante(id) {
    const estudante = await super.pegaUmRegistroPorId(id);
    if (!estudante) {
      return null;
    }
    // MIXIN: getTodasAsMatriculas(), do alias 'todasAsMatriculas'.
    return estudante.getTodasAsMatriculas();
  }
}

module.exports = PessoaServices;
