const express = require('express');
const app = express();
const PORT = 3000;

const logger = require('./src/middlewares/logger');
const validateProduto = require('./src/middlewares/validarProduto');
const produtosRouter = require('./src/routes/produtos');


app.use(express.json());
// Registra o roteador com prefixo /produtos

app.use(logger);
app.use('/produtos', produtosRouter);
app.listen(PORT, () => {
 console.log(`Servidor rodando em http://localhost:${PORT}`);
});