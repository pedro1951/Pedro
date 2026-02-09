import Produto from '../models/produto.js';

async function index(req, res) {
    try{
    const Produtos = await Produto.getAllProducts();    
    res.json(Produtos);
    } catch (error) {
        console.log(error);
        return res.status(500).json({ error: "Erro ao buscar produtos "});
    }
}

async function store(req, res) {
    try {
        const produto = req.body;

        await Produto.createProduct(produto);
        res.status(201).json({ message: "Produto cadastrado com sucesso!"});
    }catch (error) {
        res.status(500).json({ erro: "Erro ao criar produto" })
    }
}

async function update(req, res) {
    try{
        const { id } = req.params
        const produto =  req.body

        console.log(id, produto)
        await Produto.updateProduct(id, produto);
        res.status(201).json({message: "produto atualizado com sucesso"})
    }catch (error) {
       res.json({ error: "erro ao atualizar produto"})
    }
}

async function destroy(req, res) {
      try{
         const {id} = req.params;
   
         await Produto.deleteProduct(id);
         res.status(200).json({message: "produto removido com sucesso"})
      } catch (error) {
         res.json({message: "erro ao remover produto"})
      }
   }

export default {index, store, update, destroy}