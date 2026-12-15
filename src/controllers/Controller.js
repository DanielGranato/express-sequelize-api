const converteIds = require('../utils/conversorDeStringHelper');

// Controller genérico: recebe o service da entidade e serve para qualquer model.
class Controller {
  constructor(entidadeService) {
    this.entidadeService = entidadeService;
  }

  // GET /entidade -> lista todos os registros
  async pegaTodos(req, res) {
    try {
      const listaDeRegistros = await this.entidadeService.pegaTodosOsRegistros();
      return res.status(200).json(listaDeRegistros);
    } catch (erro) {
      return res.status(500).json({ erro: erro.message });
    }
  }

  // GET /entidade/:id -> busca um registro
  async pegaUmPorId(req, res) {
    const { id } = req.params;
    try {
      const umRegistro = await this.entidadeService.pegaUmRegistroPorId(Number(id));
      if (!umRegistro) {
        return res.status(404).json({ mensagem: 'Registro não encontrado' });
      }
      return res.status(200).json(umRegistro);
    } catch (erro) {
      return res.status(500).json({ erro: erro.message });
    }
  }

  // GET com vários params na rota (ex.: /pessoas/:estudante_id/matriculas/:id)
  // Todos os params viram condições do where, então o registro precisa
  // bater com o estudante E com o id.
  async pegaUm(req, res) {
    const where = converteIds({ ...req.params });
    try {
      const umRegistro = await this.entidadeService.pegaUmRegistro(where);
      if (!umRegistro) {
        return res.status(404).json({ mensagem: 'Registro não encontrado' });
      }
      return res.status(200).json(umRegistro);
    } catch (erro) {
      return res.status(500).json({ erro: erro.message });
    }
  }

  // POST /entidade -> cria um registro com os dados do corpo da requisição
  async criaNovo(req, res) {
    const dadosParaCriacao = req.body;
    try {
      const novoRegistroCriado = await this.entidadeService.criaRegistro(dadosParaCriacao);
      return res.status(201).json(novoRegistroCriado);
    } catch (erro) {
      return res.status(500).json({ erro: erro.message });
    }
  }

  // PUT /entidade/:id -> atualiza um registro
  // Os params da rota (id, estudante_id...) formam o where do update.
  async atualiza(req, res) {
    const where = converteIds({ ...req.params });
    const dadosAtualizados = req.body;
    try {
      const foiAtualizado = await this.entidadeService.atualizaRegistro(
        dadosAtualizados,
        where,
      );
      if (!foiAtualizado) {
        return res.status(404).json({ mensagem: 'Registro não encontrado' });
      }
      return res.status(200).json({ mensagem: 'Atualizado com sucesso' });
    } catch (erro) {
      return res.status(500).json({ erro: erro.message });
    }
  }

  // DELETE /entidade/:id -> apaga um registro
  async exclui(req, res) {
    const { id } = req.params;
    try {
      const foiExcluido = await this.entidadeService.excluiRegistro(Number(id));
      if (!foiExcluido) {
        return res.status(404).json({ mensagem: 'Registro não encontrado' });
      }
      return res.status(200).json({ mensagem: 'Excluído com sucesso' });
    } catch (erro) {
      return res.status(500).json({ erro: erro.message });
    }
  }
}

module.exports = Controller;
