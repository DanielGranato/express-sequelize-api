'use strict';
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
      Pessoa.hasMany(models.Matricula, {
        foreignKey: 'estudante_id',
        as: 'matriculas',
      });
    }
  }
  Pessoa.init({
    nome: DataTypes.STRING,
    email: DataTypes.STRING,
    cpf: DataTypes.STRING,
    ativo: DataTypes.BOOLEAN,
    role: DataTypes.STRING
  }, {
    sequelize,
    modelName: 'Pessoa',
    tableName: 'pessoas',
    paranoid: true,
  });
  return Pessoa;
};