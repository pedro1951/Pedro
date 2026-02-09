import Categoria from '../models/categoria.js';

async function index(req, res) {
    try{
    const categorias = await Categoria.getAllCategory();    
    res.json(categorias);
    } catch (error) {
        console.log(error);
        return res.status(500).json({ error: "erro ao buscar categoria "});
    }
}

async function store(req, res) {
    try {
        const categorias = req.body;

        await Categoria.createCategory(categorias);
        res.status(201).json({ message: "categoria cadastrado com sucesso!"});
    }catch (error) {
        res.status(500).json({ erro: "erro ao criar categoria" })
    }
}

async function update(req, res) {
    try{
        const { id } = req.params;
  const categoria =  req.body;

  await Categoria.updateCategory(id, categoria);
  res.status(201).json({message: "categoria atualizado com sucesso"})
    }catch (error) {
       res.json({ error: "erro ao atualizar categoria"})
    }
}

async function destroy(req, res) {
      try{
         const {id} = req.params;
   
         await Categoria.deleteCategory(id);
         res.status(200).json({message: "categoria removido com sucesso"})
      } catch (error) {
         res.json({message: "erro ao remover categoria"})
      }
   }

export default {index, store, update, destroy}