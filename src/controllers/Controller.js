// Controller genérico: recebe o service da entidade e serve para qualquer model.
class Controller {
  constructor(entidadeService) {
    this.entidadeService = entidadeService;
  }

  // Lista todos os registros da entidade
  async pegaTodos(req, res) {
    try {
      const listaDeRegistros = await this.entidadeService.pegaTodosOsRegistros();
      return res.status(200).json(listaDeRegistros);
    } catch (erro) {
      return res.status(500).json({ erro: erro.message });
    }
  }
}

module.exports = Controller;
