let resposta = document.getElementById('resposta')
let btn = document.getElementById('btn_listar')

btn.addEventListener('click', (e) =>{
    e.preventDefault();

     fetch('http://localhost:3000/entregas')
     .then(res => res.json())
     .then(dados =>{
        resposta.innerHTML = ``
        resposta.innerHTML += `
        <table>
        ${thead()}
        ${tbody(dados)}
        </table>
        `
     })

     .catch((err) =>{
        console.log('Erro ao listar dados da Entrega!',err)
     })
})

function thead(){
    let cabTabela = `
    <thead>
    <tr>
    <th> Codigo </th>
    <th> Carga </th>
    <th> Descricao </th>
    <th> Peso </th>
    <th> Distancia </th>
    <th> Prioridade </th>
    <th> Preco Entrega </th>
    </thead>
    `
    return cabTabela
}

function tbody(dados){
    let tabela = `<tbody>`
    dados.forEach(el => {
        tabela += `
        <tr>
        <td> ${el.codEntrega} <td>
        <td> ${el.carga} <td>
        <td> ${el.descricao} <td>
        <td> ${el.peso} <td>
        <td> ${el.distancia} <td>
        <td> ${el.prioridade} <td>
        <td> ${el.precoEntrega} <td>
        </tr>
        `
    })
    tabela += `<tbody>`
    return tabela
}