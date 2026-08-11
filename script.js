function ordenarNumeros() {
  let numero1 = Number(document.getElementById("numero1").value);
  let numero2 = Number(document.getElementById("numero2").value);
  let numero3 = Number(document.getElementById("numero3").value);

  if (
    document.getElementById("numero1").value === "" ||
    document.getElementById("numero2").value === "" ||
    document.getElementById("numero3").value === ""
  ) {
    document.getElementById("resultado").innerHTML =
      "<p>Por favor, ingresa los tres números.</p>";
    return;
  }

  let numeros = [numero1, numero2, numero3];

  let mayorAMenor = [...numeros].sort((a, b) => b - a);

  let menorAMayor = [...numeros].sort((a, b) => a - b);

  let mayor = mayorAMenor[0];
  let centro = mayorAMenor[1];
  let menor = mayorAMenor[2];

  let resultado = `
        <h2>Resultado</h2>

        <p><strong>Número mayor:</strong> ${mayor}</p>

        <p><strong>Número del centro:</strong> ${centro}</p>

        <p><strong>Número menor:</strong> ${menor}</p>

        <p><strong>De mayor a menor:</strong>
        ${mayorAMenor.join(", ")}</p>

        <p><strong>De menor a mayor:</strong>
        ${menorAMayor.join(", ")}</p>
    `;

  if (numero1 === numero2 && numero2 === numero3) {
    resultado += `
            <p><strong>Los tres números son iguales.</strong></p>
        `;
  }

  document.getElementById("resultado").innerHTML = resultado;
}
