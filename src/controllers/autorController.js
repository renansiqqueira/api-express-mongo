import { autor } from "../models/Autor.js"

class AutorController {

    static async listarAutores(req, res) {
        try {
            const listarAutores = await autor.find({});
            res.status(200).json(listarAutores);
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    }

    static async listarAutorPorID(req, res) {
        try {
            const { id } = req.params;
            const autorEncontrado = await autor.findById(id);
            res.status(200).json({ message: "Autor encontrado com sucesso!", autorEncontrado });
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    }

    static async cadastrarAutor(req, res) {
        try {
            const novoAutor = await autor.create(req.body);
            res.status(201).json({ message: "Autor cadastrado com sucesso", autor: novoAutor });
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    }


    static async deletarAutor(req, res) {
        try {
            const { id } = req.params
            const result = await autor.findByIdAndDelete(id);
            if (!result) {
                res.status(404).json({ message: "Autor não encontrado para remoção" });
            }
            res.status(200).json({ message: "Autor removido com sucesso" });
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    }

    static async atualizarAutor(req, res) {
        try {
            const { id } = req.params;
            await autor.findByIdAndUpdate(id, req.body);
            res.status(200).json({ autor, message: "Autor atualizado com sucesso!" });
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    }
}

export default AutorController;