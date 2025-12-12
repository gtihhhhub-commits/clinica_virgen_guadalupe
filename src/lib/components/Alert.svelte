<!-- Ruta: src/lib/components/Alert.svelte -->
<script>
  /**
   * Componente reutilizable: Alerta
   */
  export let type = 'info'; // 'success' | 'error' | 'warning' | 'info'
  export let message = '';
  export let closable = true;
  export let onClose = () => {};

  let visible = true;

  function close() {
    visible = false;
    onClose();
  }
</script>

{#if visible && message}
  <div class="alert alert-{type}">
    <div class="alert-icon">
      {#if type === 'success'}
        ✅
      {:else if type === 'error'}
        ❌
      {:else if type === 'warning'}
        ⚠️
      {:else}
        ℹ️
      {/if}
    </div>
    <div class="alert-content">
      <p>{message}</p>
    </div>
    {#if closable}
      <button type="button" class="alert-close" on:click={close} aria-label="Cerrar">×</button>
    {/if}
  </div>
{/if}

<style>
  .alert {
    padding: 0.85rem 1rem;
    border-radius: 10px;
    margin: 1rem 0;
    display: flex;
    align-items: center;
    gap: 0.75rem;
  }

  .alert-content {
    flex: 1;
  }

  .alert-content p {
    margin: 0;
  }

  .alert-icon {
    width: 36px;
    height: 36px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-size: 1.1rem;
    border-radius: 8px;
  }

  .alert-success {
    background-color: #d4edda;
    color: #155724;
    border: 1px solid #c3e6cb;
  }

  .alert-error {
    background-color: #f8d7da;
    color: #721c24;
    border: 1px solid #f5c6cb;
  }

  .alert-warning {
    background-color: #fff3cd;
    color: #856404;
    border: 1px solid #ffeeba;
  }

  .alert-info {
    background-color: #d1ecf1;
    color: #0c5460;
    border: 1px solid #bee5eb;
  }

  .alert-close {
    background: none;
    border: none;
    font-size: 1.5rem;
    cursor: pointer;
    color: inherit;
    padding: 0;
    margin-left: auto;
  }

  .alert-close:hover {
    opacity: 0.7;
  }
</style>
