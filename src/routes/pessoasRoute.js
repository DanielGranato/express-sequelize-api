const { Router } = require('express');
const PessoaController = require('../controllers/PessoaController');

const router = Router();

// GET /pessoas -> lista todas as pessoas
router.get('/pessoas', PessoaController.pegaTodasAsPessoas);

module.exports = router;
