let resposta = document.getElementById('resposta')
let btn = document.getElementById('btn_cadastrar')

btn.addEventListener('click', (e)=>{
    e.preventDefault();

    const nome = document.getElementById('nome').value
    const marca = document.getElementById('marca').value
    const categoria = document.getElementById('categoria').value
    const ano = Number(document.getElementById('ano').value)
    const precoFab = Number(document.getElementById('precoFab').value)

    const valores = { 
        nome: nome,
        marca: marca,
        categoria: categoria,
        ano: ano,
        precoFab: precoFab,
    }
    console.log(valores)

    fetch('http://localhost:3000/veiculo',{
        method: 'POST',
        headers: {'Content-Type':'application/json'},
        body: JSON.stringify(valores)
    })

    .then(res => res.json())
    .then(dados =>{
        resposta.innerHTML = ``
        resposta.innerHTML += `Dados Cadastrados com Sucesso!`
        document.querySelector('form').reset()
    })
        .catch((err)=>{
        console.error('Erro ao cadastrar Veiculo!',err)
    })
})