let resposta = document.getElementById('resposta')
let btn = document.getElementById('btn_consultar')

btn.addEventListener('click', (e)=>{
    e.preventDefault();

    const id = document.getElementById('id').value

    fetch(`http://localhost:3000/entrega/${id}`)

    .then(res => res.json())
    .then(dados =>{
        console.log(dados)

        resposta.innerHTML = ``
        resposta.innerHTML += `<p> Carga da Entrega: ${dados.carga} </p>`
        resposta.innerHTML += `<p> Descrição da Entrega: ${dados.descricao}  </p>`
        resposta.innerHTML += `<p> Peso da Entrega: ${dados.peso}  </p>`
        resposta.innerHTML += `<p> Distancia da Entrega: ${dados.distancia}  </p>`
        resposta.innerHTML += `<p> Prioridade da Entrega: ${dados.prioridade}  </p>`
        resposta.innerHTML += `<p> Preço da Entrega: ${dados.precoEntrega}  </p>`
        document.querySelector('form').reset()
    })

    .catch((err) =>{
        console.error('Erro ao consultar dados da Entrega!',err)
    })

})