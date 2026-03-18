import express from 'express';
import AutorController from '../controllers/autorController.js';


const routes = express.Router();

//CRUD
routes.post("/autores", AutorController.cadastrarAutor);
routes.get("/autores", AutorController.listarAutores);
routes.get("/autores/:id", AutorController.listarAutorPorID);
routes.put("/autores/:id", AutorController.atualizarAutor);
routes.delete("/autores/:id", AutorController.deletarAutor);

export default routes;