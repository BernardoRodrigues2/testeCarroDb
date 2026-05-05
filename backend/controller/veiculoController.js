const { where } = require('sequelize')
const Veiculo = require('../models/Veiculo')

const cadastrar = async (req, res) => {
    const valores = req.body
   
    if(valores.categoria === 'popular' && 'Popular' ){
        valorFinal = (valores.precoFab * 1.15)
    }else if(valores.categoria === 'sedan' && 'Sedan' ){
        valorFinal = (valores.precoFab * 1.20)
    }else if(valores.categoria === 'luxo' && 'Luxo' ){
        valorFinal = (valores.precoFab * 1.25)
    }
    
     const valores2 = {
        nome: valores.nome,
        marca: valores.marca,
        categoria: valores.categoria,
        ano: valores.ano,
        precoFab: valores.precoFab,
        precoVenda: valorFinal
     }

    try {
        await Veiculo.create(valores2)
        res.status(201).json({ message: 'Dados cadastardos com sucesso!' })
    } catch (err) {
        res.status(500).json({ message: 'Não foi possivel Cadastrar os Dados do Veiculo!', err })

    }

}

const listar = async (req, res) => {
    try {
        const veiculo = await Veiculo.findAll()
        res.status(200).json(veiculo)
    } catch (err) {
        res.status(500).json({ message: 'Não foi possivel Listar os Veiculos', err })
    }
}

const consultar = async (req, res) => {
    const id = req.params.id
    console.log(id)
    try {
        const dado = await Veiculo.findOne({ where: { codVeiculo: id } })
        if (!dado) {
            res.status(404).json({ message: 'Não foi possivel encontrar dados do Veiculo!' })
        } else {
            res.status(200).json(dado)
        }
    } catch (err) {
        res.status(500).json({ message: 'Não foi possivel Consultar os Veiculos', err })
        console.error("Não foi possivel consultar os Veiculos", err)
    }
}

const apagar = async (req, res) => {
    const id = req.params.id
    console.log(id)
    try {
        const dado = await Veiculo.findOne({ where: { codVeiculo: id } })
        if (!dado) {
            res.status(404).json({ message: 'Erro ao excluir' })

        } else {
            await Veiculo.destroy({ where: { codVeiculo: id } })
            res.status(200).json({ message: 'Veiculo excluido com sucesso!' })
        }
    } catch (err) {
        res.status(500).json({ message: 'Não foi possivel apagar os dados do Veiculo', err })
    }
}

module.exports = { cadastrar, listar, consultar, apagar };