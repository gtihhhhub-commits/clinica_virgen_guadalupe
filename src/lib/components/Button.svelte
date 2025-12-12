<!-- Ruta: src/lib/components/Button.svelte -->
<script>
  /**
   * Componente reutilizable: Botón
   */
  export let variant = 'primary'; // 'primary' | 'secondary' | 'danger' | 'success'
  export let disabled = false;
  export let loading = false;
  export let type = 'button';
  export let onClick = () => {};

  // Normalizar el tipo para evitar errores de tipado
  /** @type {'button'|'submit'|'reset'} */
  let buttonType = 'button';
  $: buttonType = ['button', 'submit', 'reset'].includes(type) ? /** @type {'button'|'submit'|'reset'} */ (type) : 'button';
</script>

<button
  type={buttonType}
  class="btn btn-{variant}"
  {disabled}
  on:click={onClick}
>
  {#if loading}
    <span class="spinner"></span>
  {/if}
  <slot />
</button>

<style>
 @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700&display=swap');

  .btn {
    margin-top: 2rem;
    padding: 10px 18px;
    border: none;
    border-radius: 100px;
    cursor: pointer;
    font-size: 0.98rem;
    font-weight: 700;
    transition: transform 0.18s ease, box-shadow 0.18s ease;
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    white-space: nowrap;
    padding-inline: 1rem;
    box-shadow: 0 6px 18px rgba(10, 20, 30, 0.06);
    font-family: 'Montserrat', sans-serif;
  }

  .btn:disabled,
  .btn[disabled] {
    opacity: 0.6;
    cursor: not-allowed;
    transform: none;
    box-shadow: none;
  }

  .btn-primary {
    justify-content: center;
    background: #065893;
    color: white;
  }

  .btn-primary:hover:not(:disabled) {
    transform: translateY(-4px);
    box-shadow: 0 12px 28px rgba(32, 150, 120, 0.12);
  }

  .btn-secondary {
    background: linear-gradient(180deg, var(--color-secondary), #0a4b78);
    color: white;
  }

  .btn-secondary:hover:not(:disabled) {
    transform: translateY(-4px);
    box-shadow: 0 12px 28px rgba(6, 88, 147, 0.12);
  }

  .btn-danger {
    background: linear-gradient(180deg, var(--color-danger), #a23850);
    color: white;
  }

  .btn-danger:hover:not(:disabled) {
    transform: translateY(-4px);
    box-shadow: 0 12px 28px rgba(162, 56, 80, 0.12);
  }

  .btn-success {
    background: linear-gradient(180deg, var(--color-success), #3aa189);
    color: white;
  }

  .btn-success:hover:not(:disabled) {
    transform: translateY(-4px);
  }

  .spinner {
    display: inline-block;
    width: 16px;
    height: 16px;
    border: 2px solid rgba(255, 255, 255, 0.3);
    border-top-color: white;
    border-radius: 50%;
    animation: spin 0.8s linear infinite;
  }

  @keyframes spin {
    to {
      transform: rotate(360deg);
    }
  }
</style>
