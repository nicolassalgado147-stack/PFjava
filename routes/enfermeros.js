const express = require('express');
const router = express.Router();

let enfermeros = [];

router.get('/', (req, res) => {
  res.send(`
    <h2>🟢enfermeros</h2>

    <form method="POST">
      <input name="nombre" placeholder="Nombre" required />
      <input name="turno" placeholder="Turno" required />
      <button>Guardar</button>
    </form>

    <ul>
      ${enfermeros.map(e => `<li>${e.nombre} - Turno ${e.turno}</li>`).join('')}
    </ul>

    <a href="/">⬅ Volver</a>
  `);
});

router.post('/', (req, res) => {
  enfermeros.push(req.body);
  res.redirect('/enfermeros');
});

module.exports = router;
