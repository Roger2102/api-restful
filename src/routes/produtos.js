const express = require('express');
const router = express.Router();
const {
  listarProdutos,
  buscarProduto,
  criarProduto,
  atualizarProduto,
  deletarProduto
} = require('../controllers/produtos.controller');

router.get('/',      listarProdutos);
router.get('/:id',   buscarProduto);
router.post('/',     criarProduto);
router.put('/:id',   atualizarProduto);
router.delete('/:id',deletarProduto);

module.exports = router;