let resposta = document.getElementById('resposta')
let btn = document.getElementById('btn_apagar')

btn.addEventListener('click', (e)=>{
    e.preventDefault();
    const id = document.getElementById('id').value

    fetch(`http://localhost:3000/veiculo/${id}`,{
        method: 'DELETE',
    })

    .then(res => res.json())
    .then(dados =>{
        console.log(dados.message)
        resposta.innerHTML = ``
        resposta.innerHTML += `<p>${dados.message}</p>`
        document.querySelector('form').reset()
    })

    .catch((err)=>{
        console.error('Erro ao consultar Veiculos!',err)
    })
})