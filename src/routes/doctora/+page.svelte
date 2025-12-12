<!-- Ruta: src/routes/doctora/+page.svelte -->
<!-- Dashboard Doctora -->
<script>
  import { onMount } from 'svelte';
  import { user } from '$lib/stores/auth.js';
  import * as CitaService from '$lib/services/CitaService.js';
  import CitaCard from '$lib/components/CitaCard.svelte';

  /** @type {Array<any>} */
  let citasPendientes = /** @type {Array<any>} */ ([]);
  /** @type {Array<any>} */
  let citasHoy = /** @type {Array<any>} */ ([]);
  let loading = true;
  let error = '';

  onMount(async () => {
    try {
      if ($user?.id) {
        citasPendientes = await CitaService.obtenerCitasPendientes($user.id);
        citasHoy = await CitaService.obtenerCitasDelDia($user.id, new Date());
      }
    } catch (err) {
      error = err instanceof Error ? err.message : 'Error al cargar datos';
    } finally {
      loading = false;
    }
  });
</script>

<div class="dashboard">
  <div class="header">
    <h1>Bienvenida, Dra. {$user?.nombreCompleto || 'Doctora'}!</h1>
    <p>Panel de control profesional</p>
  </div>

  <div class="stats">
    <div class="stat-card">
      <h3>{citasPendientes.length}</h3>
      <p>Citas Pendientes</p>
    </div>
    <div class="stat-card">
      <h3>{citasHoy.length}</h3>
      <p>Citas Hoy</p>
    </div>
    <div class="stat-card">
      <h3>—</h3>
      <p>Pacientes Atendidos</p>
    </div>
  </div>

  {#if error}
    <div class="error-message">{error}</div>
  {/if}

  <div class="section">
    <h2>Citas Pendientes por Confirmar</h2>
    {#if loading}
      <p>Cargando citas...</p>
    {:else if citasPendientes.length === 0}
      <div class="empty-state">
        <p>No hay citas pendientes de confirmación</p>
      </div>
    {:else}
      <div class="citas-grid">
        {#each citasPendientes.slice(0, 3) as cita (cita.id)}
          <CitaCard {cita} />
        {/each}
      </div>
      <p class="view-all"><a href="/doctora/citas/pendientes">Ver todas →</a></p>
    {/if}
  </div>

  <div class="section">
    <h2>Citas de Hoy</h2>
    {#if citasHoy.length === 0}
      <div class="empty-state">
        <p>No hay citas programadas para hoy</p>
      </div>
    {:else}
      <div class="citas-grid">
        {#each citasHoy as cita (cita.id)}
          <CitaCard {cita} />
        {/each}
      </div>
    {/if}
  </div>
</div>

<style>
  .dashboard {
    max-width: 1000px;
    margin: 0 auto;
  }

  .header {
    margin-bottom: 2rem;
  }

  .header h1 {
    margin: 0 0 0.5rem 0;
    color: #065893;
  }

  .header p {
    margin: 0;
    color: #666;
  }

  .stats {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 1rem;
    margin-bottom: 2rem;
  }

  .stat-card {
    background: linear-gradient(135deg, #065893 0%, #0a3d5c 100%);
    color: white;
    padding: 1.5rem;
    border-radius: 8px;
    text-align: center;
    box-shadow: 0 4px 12px rgba(6, 88, 147, 0.3);
  }

  .stat-card h3 {
    margin: 0;
    font-size: 2rem;
  }

  .stat-card p {
    margin: 0.5rem 0 0 0;
    font-size: 0.9rem;
    opacity: 0.9;
  }

  .section {
    background-color: white;
    padding: 1.5rem;
    border-radius: 8px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
    margin-bottom: 2rem;
  }

  .section h2 {
    margin-top: 0;
    color: #065893;
  }

  .citas-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
    gap: 1rem;
  }

  .empty-state {
    text-align: center;
    padding: 2rem;
    color: #666;
  }

  .view-all {
    text-align: right;
    margin-top: 1rem;
  }

  .view-all a {
    color: #047ac7;
    text-decoration: none;
    font-weight: 600;
  }

  .view-all a:hover {
    text-decoration: underline;
  }

  .error-message {
    background-color: #f8d7da;
    color: #721c24;
    padding: 1rem;
    border-radius: 4px;
    border: 1px solid #f5c6cb;
    margin-bottom: 1rem;
  }
</style>
