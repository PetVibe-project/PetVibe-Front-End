const msg = document.getElementById('mensagem');

// Máscaras de input
document.getElementById('telefone').addEventListener('input', function(e) {
    let valor = e.target.value.replace(/\D/g, '');
    valor = valor.replace(/^(\d{2})(\d)/g, '($1) $2');
    valor = valor.replace(/(\d)(\d{4})$/, '$1-$2');
    e.target.value = valor;
})

document.getElementById('cpf').addEventListener('input', function(e) {
    let valor = e.target.value.replace(/\D/g, '');
    valor = valor.replace(/(\d{3})(\d)/, '$1.$2');
    valor = valor.replace(/(\d{3})(\d)/, '$1.$2');
    valor = valor.replace(/(\d{3})(\d{1,2})$/, '$1-$2');
    e.target.value = valor;
}) 

document.getElementById('cep').addEventListener('input', function (e) {
    let valor = e.target.value.replace(/\D/g, '');
    valor = valor.replace(/^(\d{5})(\d)/, '$1-$2');
    e.target.value = valor;
});



function dadosUsuario(event) {
    
    event.preventDefault(); //impede o recarregamento da página

    const nome = document.getElementById('nome').value.trim();
    const tel = document.getElementById('telefone').value.trim();
    const cpf = document.getElementById('cpf').value.trim();
    const email = document.getElementById('email').value.trim();
    const cep = document.getElementById('cep').value.trim();
    const endereco = document.getElementById('rua').value.trim();
    const numeroCasa = document.getElementById('numero').value.trim();
    const bairro = document.getElementById('bairro').value.trim();
    const cidade = document.getElementById('cidade').value.trim();
    const estado = document.getElementById('estado').value.trim();


    if(!nome || !tel || !cpf || !email || !cep || !endereco || !numeroCasa || !bairro || !cidade || !estado) {
        msg.textContent = 'Preencha todos os campos obrigatórios, por favor';
        msg.style.color = 'red'
    } else {
        window.location.href = 'criar-conta-pet.html';
    }

}