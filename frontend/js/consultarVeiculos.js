let resposta = document.getElementById('resposta')
let btn_consultar = document.getElementById('btn_consultar')

btn_consultar.addEventListener('click', (e)=>{
    e.preventDefault();

    const id = document.getElementById('id').value

    fetch(`http://localhost:3000/veiculo/${id}`)

    .then(res => res.json())
    .then(dados =>{
        console.log(dados)
        resposta.innerHTML = ``
        resposta.innerHTML += `<p> Nome do Veiculo: ${dados.nome}</p>`
        resposta.innerHTML += `<p> Marca do Veiculo: ${dados.marca}</p>`
        resposta.innerHTML += `<p> Categoria do Veiculo: ${dados.categoria}</p>`
        resposta.innerHTML += `<p> Ano do Veiculo: ${dados.ano}</p>`
        resposta.innerHTML += `<p> Preço de fabricação do Veiculo: ${dados.precoFab} R$</p>`
        resposta.innerHTML += `<p> Preço de fabricação do Veiculo: ${dados.precoVenda} R$</p>`
    })
        .catch((err)=>{
        console.error('Erro ao consultar Veiculo!',err)
    })
})