const express = require('express');
const router = express.Router();

let areas = [];

router.get('/', (req, res) => {
  res.send(`
    <h2>🟢areas del Hospital</h2>

    <form method="POST">
      <input name="nombre" placeholder="Área" required />
      <button>Guardar</button>
    </form>

    <ul>
      ${areas.map(a => `<li>${a.nombre}</li>`).join('')}
    </ul>

    <a href="/">⬅ Volver</a>
  `);
});

router.post('/', (req, res) => {
  areas.push(req.body);
  res.redirect('/areas');
});

module.exports = router;
