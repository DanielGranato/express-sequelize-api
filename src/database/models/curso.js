'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Curso extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // Um curso pertence a uma pessoa (o docente).
      Curso.belongsTo(models.Pessoa, {
        foreignKey: 'docente_id',
        as: 'docente',
      });
      // Um curso pertence a uma categoria.
      Curso.belongsTo(models.Categoria, {
        foreignKey: 'categoria_id',
      });
      // Um curso tem muitas matrículas.
      // matricula.curso_id guarda o id do curso.
      Curso.hasMany(models.Matricula, {
        foreignKey: 'curso_id',
      });
    }
  }
  Curso.init({
    titulo: DataTypes.STRING,
    descricao: DataTypes.STRING,
    data_inicio: DataTypes.DATEONLY
  }, {
    sequelize,
    modelName: 'Curso',
    tableName: 'cursos',
    paranoid: true,
  });
  return Curso;
};