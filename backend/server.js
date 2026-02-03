const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

/**
 * Endpoint de consulta de faturas
 * Simula o comportamento do sistema real
 */
app.get("/api/faturas/consultar", (req, res) => {
  const numeroFatura = req.query.numeroFatura;

  if (!numeroFatura) {
    return res.status(400).json({
      erro: "Número da fatura não informado"
    });
  }

  // PDF público apenas para demonstração
  const urlPdf =
    "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf";

  return res.json({
    numeroFatura,
    nomeCliente: "Cliente de Teste",
    urlPdf
  });
});

app.listen(PORT, () => {
  console.log(`✅ Backend rodando em http://localhost:${PORT}`);
});
