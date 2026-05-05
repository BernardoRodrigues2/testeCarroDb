const express = require('express')
const app = express()

const cors = require('cors')

const conn = require('./db/conn')

const veiculoController = require('./controller/veiculoController')

const hostname = 'localhost'
const PORT = 3000

// ----------------------------------- MiddleWare ------------------------------------

app.use(express.urlencoded({ extended: true }))
app.use(express.json())
app.use(cors())

// -----------------------------------------------------------------------------------

// --------------------------------------- Rotas -------------------------------------

app.post('/veiculo', veiculoController.cadastrar)
app.get('/veiculo', veiculoController.listar)
app.get('/veiculo/:id', veiculoController.consultar)
app.delete('/veiculo/:id', veiculoController.apagar)

app.get('/', (req,res)=>{
    res.status(200).json({ message: 'Aplicação Rodando'})
})

// -----------------------------------------------------------------------------------

// ------------------------------------- Server --------------------------------------

conn.sync()
.then(()=>{
    app.listen(PORT,hostname,()=>{
        console.log(`Servidor Rodando em http://${hostname}:${PORT}`)
    })
})
.catch((err)=>{
    console.error('Erro de Conexão com o Servidor!',err)
})

// -----------------------------------------------------------------------------------