const Controller = require('./Controller');
const PessoaServices = require('../services/PessoaServices');

const pessoaServices = new PessoaServices();

class PessoaController extends Controller {
  constructor() {
    // Entrega o service de pessoa ao controller genérico
    super(pessoaServices);
  }

  // GET /pessoas/todos -> todas as pessoas, ativas e inativas
  async pegaTodasAsPessoas(req, res) {
    try {
      const listaTodasAsPessoas = await pessoaServices.pegaPessoasEscopoTodos();
      return res.status(200).json(listaTodasAsPessoas);
    } catch (erro) {
      return res.status(500).json({ erro: erro.message });
    }
  }

  // PUT /pessoas/:estudante_id/cancela -> desativa o estudante e
  // cancela todas as matrículas dele
  async cancelaRegistroEstudante(req, res) {
    const { estudante_id } = req.params;
    try {
      const cancelou = await pessoaServices.cancelaPessoaEMatriculas(
        Number(estudante_id),
      );
      if (!cancelou) {
        return res.status(404).json({ mensagem: 'Registro não encontrado' });
      }
      return res.status(200).json({
        mensagem: `matrículas ref. estudante ${estudante_id} canceladas`,
      });
    } catch (erro) {
      return res.status(500).json({ erro: erro.message });
    }
  }

  // GET /pessoas/:estudante_id/matriculas -> matrículas confirmadas
  async pegaMatriculasAtivas(req, res) {
    const { estudante_id } = req.params;
    try {
      const listaMatriculas = await pessoaServices.pegaMatriculasAtivasPorEstudante(
        Number(estudante_id),
      );
      if (!listaMatriculas) {
        return res.status(404).json({ mensagem: 'Registro não encontrado' });
      }
      return res.status(200).json(listaMatriculas);
    } catch (erro) {
      return res.status(500).json({ erro: erro.message });
    }
  }

  // GET /pessoas/:estudante_id/matriculas/todos -> todas as matrículas
  async pegaTodasAsMatriculas(req, res) {
    const { estudante_id } = req.params;
    try {
      const listaMatriculas = await pessoaServices.pegaTodasAsMatriculasPorEstudante(
        Number(estudante_id),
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
