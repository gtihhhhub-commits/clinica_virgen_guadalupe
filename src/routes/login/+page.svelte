<!-- Ruta: src/routes/login/+page.svelte -->
<script>
  import { goto } from '$app/navigation';
  import Alert from '$lib/components/Alert.svelte';
  import Input from '$lib/components/Input.svelte';
  import Button from '$lib/components/Button.svelte';
  import logo from '$lib/assets/logo.png';
  import { loginPaciente, isLoading, authStore } from '$lib/stores/auth.js';

  let correo = '';
  let password = '';
  let localError = '';
  let showError = false;

  async function handleSubmit() {
    // Validación local
    if (!correo.includes('@')) {
      localError = 'Email inválido';
      showError = true;
      return;
    }

    if (password.length < 6) {
      localError = 'La contraseña debe tener al menos 6 caracteres';
      showError = true;
      return;
    }

    try {
      localError = '';
      showError = false;
      await loginPaciente(correo, password);
      goto('/paciente');
    } catch (error) {
      localError = (error instanceof Error ? error.message : 'Error al iniciar sesión');
      showError = true;
    }
  }

  function handleClose() {
    showError = false;
  }
</script>
<div class="login-page-container">

  <div class="img"></div>
  <div class="login-container">
      <img src={logo} alt="Logo Clínica Virgen Guadalupe" width="100" style="margin-bottom: 40px;"/>
      <h1>Inicia sesión en tu cuenta</h1>
  
      {#if showError}
        <Alert type="error" message={localError} on:close={handleClose} />
      {/if}
  
      <form on:submit|preventDefault={handleSubmit}>
        <Input
          type="email"
          label="Correo Electrónico"
          placeholder="tu@email.com"
          bind:value={correo}
          required
          style="width: 430px"
        />
  
        <Input
          type="password"
          label="Contraseña"
          placeholder="Tu contraseña"
          bind:value={password}
          required
          style="width: 430px"
        />
  
        <Button type="submit" loading={$isLoading} disabled={$isLoading}>
          {$isLoading ? 'Iniciando sesión...' : 'Iniciar Sesión'}
        </Button>
      </form>
  
      <p class="footer-text">
        ¿No tienes cuenta? <a href="/registro">Regístrate aquí</a>
      </p>
  
      <div class="divider">O</div>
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
                url('$lib/assets/login-img.webp') center/cover no-repeat;

  }
  .login-page-container {
    display: flex;
    align-items: flex-end;
    justify-content: center;
    max-height: calc(100vh - 100px);
    background: #ffffff;
    overflow-y: hidden;
  }

  .login-container {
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
    margin-bottom: 0.5rem;
    text-align: center;
    color: #065893;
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
    font-size: 0.95rem;
    margin: 1rem 0;
  }

  .footer-text a {
    color: #065893;
    text-decoration: none;
    font-weight: 600;
  }

  .footer-text a:hover {
    text-decoration: underline;
  }

  .divider {
    text-align: center;
    margin: 1rem 0;
    color: #ccc;
    position: relative;
  }

  .divider::before,
  .divider::after {
    content: '';
    position: absolute;
    top: 50%;
    width: 45%;
    height: 1px;
    background-color: #ddd;
  }

  .divider::before {
    left: 0;
  }

  .divider::after {
    right: 0;
  }
</style>

