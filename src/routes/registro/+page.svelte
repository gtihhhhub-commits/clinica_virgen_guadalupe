<!-- Ruta: src/routes/registro/+page.svelte -->
<script>
  import { goto } from '$app/navigation';
  import Alert from '$lib/components/Alert.svelte';
  import Input from '$lib/components/Input.svelte';
  import Button from '$lib/components/Button.svelte';
  import { registroPaciente, isLoading } from '$lib/stores/auth.js';
  import { validarPaciente } from '$lib/utils/validators.js';

  let form = {
    nombres: '',
    apellidos: '',
    dni: '',
    telefono: '',
    correo: '',
    fechaNacimiento: '',
    password: '',
    passwordConfirm: ''
  };

  let errors = {};
  let showError = '';

  async function handleSubmit() {
    errors = {};
    showError = '';

    // Validar contraseñas
    if (form.password !== form.passwordConfirm) {
      showError = 'Las contraseñas no coinciden';
      return;
    }

    // Validar con utils
    const validacion = validarPaciente(form);
    if (!validacion.valido) {
      showError = validacion.errores[0] || 'Datos inválidos';
      return;
    }

    try {
      await registroPaciente(form);
      goto('/paciente');
    } catch (error) {
      showError = error instanceof Error ? error.message : 'Error al registrarse';
    }
  }
</script>

<div class="registro-page-container">
  
    <div class="img"></div>
  <div class="registro-container">
    
      <h1>Regístrate</h1>
  
      {#if showError}
        <Alert type="error" message={showError} on:close={() => (showError = '')} />
      {/if}
  
      <form on:submit|preventDefault={handleSubmit}>
        <div class="form-row">
          <Input
            label="Nombres"
            placeholder="Tu nombre"
            bind:value={form.nombres}
            required
          />
          <Input
            label="Apellidos"
            placeholder="Tus apellidos"
            bind:value={form.apellidos}
            required
          />
        </div>
        <div class="form-row">
          <Input
          label="DNI"
          placeholder="12345678"
          bind:value={form.dni}
          required
        />
  
        <Input
          label="Teléfono"
          type="tel"
          placeholder="987654321"
          bind:value={form.telefono}
          required
        />
        </div>

        <div class="form-row">
          <Input
          label="Correo Electrónico"
          type="email"
          placeholder="tu@email.com"
          bind:value={form.correo}
          required
          style="margin-bottom: -1rem;"
        />
  
        <Input
          label="Fecha de Nacimiento"
          type="date"
          bind:value={form.fechaNacimiento}
          required
        />
        </div>


        <div class="form-row">
          <Input
          label="Contraseña"
          type="password"
          placeholder="Mínimo 6 caracteres"
          bind:value={form.password}
          required
        />
  
        <Input
          label="Confirmar Contraseña"
          type="password"
          placeholder="Repite tu contraseña"
          bind:value={form.passwordConfirm}
          required
        />
        </div>
  
        
  
        <Button type="submit" loading={$isLoading} disabled={$isLoading}>
          {$isLoading ? 'Registrando...' : 'Crear Cuenta'}
        </Button>
      </form>
  
      <p class="footer-text">
        ¿Ya tienes cuenta? <a href="/login">Inicia sesión aquí</a>
      </p>
  </div>
</div>


<style>
 @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700&display=swap');
  * {
    box-sizing: border-box;
    padding: 0;
    margin: 0;
    font-family: 'Montserrat', sans-serif;
  }
  .img {
    width: 60vw;
    height: calc(100vh - 100px);
    object-fit: cover;
    background: linear-gradient(90deg, rgba(6, 46, 147, 0.4) 50%, #c1e6df), 
                url('$lib/assets/registro-img.webp') center/cover no-repeat;

  }

  .registro-page-container {
    display: flex;
    align-items: flex-end;
    justify-content: center;
    max-height: calc(100vh - 100px);
    background: #ffffff;
  }

  .registro-container {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    min-height: calc(100vh - 100px);
    background: #31ac944d;
    padding: 1rem;
    width: 40vw;
  }


  h1 {
    margin-top: 0;
    text-align: center;
    color: #065893;
  }

  .form-row {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 1rem;
    margin-bottom: -1rem;
  }

  @media (max-width: 600px) {
    .form-row {
      grid-template-columns: 1fr;
    }
  }

  form {
    margin-bottom: 1.5rem;
  }

  :global(button[type='submit']) {
    width: 100%;
  }

  .footer-text {
    position: absolute;
    bottom: 50px;
    text-align: center;
    color: #666;
  }

  .footer-text a {
    color: #065893;
    text-decoration: none;
    font-weight: 600;
  }

  .footer-text a:hover {
    text-decoration: underline;
  }
</style>

