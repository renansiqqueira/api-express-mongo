import express from 'express';
import LivroController from '../controllers/livroController.js';


const routes = express.Router();


//Criando uma rota
// routes.get("/", (req, res) => {
//     res.status(200).send("Curso de Express.")
// });

// :id é uma variavel
// routes.get("/:id", LivroController.);


//CRUD
routes.get("/livros", LivroController.listarLivros);
routes.get("/livros/busca", LivroController.listaLivrosPorEditora);
routes.get("/livros/:id", LivroController.listarLivroPorId);
routes.post("/livros", LivroController.cadastrarLivro);
routes.put("/livros/:id", LivroController.atualizarLivro);
routes.delete("/livros/:id", LivroController.deletarLivro);

export default routes;