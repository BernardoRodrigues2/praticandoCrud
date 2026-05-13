const { Sequelize } = require('sequelize')

const db = new Sequelize('dbentrega', 'root', 'test', {
    host: 'localhost',
    dialect: 'mysql',
    port: 3306
})

// Teste de autenticação de Banco de Dados
// db.authenticate()
// .then(()=>{
//     console.log('Conexão com o Banco de Dados relizada com sucesso!')
// })
// .catch((err)=>{
//     console.error('Erro ao relizar a conexão com o Banco de Dados!',err)
// })

module.exports = db;