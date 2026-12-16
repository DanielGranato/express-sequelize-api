'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    // Soft delete: o registro some das consultas, mas continua no banco
    await queryInterface.addColumn('categorias', 'deletedAt', {
      allowNull: true,
      type: Sequelize.DATE,
    });
  },

  async down(queryInterface) {
    await queryInterface.removeColumn('categorias', 'deletedAt');
  },
};
