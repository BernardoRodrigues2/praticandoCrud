const express = require('express')
const app = express()

const cors = require('cors')

const conn = require('./db/conn')

const entregaController = require('./controller/Entrega.controller')

const hostname = 'localhost'
const PORT = 3000

// -------------------------- MiddleWare -------------------------------

app.use(express.urlencoded({ extended: true }))
app.use(express.json())
app.use(cors())

// ---------------------------------------------------------------------

// ------------------------------ Rotas --------------------------------

app.post('/entrega', entregaController.cadastrar)
app.get('/entregas', entregaController.listar)
app.get('/entrega/:id', entregaController.consultar)
app.delete('/entrega/:id', entregaController.apagar)

app.get('/', (req,res) =>{
    res.status(200).json({ message: 'Aplicação rodando!'})
})

// ---------------------------------------------------------------------

// ---------------------------- Server ---------------------------------

conn.sync()
.then(()=>{
    app.listen(PORT,hostname, ()=>{
        console.log(`Servidor rodando em http://${hostname}:${PORT}`)
    })
})

.catch((err) =>{
    console.log('Erro ao rodar Aplicação!')
})

// ---------------------------------------------------------------------