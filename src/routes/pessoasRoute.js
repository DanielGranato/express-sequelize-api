const { Router } = require('express');
const PessoaController = require('../controllers/PessoaController');

const pessoaController = new PessoaController();

const router = Router();

// GET /pessoas -> lista todas as pessoas
// A arrow function mantém o "this" do controller dentro do método
router.get('/pessoas', (req, res) => pessoaController.pegaTodos(req, res));

module.exports = router;
