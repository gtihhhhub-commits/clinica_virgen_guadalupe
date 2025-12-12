<!-- Ruta: src/routes/doctora/login/+page.svelte -->
<script>
  import { goto } from '$app/navigation';
  import Alert from '$lib/components/Alert.svelte';
  import Input from '$lib/components/Input.svelte';
  import Button from '$lib/components/Button.svelte';
  import { loginDoctora, isLoading } from '$lib/stores/auth.js';

  let codigo = '';
  let password = '';
  let localError = '';
  let showError = false;

  async function handleSubmit() {
    if (!codigo.trim()) {
      localError = 'El código de colegiado es requerido';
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
      await loginDoctora(codigo, password);
      goto('/doctora');
    } catch (error) {
      localError = error instanceof Error ? error.message : 'Error al iniciar sesión';
      showError = true;
    }
  }

  function handleClose() {
    showError = false;
  }
</script>

<div class="login-container">
  <div class="login-card">
    <h1>Login - Doctora</h1>
    <p class="subtitle">Accede a tu panel profesional</p>

    {#if showError}
      <Alert type="error" message={localError} on:close={handleClose} />
    {/if}

    <form on:submit|preventDefault={handleSubmit}>
      <Input
        label="Código de Colegiado"
        placeholder="COP-12345"
        bind:value={codigo}
        required
      />

      <Input
        label="Contraseña"
        type="password"
        placeholder="Tu contraseña"
        bind:value={password}
        required
      />

      <Button type="submit" loading={$isLoading} disabled={$isLoading}>
        {$isLoading ? 'Iniciando sesión...' : 'Ingresar'}
      </Button>
    </form>

    <p class="footer-text">
      <a href="/">← Volver al inicio</a>
    </p>
  </div>
</div>

<style>
  .login-container {
    display: flex;
    align-items: center;
    justify-content: center;
    min-height: calc(100vh - 60px);
    background: linear-gradient(135deg, #f5f5f5 0%, #e0eef7 100%);
    padding: 1rem;
  }

  .login-card {
    background-color: white;
    padding: 2rem;
    border-radius: 8px;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
    width: 100%;
    max-width: 400px;
  }

  h1 {
    margin-top: 0;
    text-align: center;
    color: #065893;
  }

  .subtitle {
    text-align: center;
    color: #666;
    margin-bottom: 1.5rem;
  }

  form {
    margin-bottom: 1.5rem;
  }

  :global(button[type='submit']) {
    width: 100%;
  }

  .footer-text {
    text-align: center;
    color: #666;
  }

  .footer-text a {
    color: #047ac7;
    text-decoration: none;
    font-weight: 600;
  }

  .footer-text a:hover {
    text-decoration: underline;
  }
</style>

