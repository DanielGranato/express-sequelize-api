const Controller = require('./Controller');
const PessoaServices = require('../services/PessoaServices');

const pessoaServices = new PessoaServices();

class PessoaController extends Controller {
  constructor() {
    // Entrega o service de pessoa ao controller genérico
    super(pessoaServices);
  }

  // GET /pessoas/:estudanteId/matriculas -> matrículas de um estudante
  async pegaMatriculas(req, res) {
    const { estudanteId } = req.params;
    try {
      const listaMatriculas = await pessoaServices.pegaMatriculasPorEstudante(
        Number(estudanteId),
      );
      if (!listaMatriculas) {
        return res.status(404).json({ mensagem: 'Registro não encontrado' });
      }
      return res.status(200).json(listaMatriculas);
    } catch (erro) {
      return res.status(500).json({ erro: erro.message });
    }
  }
}

module.exports = PessoaController;
