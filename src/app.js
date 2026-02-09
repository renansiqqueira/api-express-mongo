import express from "express"

const app = express(); //Cria uma instância Express

//Middleware - express.json lê a requisição e se estiver em JSON traduz em obj JS para o servidor poder usar.
app.use(express.json());

const livros = [
    {
        id: 1,
        titulo: "Hábitos Atômicos"
    },
    {
        id: 2,
        titulo: "Nação Dopamina"
    }
]

function buscaLivro(id) {
    return livros.findIndex(livro => {
        return livro.id === Number(id);
    })
}

function removeLivro(id){
    return livros.findIndex(liv)

}

//Criando uma rota
app.get("/", (req, res) => {
    res.status(200).send("Curso de Express.")
});

app.get("/livros", (req, res) => {
    res.status(200).json(livros)
})

// :id é uma variavel
app.get("/livros/:id", (req, res) => {
    const index = buscaLivro(req.params.id);
    res.status(200).json(livros[index]);
});

app.post("/livros", (req, res) => {
    livros.push(req.body)
    res.status(201).send("Livro cadastrado com sucesso")
})

app.put("/livros/:id", (req, res) => {
    const index = buscaLivro(req.params.id);
    livros[index].titulo = req.body.titulo;
    res.status(200).json(livros);
});

app.delete("/livros/:id", (req, res) => {
    const index = buscaLivro(req.params.id);
    livros.splice(index, 1);
    res.status(200).send("Livro removido com sucesso");
})

export default app