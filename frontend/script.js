function consultarFatura() {
  const numeroFatura = document.getElementById("campoNumeroFatura").value;

  if (!numeroFatura) {
    alert("Informe o número da fatura");
    return;
  }

  window.location.href =
    `resultado-fatura.html?numeroFatura=${numeroFatura}`;
}

async function carregarResultado() {
  const parametros = new URLSearchParams(window.location.search);
  const numeroFatura = parametros.get("numeroFatura");

  if (!numeroFatura) return;

  const resposta = await fetch(
    `http://localhost:3000/api/faturas/consultar?numeroFatura=${numeroFatura}`
  );

  const dados = await resposta.json();

  const divResultado = document.getElementById("resultado");

  divResultado.innerHTML = `
    <p><strong>Fatura:</strong> ${dados.numeroFatura}</p>
    <p><strong>Cliente:</strong> ${dados.nomeCliente}</p>
    <a href="${dados.urlPdf}" target="_blank">
      📄 Visualizar PDF
    </a>
  `;
}

carregarResultado();
