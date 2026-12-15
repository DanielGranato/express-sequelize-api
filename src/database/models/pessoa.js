'use strict';
const isCpfValido = require('../../utils/validaCpfHelper');

const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Pessoa extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // Uma pessoa (docente) ministra muitos cursos.
      // cursos.docente_id guarda o id da pessoa.
      Pessoa.hasMany(models.Curso, {
        foreignKey: 'docente_id',
        as: 'cursosMinistrados',
      });
      // Uma pessoa (estudante) tem muitas matrículas.
      // matricula.estudante_id guarda o id da pessoa.
      // Esta versão traz só as matrículas confirmadas (scope).
      // Mixin gerado: getAulasMatriculadas()
      Pessoa.hasMany(models.Matricula, {
        foreignKey: 'estudante_id',
        scope: { status: 'matriculado' },
        as: 'aulasMatriculadas',
      });
      // Mesma relação, sem filtro: traz todas as matrículas.
      // Mixin gerado: getTodasAsMatriculas()
      Pessoa.hasMany(models.Matricula, {
        foreignKey: 'estudante_id',
        as: 'todasAsMatriculas',
      });
    }
  }
  Pessoa.init({
    nome: {
      type: DataTypes.STRING,
      validate: {
        len: {
          args: [3, 30],
          msg: 'o campo nome deve ter entre 3 e 30 caracteres',
        },
      },
    },
    email: {
      type: DataTypes.STRING,
      validate: {
        isEmail: {
          args: true,
          msg: 'formato do email inválido',
        },
      },
    },
    cpf: {
      type: DataTypes.STRING,
      validate: {
        // Validador próprio: roda junto com os validadores do Sequelize
        cpfEhValido: (cpf) => {
          if (!isCpfValido(cpf)) throw new Error('numero de CPF inválido');
        },
      },
    },
    ativo: DataTypes.BOOLEAN,
    role: DataTypes.STRING
  }, {
    sequelize,
    modelName: 'Pessoa',
    tableName: 'pessoas',
    paranoid: true,
    // Escopo padrão: toda consulta de Pessoa traz só as ativas
    defaultScope: {
      where: {
        ativo: true,
      },
    },
    // Escopos nomeados: .scope('todosOsRegistros') ignora o filtro acima
    scopes: {
      todosOsRegistros: {
        where: {},
      },
    },
  });
  return Pessoa;
};