import pool from "../database/conection.js"

async function getAllCategory() {
    const [rows] = await pool.query('SELECT * FROM categoria');
    return rows;
}

async function createCategory(categoria) {
const { 
    nome, 
    descricao 
} = categoria;

const [result] = await pool.query (`INSERT INTO categoria (
    nome, descricao
    ) VALUES (?, ?)`, 
    [
        nome, 
        descricao
    ]
)

return result.insertId;
}

   async function updateCategory(id, categoria){

console.log(id, categoria)

      const {
         nome,
         descricao
      } = categoria;

      const [result] = await pool.query(`UPDATE categoria SET
         nome = ?,
         descricao = ?
         WHERE id = ?
         `, [
         nome,
         descricao,
         id
])

         return result.affectedRows;
      
   }

   async function deleteCategory(id) {
      const [result] = await pool.query(`DELETE FROM categoria WHERE id = ?`, [id])
   
      return result.affectedRows;
   }
   

   

export default {getAllCategory, createCategory, updateCategory, deleteCategory}