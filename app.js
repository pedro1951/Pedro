import express from 'express';
import produtosRoutes from './routes/ProdutosRoutes.js'
import categoriaRoutes from './routes/categoriaRoutes.js'

const app = express();
app.use(express.json());

http://localhost:3000/produto
app.use("/produto", produtosRoutes);

http://localhost:3000/categoria
app.use("/categoria", categoriaRoutes);

export default app;