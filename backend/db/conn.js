const { Sequelize } = require('sequelize')

const db = new Sequelize('dbcrud','root','senai',{
    host: 'localhost',
    dialect: 'mysql',
    port: 3306
})

// Teste de Conexão com o Banco de Dados
// db.authenticate()
// .then(()=>{
//     console.log('A conexão com o Banco de Dados está Funcionando!')
// })
// .catch((err)=>{
//     console.error('Não foi possivel realizar a conexão com o Banco de Dados!',err)
// })

module.exports = db;