const express = require("express");
const app = express();
// Define a porta onde o servidor vai escutar
const PORT = 3000;
// Rota raiz: GET /

let produtos = [
  { id: 1, nome: "Notebook", preco: 2500.0 },
  { id: 2, nome: "Mouse", preco: 89.9 },
  { id: 3, nome: "Teclado", preco: 149.0 },
];

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Olá, Mundo! Minha primeira API com Express.");
});

// Rota para listar todos os produtos
app.get("/produtos", (req, res) => {
  const { id, nome, preco } = req.query; // Permite filtrar por nome usando query string, ex: /produtos?nome=notebook

  // Se o parâmetro 'id' for fornecido, filtra os produtos pelo ID
  if (id) {
    const idInt = parseInt(id);
    if (isNaN(idInt)) {
      return res.status(400).json({ mensagem: "ID inválido" });
    }
    const produto = produtos.find((p) => p.id === idInt);
    if (!produto) {
      return res.status(404).json({ mensagem: "Produto não encontrado" });
    }
    return res.status(200).json(produto);
  }

  // Se o parâmetro 'nome' for fornecido, filtra os produtos pelo nome
  if (nome) {
    const produtosFiltrados = produtos.filter((p) =>
      p.nome.toLowerCase().includes(nome.toLowerCase()),
    );
    return res.status(200).json(produtosFiltrados);
  }

  if (preco) {
    const precoFloat = parseFloat(preco);
    if (isNaN(precoFloat)) {
      return res.status(400).json({ mensagem: "Preço inválido" });
    }
    const produtosFiltrados = produtos.filter((p) => p.preco <= precoFloat);
    return res.status(200).json(produtosFiltrados);
  }

  res.status(200).json(produtos);
});

// Rota para obter um produto específico por ID
app.get("/produtos/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const produto = produtos.find((p) => p.id === id);

  if (!produto) {
    return res.status(404).json({ mensagem: "Produto não encontrado" });
  }

  res.status(200).json(produto);
});

// POST /produtos - cria um novo produto
app.post("/produtos", (req, res) => {
  const { nome, preco } = req.body;

  // Validação básica
  if (!nome || !preco) {
    return res.status(400).json({ mensagem: "Nome e preço são obrigatórios" });
  }

  // Gera um ID incremental simples
  const novoId =
    produtos.length > 0 ? Math.max(...produtos.map((p) => p.id)) + 1 : 1;

  const NovoProduto = { id: novoId, nome, preco };
  produtos.push(NovoProduto);

  res.status(201).json(NovoProduto); // 201 created
});

// Inicia o servidor
app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
