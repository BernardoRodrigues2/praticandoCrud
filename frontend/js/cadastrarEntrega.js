let resposta = document.getElementById('resposta')
let btn = document.getElementById('btn_cadastrar')

btn.addEventListener('click', (e) => {
    e.preventDefault();

    const carga = document.getElementById('carga').value
    const descricao = document.getElementById('descricao').value
    const peso = Number(document.getElementById('peso').value)
    const distancia = Number(document.getElementById('distancia').value)
    const prioridade = document.getElementById('prioridade').value

    const valores = {
        carga: carga,
        descricao: descricao,
        peso: peso,
        distancia: distancia,
        prioridade: prioridade
    }

    console.log(valores)

        fetch('http://localhost:3000/entrega',{
        method: 'POST',
        headers: {'Content-Type':'application/json'},
        body: JSON.stringify(valores)
    })

    .then(()=>{
        
    resposta.innerHTML = ``
    resposta.innerHTML += `Dados cadastrados com sucesso!`
    document.querySelector('form').reset()

    })

    .catch((err) =>{
        console.log('Erro ao cadastrar dados!',err)
    })

})