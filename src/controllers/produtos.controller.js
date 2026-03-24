let produtos = require('../data/produtos');

// GET /produtos — listar todos
const listarProdutos = (req, res) => {
  res.status(200).json({
    sucesso: true,
    total: produtos.length,
    dados: produtos
  });
};

// GET /produtos/:id — buscar por ID
const buscarProduto = (req, res) => {
  const id = parseInt(req.params.id);
  const produto = produtos.find(p => p.id === id);

  if (!produto) {
    return res.status(404).json({
      sucesso: false,
      mensagem: 'Produto não encontrado'
    });
  }

  res.status(200).json({
    sucesso: true,
    dados: produto
  });
};

// POST /produtos — criar novo
const criarProduto = (req, res) => {
  const { nome, preco, categoria, estoque } = req.body;

  if (!nome || !preco || !categoria) {
    return res.status(400).json({
      sucesso: false,
      mensagem: 'Nome, preço e categoria são obrigatórios'
    });
  }

  const novoProduto = {
    id: produtos.length + 1,
    nome,
    preco,
    categoria,
    estoque: estoque || 0
  };

  produtos.push(novoProduto);

  res.status(201).json({
    sucesso: true,
    mensagem: 'Produto criado com sucesso',
    dados: novoProduto
  });
};

// PUT /produtos/:id — atualizar
const atualizarProduto = (req, res) => {
  const id = parseInt(req.params.id);
  const index = produtos.findIndex(p => p.id === id);

  if (index === -1) {
    return res.status(404).json({
      sucesso: false,
      mensagem: 'Produto não encontrado'
    });
  }

  produtos[index] = { ...produtos[index], ...req.body };

  res.status(200).json({
    sucesso: true,
    mensagem: 'Produto atualizado com sucesso',
    dados: produtos[index]
  });
};

// DELETE /produtos/:id — deletar
const deletarProduto = (req, res) => {
  const id = parseInt(req.params.id);
  const index = produtos.findIndex(p => p.id === id);

  if (index === -1) {
    return res.status(404).json({
      sucesso: false,
      mensagem: 'Produto não encontrado'
    });
  }

  produtos.splice(index, 1);

  res.status(200).json({
    sucesso: true,
    mensagem: 'Produto deletado com sucesso'
  });
};

module.exports = {
  listarProdutos,
  buscarProduto,
  criarProduto,
  atualizarProduto,
  deletarProduto
};