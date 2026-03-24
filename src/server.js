const express = require('express');
const app = express();
const PORT = 3000;

// Middleware para ler JSON
app.use(express.json());

// Rotas
app.use('/produtos', require('./routes/produtos'));

// Rota raiz
app.get('/', (req, res) => {
  res.json({
    mensagem: 'API RESTful funcionando!',
    endpoints: {
      'GET /produtos':        'Listar todos os produtos',
      'GET /produtos/:id':    'Buscar produto por ID',
      'POST /produtos':       'Criar novo produto',
      'PUT /produtos/:id':    'Atualizar produto',
      'DELETE /produtos/:id': 'Deletar produto'
    }
  });
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});