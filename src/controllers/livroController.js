import livro from "../models/Livro.js";
import { autor } from "../models/Autor.js";

class LivroController {

    static async listarLivros(req, res) {
        try {
            const listaLivros = await livro.find({});
            res.status(200).json(listaLivros);
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    }

    static async listarLivroPorId(req, res) {
        try {
            const { id } = req.params;
            const livroEncontrado = await livro.findById(id);
            res.status(200).json({ message: "Livro encontrado com sucesso!", livroEncontrado });
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    }

    //Unindo as infos de Livro e Autor
    static async cadastrarLivro(req, res) {
        const livroNovo = req.body;
        try {
            const autorEncontrado = await autor.findById(livroNovo.autor);
            const livroCompleto = { ...livroNovo, autor: { ...autorEncontrado._doc } };
            await livro.create(livroCompleto);
            res.status(201).json({ message: "Livro cadastrado com sucesso", livro: livroCompleto });
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    }


    static async deletarLivro(req, res) {
        try {
            const { id } = req.params
            const result = await livro.findByIdAndDelete(id);
            if (!result) {
                res.status(404).json({ message: "Livro não encontrado para remoção" });
            }
            res.status(200).json({ message: "Livro removido com sucesso" });
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    }

    static async atualizarLivro(req, res) {
        try {
            const { id } = req.params;
            await livro.findByIdAndUpdate(id, req.body);
            res.status(200).json({ livro, message: "Livro atualizado com sucesso!" });
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    }

    static async listaLivrosPorEditora(req, res) {
        const editora = req.query.editora;
        try {
            const livrosPorEditora = await livro.find({ editora: editora });
            res.status(200).json({ livrosPorEditora });
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    }
}

export default LivroController;