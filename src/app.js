import express from "express";
import dbConnect from "./config/dbConnect.js";
import routes from "./routes/index.js";


const conection = await dbConnect();

//Evento de conexão com o banco de dados (Error)
conection.on("error", (erro) => {
    console.log("Erro na conexão com o banco de dados: " + erro);
});

conection.once("open", () => {
    console.log("Conexão com o banco de dados estabelecida com sucesso!");
});

const app = express(); //Cria uma instância Express

routes(app);

export default app