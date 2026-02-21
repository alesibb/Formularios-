const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const usuarios = [];

app.post('/register', (req, res) => {
  const { username, email, password, confirmPassword, captcha } = req.body;

  if (!username || !email || !password || !confirmPassword) {
    return res.json({ mensaje: 'Campos incompletos' });
  }

  const regex = /^(?=.*[A-Z])(?=.*\d).{8,}$/;
  if (!regex.test(password)) {
    return res.json({ mensaje: 'Contraseña no válida' });
  }

  if (password !== confirmPassword) {
    return res.json({ mensaje: 'Las contraseñas no coinciden' });
  }

  if (captcha != 8) {
    return res.json({ mensaje: 'Captcha incorrecto' });
  }

  const emailExiste = usuarios.find(u => u.email === email);
  if (emailExiste) {
    return res.json({ mensaje: 'El email ya está registrado' });
  }

  usuarios.push({ username, email, password });

  res.json({ mensaje: 'Usuario registrado correctamente' });
});

app.listen(3000, () => {
  console.log('Servidor corriendo en http://localhost:3000');
});
