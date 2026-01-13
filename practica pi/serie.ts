function calcularPi(): void {
    const input = document.getElementById('n') as HTMLInputElement;
    const n: number = parseInt(input.value);

    let suma: number = 0;
    for (let i = 0; i < n; i++) {
        suma += ((-1) ** i) / (2 * i + 1);
    }

    const piAprox: number = 4 * suma;
    const resultado = document.getElementById('resultado') as HTMLElement;
    resultado.innerText = `Aproximación: ${piAprox}`;
}