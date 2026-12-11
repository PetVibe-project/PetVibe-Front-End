// FUNÇÃO PARA BUSCAR CEP
async function buscarCep() {
    const inputCEP = document.getElementById('cep').value;
    const mensagem = document.getElementById('mensagem-cep');

    
    // Validar campo vazio
    if (!inputCEP) {
        mensagem.textContent = 'Preencha o campo CEP';
        mensagem.style.color = 'red';
        
    }

    try {

        //URL da API 
        const url = await fetch(`https://viacep.com.br/ws/${inputCEP}/json/`);

        //Retorna os dados da API
        const dados = await url.json();


        // Validar se o CEP existe
         if (dados.erro) {
            mensagem.textContent = 'CEP não encontrado';
            mensagem.style.color = 'red';
            limparCampos();
            return;

        }
        // Preencher os campos referentes ao CEP automaticamente se o CEP for true 
        else {
            document.getElementById('rua').value = dados.logradouro;
            document.getElementById('bairro').value = dados.bairro;
            document.getElementById('cidade').value = dados.estado;
            document.getElementById('estado').value = dados.uf;

            mensagem.remove();
            document.getElementById('numero').focus();
        }

    } catch (erro) {
    }

}

// Função para limpar os campos
function limparCampos() {

    document.getElementById('rua').value = '';
    document.getElementById('bairro').value = '';
    document.getElementById('cidade').value = '';
    document.getElementById('estado').value = '';
}
