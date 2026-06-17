const express = require("express");
const app = express();
// Define a porta onde o servidor vai escutar
const PORT = 3000;
// Rota raiz: GET /

const produtosRouter = require('./src/routes/produtos');

app.use(express.json);

app.use('/produtos', produtosRouter);

app.listen(PORT, () => {
  console.log(`Servidor rodando rodando em http://localhost:${PORT}`)
})
