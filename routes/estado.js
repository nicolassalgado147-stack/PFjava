const express = require('express');
const router = express.Router();

let estado = [];

router.get('/', (req, res) => {
  res.send(`
    <h2>🟢 eatado del Sistema</h2>

    <form method="POST">
      <input name="mensaje" placeholder="Mensaje" required />
      <button>Guardar</button>
    </form>

    <ul>
      ${estado.map(e => `<li>${e.mensaje}</li>`).join('')}
    </ul>

    <a href="/">⬅ Volver</a>
  `);
});

router.post('/', (req, res) => {
  estado.push(req.body);
  res.redirect('/estado');
});

module.exports = router;
