const Sequelize = require('sequelize');

const Controller = require('./Controller');
const MatriculaServices = require('../services/MatriculaServices');

const matriculaServices = new MatriculaServices();

class MatriculaController extends Controller {
  constructor() {
    // Entrega o service de matricula ao controller genérico
    super(matriculaServices);
  }

  // POST /pessoas/:estudante_id/matriculas -> matricula o estudante da URL
  // O estudante_id vem da rota, não do corpo da requisição.
  async criaParaEstudante(req, res) {
    const { estudante_id } = req.params;
    const dadosDaMatricula = { ...req.body, estudante_id: Number(estudante_id) };
    try {
      const novaMatricula = await matriculaServices.criaRegistro(dadosDaMatricula);
      return res.status(201).json(novaMatricula);
    } catch (erro) {
      return res.status(500).json({ erro: erro.message });
    }
  }

  // GET /pessoas/:estudante_id/matriculas/confirmadas
  // Devolve { count, rows }: o total de matrículas confirmadas do estudante
  // e as linhas da página (limit), da mais nova para a mais antiga.
  async pegaMatriculasPorEstudante(req, res) {
    const { estudante_id } = req.params;
    try {
      const listaMatriculasPorEstudante = await matriculaServices.pegaEContaRegistros({
        where: {
          estudante_id: Number(estudante_id),
          status: 'matriculado',
        },
        limit: 2,
        order: [['id', 'DESC']],
      });
      return res.status(200).json(listaMatriculasPorEstudante);
    } catch (erro) {
      return res.status(500).json({ erro: erro.message });
    }
  }

  // GET /pessoas/matriculas/lotadas
  // Cursos cujo número de matrículas confirmadas atingiu a lotação.
  async pegaCursosLotados(req, res) {
    const lotacaoCurso = 2;
    try {
      const cursosLotados = await matriculaServices.pegaEContaRegistros({
        where: {
          status: 'matriculado',
        },
        attributes: ['curso_id'],
        // Agrupa as matrículas por curso e só mantém os grupos com
        // quantidade >= lotação (HAVING filtra depois do GROUP BY)
        group: ['curso_id'],
        having: Sequelize.literal(`count(curso_id) >= ${lotacaoCurso}`),
      });
      // Com group, o count vem como lista: [{ curso_id, count }]
      return res.status(200).json(cursosLotados.count);
    } catch (erro) {
      return res.status(500).json({ erro: erro.message });
    }
  }
}

module.exports = MatriculaController;
