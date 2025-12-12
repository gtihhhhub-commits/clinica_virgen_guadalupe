<!-- Ruta: src/lib/components/Input.svelte -->
<script>
  /**
   * Componente reutilizable: Input con validación
   */
  export let type = 'text';
  export let placeholder = '';
  export let value = '';
  export let error = '';
  export let label = '';
  export let required = false;
  export let disabled = false;
  export let style = '';

  let inputElement;

  /** @param {Event} e */
  function handleChange(e) {
    // @ts-ignore - evento DOM genérico
    value = e.target.value;
  }
</script>

<div class="form-group">
  {#if label}
    <label for={label}>
      {label}
      {#if required}<span class="required">*</span>{/if}
    </label>
  {/if}
  <input
    bind:this={inputElement}
    {type}
    {placeholder}
    {value}
    {disabled}
    on:change={handleChange}
    on:input={handleChange}
    class:error={!!error}
    style={style}
  />
  {#if error}
    <span class="error-text">{error}</span>
  {/if}
</div>

<style>
  .form-group {
    margin-bottom: 1rem;
    margin-top: 2rem;
    display: flex;
    flex-direction: column;
    min-width: max-content;
  }

  label {
    margin-bottom: 0.5rem;
    font-weight: 600;
    color: #179CBC;
  }

  .required {
    color: #179CBC;
    margin-left: 0.25rem;
  }

  input {
    padding: 12px 14px;
    border: 1px solid #47c0a7;
    border-radius: 8px;
    font-size: 1rem;
    font-family: inherit;
    transition: border-color 0.18s ease, box-shadow 0.18s ease, transform 0.18s ease;
    background: transparent;
    box-shadow: 0 6px 18px rgba(10, 20, 30, 0.03);
  }

  input:focus {
    outline: none;
    border-color: #179CBC;
    box-shadow: 0 0 4px rgba(71, 192, 167, 0.3);
  }

  input.error {
    border-color: var(--color-danger);
    box-shadow: 0 6px 16px rgba(192, 71, 96, 0.08);
    transform: translateY(-1px);
  }

  input:disabled {
    background-color: #f5f5f5;
    cursor: not-allowed;
  }

  .error-text {
    color: #c04760;
    font-size: 0.875rem;
    margin-top: 0.25rem;
  }
</style>
