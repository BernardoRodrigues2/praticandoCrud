const { where } = require('sequelize')

const Entrega = require('../models/Entrega')

const cadastrar = async (req,res) => {
    const valores = req.body

    if( valores.prioridade === 'normal'){
        valorFinal = (valores.peso * valores.distancia * 0.05) + 50
    }else if( valores.prioridade === 'rapida'){
        valorFinal = (valores.peso * valores.distancia * 0.07) + 100
    }else if( valores.prioridade === 'imediata'){
        valorFinal = (valores.peso * valores.distancia * 0.12) + 200
    }

    const valores2 = {
        carga: valores.carga,
        descricao: valores.descricao,
        peso: valores.peso,
        distancia: valores.distancia,
        prioridade: valores.prioridade,
        precoEntrega: valorFinal
    }

    try {
        await Entrega.create(valores2)
        res.status(201).json({ message: 'Dados cadastrados com sucesso!'})
    } catch (err) {
        res.status(500).json({ message: 'Erro ao cadastrar dados!', err})
    }
}

const listar = async (req,res) => {
    try {
       const entrega = await Entrega.findAll()
       res.status(200).json(entrega)
    } catch (err) {
        res.status(500).json({ message: 'Erro ao listar dados da Entrega!',err})
    }
}

const consultar = async (req,res) => {
    const id = req.params.id
    console.log(id)

    try {
        const dados = await Entrega.findOne({ where: { codEntrega: id}})
        if(!dados){
            res.status(404).json({ message: 'Não foi possivel encontrar dados da Entrega!'})
        }else{
            res.status(200).json(dados)
        }
    } catch (err) {
        res.status(500).json({ message: 'Erro ao consultar dados da Entrega!',err})
        console.error('Erro ao consultar dados da Entrega!',err)
    }
}

const apagar = async (req,res) => {
    const id = req.params.id
    console.log(id)

    try {
        const dados = await Entrega.findOne({ where: { codEntrega: id}})
        if(!dados){
            res.status(404).json({ message: 'Não foi possivel encontrar dados da Entrega!'})
        }else{
            await Entrega.destroy({ where: { codEntrega: id}})
            res.status(200).json({ message: 'Dados apagados com sucesso!'})
        }
    } catch (err) {
        res.status(500).json({ message: 'Erro ao apagar dados da Entrega!',err})
        console.error('Erro ao apagar dados da Entrega!',err)
    }
}

module.exports = { cadastrar, listar, consultar, apagar };