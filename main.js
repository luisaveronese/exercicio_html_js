const form = document.getElementById('form-numeros');
const primeiroNumero = document.getElementById('a');
const segundoNumero = document.getElementById('b');
let formValido = false;

function validaNumeros(numeroA, numeroB){
    if(numeroB > numeroA){
        return true;
    }
}

form.addEventListener('submit', function(e) {
    e.preventDefault();

    const mensagemSucesso = `Os números ${primeiroNumero.value} e ${segundoNumero.value} são válidos.`;

    formValido = validaNumeros(primeiroNumero.value, segundoNumero.value);
    if(formValido){
        const containerMensagemSucesso = document.querySelector('.success-message')
        containerMensagemSucesso.innerHTML = mensagemSucesso;
        containerMensagemSucesso.style.display = 'block';

        primeiroNumero.value = '';
        segundoNumero.value = '';
    }else{
        primeiroNumero.classList.add('error');
        segundoNumero.classList.add('error');
        document.querySelector('.error-message').style.display = 'block';
    }
})

segundoNumero.addEventListener('keyup', function(e){
    formValido = validaNumeros(primeiroNumero.value, segundoNumero.value);
    if(!formValido){
        segundoNumero.classList.add('error');
        document.querySelector('.error-message').style.display = 'block';
        primeiroNumero.classList.add('error');
        document.querySelector('.error-message').style.display = 'block';

    }else{
        segundoNumero.classList.remove('error');
        document.querySelector('.error-message').style.display = 'none';
        primeiroNumero.classList.remove('error');
        document.querySelector('.error-message').style.display = 'none';
    }
})