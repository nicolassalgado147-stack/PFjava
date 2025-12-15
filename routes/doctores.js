const express = require('express');
const router = express.Router();

let doctores = [];

router.get('/', (req, res) => {
  res.send(`
    <h2>🟢doctores</h2>

    <form method="POST">
      <input name="nombre" placeholder="Nombre" required />
      <input name="especialidad" placeholder="Especialidad" required />
      <button>Guardar</button>
    </form>

    <ul>
      ${doctores.map(d => `<li>${d.nombre} - ${d.especialidad}</li>`).join('')}
    </ul>

    <a href="/">⬅ Volver</a>
  `);
});

router.post('/', (req, res) => {
  doctores.push(req.body);
  res.redirect('/doctores');
});

module.exports = router;
