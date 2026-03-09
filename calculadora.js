const pantalla = document.querySelector('.screen');
const buttons = document.querySelectorAll('input[type="button"]');

buttons.forEach(btn => {
    btn.addEventListener('click', () => {
        const value = btn.value;
        handleInput(value);
    });
});

function handleInput(value) {

    if (value == 'C') {
        pantalla.value = '';
        return;
    }

    if (value == '=') {
        try {
            pantalla.value = eval(pantalla.value);
        } catch {
            pantalla.value = 'Error';
        }
        return;
    }

    if (pantalla.value.length >= 20) {
        alert("Máximo 20 caracteres permitidos");
        return;
    }

    pantalla.value += value;
}