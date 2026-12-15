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
}

module.exports = MatriculaController;
