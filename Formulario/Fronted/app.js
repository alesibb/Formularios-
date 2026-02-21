const { createApp } = Vue;

createApp({
  data() {
    return {
      username: '',
      email: '',
      password: '',
      confirmPassword: '',
      captcha: '',
      mensajePassword: '',
      passwordValido: false
    }
  },

  computed: {
    formularioValido() {
      return (
        this.username !== '' &&
        this.email !== '' &&
        this.passwordValido &&
        this.password === this.confirmPassword &&
        this.captcha == 8
      );
    }
  },

  methods: {
    validarPassword() {
      const regex = /^(?=.*[A-Z])(?=.*\d).{8,}$/;

      if (regex.test(this.password)) {
        this.mensajePassword = 'Contraseña segura';
        this.passwordValido = true;
      } else {
        this.mensajePassword = 'Debe tener una mayúscula y un número';
        this.passwordValido = false;
      }
    },

    async enviarFormulario() {
      const datos = {
        username: this.username,
        email: this.email,
        password: this.password,
        confirmPassword: this.confirmPassword,
        captcha: this.captcha
      };

      const respuesta = await fetch('http://localhost:3000/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(datos)
      });

      const resultado = await respuesta.json();
      alert(resultado.mensaje);
    }
  }
}).mount('#app');
