<!-- Ruta: src/routes/paciente/citas/nueva/+page.svelte -->
<script lang="ts">
  import { user, isAuthenticated } from '$lib/stores/auth.js';
  import * as CitaService from '$lib/services/CitaService.js';
  import * as DoctoraRepo from '$lib/repositories/DoctoraRepository.js';
  import { SERVICIOS } from '$lib/constants/servicios.js';
  import { bloqueToHora, getBloqueDelDia } from '$lib/constants/horarios.js';
  import { goto } from '$app/navigation';
  import { onMount } from 'svelte';

  let step = 1;
  let loading = false;
  let error = '';
  let success = false;

  let servicioSeleccionado = '';
  let fechaSeleccionada = '';
  let doctoraSeleccionada = '';
  let bloqueSeleccionado: number | null = null;

  let doctoras: any[] = [];
  let bloquesDisponibles: any[] = [];
  let loadingBloques = false;

  onMount(async () => {
    try {
      doctoras = await DoctoraRepo.getAllDoctoras();
    } catch (err) {
      error = 'Error al cargar doctoras: ' + (err instanceof Error ? err.message : String(err));
    }
  });

  async function cargarBloques() {
    // Mostrar siempre todos los bloques del día (sin validar conflictos)
    if (!fechaSeleccionada || !servicioSeleccionado) return;

    loadingBloques = true;
    error = '';
    bloquesDisponibles = [];
    bloqueSeleccionado = null;

    try {
      const srv = SERVICIOS.find(s => s.id === servicioSeleccionado);
      const duracionBloques = srv ? srv.duracionBloques : 1;

      const todos = getBloqueDelDia();
      bloquesDisponibles = todos.map((b) => ({
        bloque: b.bloque,
        hora: b.hora,
        duracion: `${duracionBloques * 20} min`
      }));
    } catch (err) {
      error = 'Error al generar horarios: ' + (err instanceof Error ? err.message : String(err));
    } finally {
      loadingBloques = false;
    }
  }

  async function handleSubmit() {
    if (!servicioSeleccionado || !fechaSeleccionada || !doctoraSeleccionada || bloqueSeleccionado === null) {
      error = 'Por favor completa todos los campos.';
      return;
    }

    loading = true;
    error = '';

    try {
      const fecha = new Date(fechaSeleccionada);
      const datos = {
        pacienteId: $user.id,
        doctoraId: doctoraSeleccionada,
        servicioId: servicioSeleccionado,
        fecha,
        bloqueInicio: bloqueSeleccionado
      };

      const cita = await CitaService.reservarCita(datos);
      success = true;

      setTimeout(() => {
        goto('/paciente/citas');
      }, 2000);
    } catch (err) {
      error = err instanceof Error ? err.message : String(err);
      loading = false;
    }
  }

  function getNombreServicio(id: string) {
    const srv = SERVICIOS.find(s => s.id === id);
    return srv ? srv.nombre : '';
  }

  function getNombreDoctora(id: string) {
    const doc = doctoras?.find(d => d.id === id);
    return doc ? doc.nombreCompleto : '';
  }

  $: if (fechaSeleccionada || servicioSeleccionado || doctoraSeleccionada) {
    cargarBloques();
  }
</script>

{#if $isAuthenticated}
<div class="page">
  <header class="topbar">
    <h1>Reservar Cita</h1>
    <p>Completa los pasos para agendar tu cita con una de nuestras doctoras.</p>
  </header>

  {#if success}
    <div class="success-box">
      <h2>✓ Cita reservada exitosamente</h2>
      <p>Tu cita ha sido registrada. Serás redirigido en breve...</p>
    </div>
  {:else}
    <form on:submit|preventDefault={handleSubmit} class="form">
      {#if error}
        <div class="error-box">{error}</div>
      {/if}

      <div class="form-section" class:active={step >= 1}>
        <h2>1. Selecciona un servicio</h2>
        <div class="services-grid">
          {#each SERVICIOS as servicio (servicio.id)}
            <label class="service-card" class:selected={servicioSeleccionado === servicio.id}>
              <input type="radio" bind:group={servicioSeleccionado} value={servicio.id} />
              <div class="service-content">
                <h3>{servicio.nombre}</h3>
                <p>{servicio.descripcion}</p>
                <div class="service-meta">
                  <span class="duration">{servicio.duracionBloques * 20} min</span>
                  <span class="price">S/ {servicio.precio}</span>
                </div>
              </div>
            </label>
          {/each}
        </div>
      </div>

      <div class="form-section" class:active={step >= 2} class:disabled={!servicioSeleccionado}>
        <h2>2. Selecciona una fecha</h2>
        <input
          type="date"
          bind:value={fechaSeleccionada}
          min={new Date().toISOString().split('T')[0]}
          disabled={!servicioSeleccionado}
        />
        {#if fechaSeleccionada}
          <p class="selected-date">
            Fecha seleccionada: <strong>{new Date(fechaSeleccionada).toLocaleDateString('es-PE')}</strong>
          </p>
        {/if}
      </div>

      <div class="form-section" class:active={step >= 3} class:disabled={!fechaSeleccionada}>
        <h2>3. Selecciona una doctora</h2>
        <select bind:value={doctoraSeleccionada} disabled={!fechaSeleccionada}>
          <option value="">-- Selecciona una doctora --</option>
          {#each doctoras as doctora (doctora.id)}
            <option value={doctora.id}>{doctora.nombreCompleto}</option>
          {/each}
        </select>
      </div>

      <div class="form-section" class:active={step >= 4} class:disabled={!doctoraSeleccionada}>
        <h2>4. Selecciona un horario</h2>

        {#if loadingBloques}
          <p class="loading">Cargando horarios disponibles...</p>
        {:else if bloquesDisponibles.length === 0}
          <p class="no-bloques">No hay horarios disponibles para esta combinación.</p>
        {:else}
          <div class="bloques-grid">
            {#each bloquesDisponibles as { bloque, hora, duracion } (bloque)}
              <label class="bloque-card" class:selected={bloqueSeleccionado === bloque}>
                <input type="radio" bind:group={bloqueSeleccionado} value={bloque} />
                <div class="bloque-content">
                  <p class="hora">{hora}</p>
                  <p class="duracion">{duracion}</p>
                </div>
              </label>
            {/each}
          </div>
        {/if}
      </div>

      {#if servicioSeleccionado && fechaSeleccionada && doctoraSeleccionada && bloqueSeleccionado !== null}
        <div class="resumen">
          <h3>Resumen de tu cita</h3>
          <div class="resumen-item">
            <span>Servicio:</span>
            <strong>{getNombreServicio(servicioSeleccionado)}</strong>
          </div>
          <div class="resumen-item">
            <span>Fecha:</span>
            <strong>{new Date(fechaSeleccionada).toLocaleDateString('es-PE')}</strong>
          </div>
          <div class="resumen-item">
            <span>Doctora:</span>
            <strong>{getNombreDoctora(doctoraSeleccionada)}</strong>
          </div>
          <div class="resumen-item">
            <span>Horario:</span>
            <strong>{bloqueToHora(bloqueSeleccionado)}</strong>
          </div>
        </div>
      {/if}

      <div class="actions">
        <button type="button" class="btn outline" on:click={() => goto('/paciente/citas')}>
          Cancelar
        </button>
        <button
          type="submit"
          class="btn primary"
          disabled={!servicioSeleccionado || !fechaSeleccionada || !doctoraSeleccionada || bloqueSeleccionado === null || loading}
        >
          {loading ? 'Reservando...' : 'Confirmar Reserva'}
        </button>
      </div>
    </form>
  {/if}
</div>
{/if}

<style>
  @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700&display=swap');
  :global(body) { font-family: 'Montserrat', sans-serif; }

  .page { max-width: 900px; margin: 2rem auto; padding: 0 1rem; }

  .topbar { margin-bottom: 2rem; }
  .topbar h1 { margin: 0 0 0.5rem 0; color: #073b5a; font-size: 2rem; }
  .topbar p { margin: 0; color: #58727f; }

  .success-box {
    background: #d4edda;
    border: 1px solid #c3e6cb;
    color: #155724;
    padding: 1.5rem;
    border-radius: 10px;
    text-align: center;
  }

  .success-box h2 { margin: 0 0 0.5rem 0; }
  .success-box p { margin: 0; }

  .error-box {
    background: #f8d7da;
    border: 1px solid #f5c6cb;
    color: #721c24;
    padding: 1rem;
    border-radius: 8px;
    margin-bottom: 1.5rem;
  }

  .form { display: flex; flex-direction: column; gap: 1.5rem; }

  .form-section {
    background: linear-gradient(180deg, #ffffff, #fbfdff);
    padding: 1.25rem;
    border-radius: 12px;
    border: 1px solid #e8f1f8;
    opacity: 0.6;
    transition: opacity 0.2s ease;
  }

  .form-section.active { opacity: 1; }
  .form-section.disabled { opacity: 0.5; pointer-events: none; }

  .form-section h2 {
    margin: 0 0 1rem 0;
    color: #073b5a;
    font-size: 1.1rem;
  }

  .services-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: 12px;
  }

  .service-card {
    display: block;
    padding: 1rem;
    border: 2px solid #e8f1f8;
    border-radius: 10px;
    cursor: pointer;
    transition: all 0.2s ease;
    background: white;
  }

  .service-card:hover { border-color: #065893; box-shadow: 0 4px 12px rgba(6,88,147,0.08); }
  .service-card.selected { border-color: #065893; background: rgba(6,88,147,0.04); }

  .service-card input { display: none; }
  .service-content h3 { margin: 0 0 0.4rem 0; color: #073b5a; font-size: 1rem; }
  .service-content p { margin: 0 0 0.6rem 0; color: #58727f; font-size: 0.9rem; }

  .service-meta {
    display: flex;
    justify-content: space-between;
    font-size: 0.85rem;
    padding-top: 0.6rem;
    border-top: 1px solid #e8f1f8;
  }

  .duration { color: #179cbc; font-weight: 600; }
  .price { color: #065893; font-weight: 700; }

  input[type="date"] {
    padding: 0.6rem 0.8rem;
    border: 2px solid #e8f1f8;
    border-radius: 8px;
    font-size: 1rem;
    font-family: 'Montserrat', sans-serif;
  }

  input[type="date"]:focus { outline: none; border-color: #065893; }
  input[type="date"]:disabled { background: #f5f7f9; cursor: not-allowed; }

  .selected-date {
    margin-top: 0.5rem;
    color: #179cbc;
    font-size: 0.9rem;
  }

  select {
    padding: 0.6rem 0.8rem;
    border: 2px solid #e8f1f8;
    border-radius: 8px;
    font-size: 1rem;
    font-family: 'Montserrat', sans-serif;
    width: 100%;
  }

  select:focus { outline: none; border-color: #065893; }
  select:disabled { background: #f5f7f9; cursor: not-allowed; }

  .loading { color: #58727f; text-align: center; }
  .no-bloques { color: #c04760; text-align: center; }

  .bloques-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(110px, 1fr));
    gap: 10px;
  }

  .bloque-card {
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 0.8rem;
    border: 2px solid #e8f1f8;
    border-radius: 8px;
    cursor: pointer;
    text-align: center;
    transition: all 0.2s ease;
    background: white;
  }

  .bloque-card:hover { border-color: #065893; box-shadow: 0 4px 12px rgba(6,88,147,0.08); }
  .bloque-card.selected { border-color: #065893; background: rgba(6,88,147,0.04); }

  .bloque-card input { display: none; }
  .bloque-content { flex: 1; }
  .bloque-content .hora { margin: 0; color: #073b5a; font-weight: 700; }
  .bloque-content .duracion { margin: 0.2rem 0 0 0; color: #58727f; font-size: 0.8rem; }

  .resumen {
    background: linear-gradient(90deg, #e6f4ff, #f0f8ff);
    padding: 1rem;
    border-radius: 10px;
    border: 1px solid #c7e3f5;
  }

  .resumen h3 { margin: 0 0 0.8rem 0; color: #073b5a; }
  .resumen-item { display: flex; justify-content: space-between; padding: 0.5rem 0; border-bottom: 1px solid #d9eef7; }
  .resumen-item:last-child { border-bottom: none; }
  .resumen-item span { color: #58727f; }
  .resumen-item strong { color: #073b5a; }

  .actions {
    display: flex;
    gap: 12px;
    margin-top: 1rem;
  }

  .btn {
    padding: 0.75rem 1.5rem;
    border-radius: 10px;
    font-weight: 600;
    border: none;
    cursor: pointer;
    transition: all 0.2s ease;
  }

  .btn.primary { background: linear-gradient(90deg, #065893, #179cbc); color: white; flex: 1; }
  .btn.primary:hover:not(:disabled) { box-shadow: 0 4px 12px rgba(6,88,147,0.2); }
  .btn.primary:disabled { opacity: 0.5; cursor: not-allowed; }

  .btn.outline { background: transparent; border: 2px solid #e8f1f8; color: #065893; }
  .btn.outline:hover { border-color: #065893; background: rgba(6,88,147,0.04); }

  @media (max-width: 768px) {
    .services-grid { grid-template-columns: 1fr; }
    .bloques-grid { grid-template-columns: repeat(auto-fill, minmax(90px, 1fr)); }
  }
</style>
