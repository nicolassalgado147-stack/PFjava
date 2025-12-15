const express = require('express');
const router = express.Router();

let especialidades = [];

router.get('/', (req, res) => {
  res.send(`
    <h2>🟢especialidades</h2>

    <form method="POST">
      <input name="nombre" placeholder="Especialidad" required />
      <button>Guardar</button>
    </form>

    <ul>
      ${especialidades.map(e => `<li>${e.nombre}</li>`).join('')}
    </ul>

    <a href="/">⬅ Volver</a>
  `);
});

router.post('/', (req, res) => {
  especialidades.push(req.body);
  res.redirect('/especialidades');
});

module.exports = router;
