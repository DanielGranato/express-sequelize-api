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

  // Devolve as matrículas de um estudante, ou null se a pessoa não existir.
  async pegaMatriculasPorEstudante(id) {
    const estudante = await super.pegaUmRegistroPorId(id);
    if (!estudante) {
      return null;
    }
    // MIXIN: getMatriculas() não foi escrito por nós. O Sequelize o criou
    // porque, em models/pessoa.js, definimos
    //   Pessoa.hasMany(models.Matricula, { as: 'matriculas', ... })
    // O nome vem do alias: "get" + "Matriculas".
    return estudante.getMatriculas();
  }
}

module.exports = PessoaServices;
