let resposta = document.getElementById('resposta')
let btn_listar = document.getElementById('btn_listar')

btn_listar.addEventListener('click',(e)=>{
    e.preventDefault()

    fetch('http://localhost:3000/veiculo')
    .then(res => res.json())
    .then(dados =>{
        console.log(dados)
        resposta.innerHTML = ''  // apaga a escrita anterior
        resposta.innerHTML += `
            <table>
                ${thead()}
                ${tbody(dados)}
            </table>
        `
    })

    .catch((err)=>{
        console.error('Erro ao listar o veiculo')
    })
})

function thead(){
    let cabTabela = `
    <thead> 
        <tr> 
            <th>Numero </th>
            <th>Nome </th>
            <th>Marca </th>
            <th>Categoria </th>
            <th>Ano </th>
            <th>Preço de Fábrica </th>
            <th>Preço de Venda </th>
        </tr>
    </thead>
    `
    return cabTabela
}

function tbody(dados){
    let tabela = `<tbody>`
    dados.forEach(el => {
        tabela +=`
        <tr>        
            <td>${el.codVeiculo}</td>
            <td>${el.nome}</td>
            <td>${el.marca}</td>
            <td>${el.categoria}</td>
            <td>${el.ano}</td>
            <td>${el.precoFab} R$</td>
            <td>${el.precoVenda} R$</td>
        </tr>
        `
    })
    tabela += `</tbody>`
    return tabela
}