// Formatador de moeda BRL
const formatoMoeda = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL"
});

function simularRendimento() {
  const capital = parseFloat(document.getElementById("capital").value);
  const taxa = parseFloat(document.getElementById("taxa").value) / 100; // converter % para decimal
  const tempo = parseInt(document.getElementById("tempo").value);

  if (isNaN(capital) || isNaN(taxa) || isNaN(tempo) || tempo <= 0) {
    alert("Preencha todos os campos corretamente!");
    return;
  }

  // Fórmula de juros compostos: M = C × (1 + i)^t
  const montante = capital * Math.pow(1 + taxa, tempo);

  document.getElementById("resultado").innerHTML = `
    Capital inicial: ${formatoMoeda.format(capital)} <br>
    Montante final após ${tempo} meses: ${formatoMoeda.format(montante)}
  `;
}

