const { Router } = require('express');
const PessoaController = require('../controllers/PessoaController');

const MatriculaController = require('../controllers/MatriculaController');

const pessoaController = new PessoaController();
const matriculaController = new MatriculaController();

const router = Router();

// As arrow functions mantêm o "this" do controller dentro dos métodos
router.get('/pessoas', (req, res) => pessoaController.pegaTodos(req, res));
// /pessoas/todos precisa vir antes de /pessoas/:id, senão "todos" seria lido como id
router.get('/pessoas/todos', (req, res) => pessoaController.pegaTodasAsPessoas(req, res));
router.get('/pessoas/:id', (req, res) => pessoaController.pegaUmPorId(req, res));
router.post('/pessoas', (req, res) => pessoaController.criaNovo(req, res));
router.put('/pessoas/:id', (req, res) => pessoaController.atualiza(req, res));
router.delete('/pessoas/:id', (req, res) => pessoaController.exclui(req, res));

// Rotas aninhadas: matrículas de um estudante
router.get('/pessoas/:estudanteId/matriculas', (req, res) => pessoaController.pegaMatriculas(req, res));
router.post('/pessoas/:estudanteId/matriculas', (req, res) => matriculaController.criaParaEstudante(req, res));

module.exports = router;
