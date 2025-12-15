const express = require('express');
const router = express.Router();

let historiales = [];

router.get('/', (req, res) => {
  res.send(`
    <h2>🟢 historial Médico</h2>

    <form method="POST">
      <input name="paciente" placeholder="Paciente" required />
      <input name="diagnostico" placeholder="Diagnóstico" required />
      <button>Guardar</button>
    </form>

    <ul>
      ${historiales.map(h => `<li>${h.paciente}: ${h.diagnostico}</li>`).join('')}
    </ul>

    <a href="/">⬅ Volver</a>
  `);
});

router.post('/', (req, res) => {
  historiales.push(req.body);
  res.redirect('/historiales');
});

module.exports = router;
