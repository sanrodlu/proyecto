const express = require('express');
const app = express();
 
// (!) VULNERABLE: secreto hardcodeado en el codigo fuente.
// GitLeaks lo va a detectar en el pipeline (A03:2025 Supply Chain).
const API_KEY = "MOCK_SECRET_KEY_1234567890abcdef_NO_USAR_EN_CODIGO_REAL";

app.get('/', (req, res) => {
  res.send('API del proyecto');
});
 
// (!) VULNERABLE: eval() ejecuta cualquier codigo JS que llegue
// por la URL. Semgrep lo va a detectar (A05:2025 Injection).
app.get('/calc', (req, res) => {
  const { expr } = req.query;
  const resultado = eval(expr);
  res.json({ resultado });
});
 
app.listen(3000, () => console.log('Servidor en http://localhost:3000'));