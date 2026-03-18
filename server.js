//import http from "http";
import "dotenv/config";
import app from "./src/app.js";

const PORT = 3000;

/*
const rotas = {
    "/" : "Curso de Express API",
    "/livros" : "rota de livros",
    "/autores" : "rota de autores"
}

const server = http.createServer((req, res) => {
    res.writeHead(200, { "Content-Type": "text/plain" });
    res.end(rotas[req.url]);
});
*/

app.listen(PORT, () => {
    console.log("servidor escutando em: http://localhost:3000");
});