const display = document.getElementById('display');

// --- FUNCIONES PRINCIPALES ---

function appendValue(value) {
    const validChars = /^[0-9+\-*/.]*$/;
    if (validChars.test(value)) {
        display.value += value;
    }
}

function clearDisplay() {
    display.value = '';
}

function deleteLast() {
    display.value = display.value.slice(0, -1);
}

function calculate() {
    try {
        if (display.value.includes('/0')) {
            alert("Error: no se puede dividir entre cero");
            return;
        }

        const result = eval(display.value);
        display.value = result;
    } catch (error) {
        alert("Expresión inválida");
    }
}

// --- DETECTAR TECLADO ---

document.addEventListener('keydown', function(event) {
    const key = event.key;

    // Si es número u operador válido
    if (!isNaN(key) || ['+', '-', '*', '/', '.'].includes(key)) {
        appendValue(key);
    }

    // Enter para calcular
    if (key === 'Enter') {
        event.preventDefault();
        calculate();
    }

    // Backspace para borrar último carácter
    if (key === 'Backspace') {
        deleteLast();
    }

    // Escape para limpiar pantalla
    if (key === 'Escape') {
        clearDisplay();
    }
});


// sonido del clic
const clickSound = new Audio('spacebar-click-keyboard-199448.mp3');
clickSound.volume = 0.4; // controla el volumen (0.0 a 1.0)

// Seleccionar todos los botones
const botones = document.querySelectorAll('.btn');

// Agregar evento de sonido a cada botón
botones.forEach(boton => {
    boton.addEventListener('click', () => {
        // Reproduce el sonido cada vez que se presiona
        clickSound.currentTime = 0; // reinicia el sonido para evitar retrasos
        clickSound.play();
    });
});
// Reproducir sonido con el teclado
document.addEventListener('keydown', (e) => {
    // Solo reproducir si la tecla es numérica u operación básica
    const teclasValidas = '0123456789+-*/Enter.=';
    if (teclasValidas.includes(e.key)) {
        clickSound.currentTime = 0;
        clickSound.play();
    }
});
