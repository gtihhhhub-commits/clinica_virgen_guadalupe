<!-- Ruta: src/lib/components/CitaCard.svelte -->
<script>
  import { formatearFecha, formatearEstadoCita } from '../utils/formatters.js';

  /**
   * Componente: Tarjeta de Cita
   */
  export let cita;
  export let onClick = () => {};
  export let showActions = false;
  export let onEdit = () => {};
  export let onDelete = () => {};

  /**
   * Maneja teclado para accesibilidad (Enter / Space)
   * @param {KeyboardEvent} e
   */
  function handleKeyDown(e) {
    if (e.key === 'Enter' || e.key === ' ') {
      onClick();
    }
  }
</script>

<div class="cita-card" role="button" tabindex="0" on:click={onClick} on:keydown={handleKeyDown}>
  <div class="cita-header">
    <h3>{cita.servicio}</h3>
    <span class="estado" style="color: {formatearEstadoCita(cita.estado).color}">
      {formatearEstadoCita(cita.estado).texto}
    </span>
  </div>

  <div class="cita-body">
    <div class="cita-info">
      <p>
        <strong>Fecha:</strong> {formatearFecha(cita.fecha)}
      </p>
      <p>
        <strong>Hora:</strong> {cita.horaInicio} - {cita.horaFin}
      </p>
      <p>
        <strong>Duración:</strong> {cita.duracionMinutos} min
      </p>
      {#if cita.motivoRechazo}
        <p class="motivo">
          <strong>Motivo:</strong> {cita.motivoRechazo}
        </p>
      {/if}
    </div>
  </div>

  {#if showActions}
    <div class="cita-actions">
      <button class="btn-small btn-edit" on:click|stopPropagation={onEdit}>Editar</button>
      <button class="btn-small btn-delete" on:click|stopPropagation={onDelete}>Eliminar</button>
    </div>
  {/if}
</div>

<style>
  .cita-card {
    background: linear-gradient(180deg, #ffffff, #fbfdfe);
    border: 1px solid rgba(10,20,30,0.04);
    border-radius: 12px;
    padding: 1rem;
    cursor: pointer;
    transition: transform 0.18s ease, box-shadow 0.18s ease;
    box-shadow: 0 8px 28px rgba(10, 20, 30, 0.04);
  }

  .cita-card:hover {
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    transform: translateY(-2px);
  }

  .cita-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 0.75rem;
  }

  .cita-header h3 {
    margin: 0;
    color: var(--color-secondary);
    font-size: 1.15rem;
  }

  .estado {
    font-weight: 700;
    font-size: 0.8rem;
    text-transform: uppercase;
    padding: 0.25rem 0.5rem;
    border-radius: 6px;
    background: rgba(0,0,0,0.03);
  }

  .cita-body {
    margin-bottom: 0.75rem;
  }

  .cita-info p {
    margin: 0.35rem 0;
    color: var(--color-text-light);
    font-size: 0.95rem;
  }

  .cita-info strong {
    color: #333;
  }

  .motivo {
    color: var(--color-danger) !important;
    font-style: italic;
  }

  .cita-actions {
    display: flex;
    gap: 0.5rem;
    justify-content: flex-end;
  }

  .btn-small {
    padding: 6px 12px;
    font-size: 0.875rem;
    border: none;
    border-radius: 8px;
    cursor: pointer;
    transition: transform 0.12s ease, box-shadow 0.12s ease;
    box-shadow: 0 6px 18px rgba(10,20,30,0.03);
  }

  .btn-edit {
    background-color: #47c0a7;
    color: white;
  }

  .btn-edit:hover {
    background-color: #3a9a85;
  }

  .btn-delete {
    background-color: #c04760;
    color: white;
  }

  .btn-delete:hover {
    background-color: #a23850;
  }
</style>
