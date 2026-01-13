function calcularPi() {
    var input = document.getElementById('n');
    var n = parseInt(input.value);
    var suma = 0;
    for (var i = 0; i < n; i++) {
        suma += (Math.pow((-1), i)) / (2 * i + 1);
    }
    var piAprox = 4 * suma;
    var resultado = document.getElementById('resultado');
    resultado.innerText = "Aproximaci\u00F3n: ".concat(piAprox);
}
