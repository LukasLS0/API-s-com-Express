function validarProduto(req, res, next) {
    const { nome, preco } = req.body;

    if (!nome || typeof nome !== "string" || nome.trim() === "") {
        return res.status(400).json({ mensagem: "Nome do produto é obrigatório e deve ser uma string não vazia" });
    }

    if (preco === undefined || typeof preco !== "number" || preco < 0) {
        return res.status(400).json({ mensagem: "Preço do produto é obrigatório e deve ser um número não negativo" });
    }

    next();

}

module.exports = validarProduto;