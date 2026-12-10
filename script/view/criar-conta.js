const msg = document.getElementById('mensagem');

// Funções para validar todos os campos
function validarNome() {
    const nome = document.getElementById('nome').value;

    if (nome === '') {
        msg.textContent = 'Por favor, preencha todos os campos.';
        msg.style.color = 'red';
    }
}

function validarTelefone() {
    const tel = document.getElementById('telefone').value;

    if (tel === '') {
        msg.textContent = 'Por favor, preencha todos os campos.';
        msg.style.color = 'red';
    }
}

function validarCPF() {
    const cpf = document.getElementById('cpf').value;

    if (cpf === '') {
        msg.textContent = 'Por favor, preencha todos os campos.';
        msg.style.color = 'red';
    }
}

function validarEmail() {
    const email = document.getElementById('email').value;

    if (email === '') {
        msg.textContent = 'Por favor, preencha todos os campos.';
        msg.style.color = 'red';
    }
}

function validarCEP() {
    const cep = document.getElementById('cep').value;

    if (cep === '') {
        msg.textContent = 'Por favor, preencha todos os campos.';
        msg.style.color = 'red'; 
    }
}

function validarEndereco() {
    const endereco = document.getElementById('rua').value;

    if (endereco === '') {
        msg.textContent = 'Por favor, preencha todos os campos.';
        msg.style.color = 'red';
    }
}

function validarNumero() {
    const numeroCasa = document.getElementById('numero').value;

    if (numeroCasa === '') {
        msg.textContent = 'Por favor, preencha todos os campos.';
        msg.style.color = 'red';
    }
}

function validarComplemento() {
    const complemento = document.getElementById('comple').value;

    if (complemento === '') {
        msg.textContent = 'Por favor, preencha todos os campos.';
        msg.style.color = 'red';
    }
}

function validarBairro() {
    const bairro = document.getElementById('bairro').value;

    if (bairro === '') {
        msg.textContent = 'Por favor, preencha todos os campos.';
        msg.style.color = 'red';
    }
}

function validarCidade() {
    const cidade = document.getElementById('cidade').value;

    if (cidade === '') {
        msg.textContent = 'Por favor, preencha todos os campos.';
        msg.style.color = 'red';
    }
}

function validarEstado() {
    const estado = document.getElementById('estado').value;

    if (estado === '') {
        msg.textContent = 'Por favor, preencha todos os campos.';
        msg.style.color = 'red';

    } else {
        window.location.href = 'criar-conta-pet.html'
    }
}

function dadosUsuario(event) {
    event.preventDefault(); //impede o recarregamento da página

    validarNome();
    validarTelefone();
    validarCPF();
    validarEmail();
    validarCEP();
    validarEndereco();
    validarNumero();
    validarComplemento();
    validarBairro();
    validarCidade();
    validarEstado();


}