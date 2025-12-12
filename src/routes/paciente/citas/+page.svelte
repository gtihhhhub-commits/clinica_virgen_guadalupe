<!-- Ruta: src/routes/paciente/citas/+page.svelte -->
<script lang="ts">
	import { onMount } from 'svelte';
	import { user, isAuthenticated } from '$lib/stores/auth.js';
	import * as CitaService from '$lib/services/CitaService.js';
	import CitaCard from '$lib/components/CitaCard.svelte';
	import { goto } from '$app/navigation';

	let citas: any[] = [];
	let loading = true;
	let error = '';

	onMount(async () => {
		try {
			if ($isAuthenticated && $user?.id) {
				const res = await CitaService.obtenerCitasPaciente($user.id);
				// asegurar orden descendente por fecha (server ya lo devuelve así)
				citas = res.sort((a, b) => new Date(b.fecha).getTime() - new Date(a.fecha).getTime());
			}
		} catch (err) {
			error = err instanceof Error ? err.message : String(err);
		} finally {
			loading = false;
		}
	});

	const verCita = (cita: { id: any; }) => goto(`/paciente/citas/${cita.id}`);
	const nuevaCita = () => goto('/paciente/citas/nueva');
</script>

{#if $isAuthenticated}
<div class="page">
	<header class="topbar">
		<div class="topbar-inner">
			<div>
				<h1>Mis Citas</h1>
				<p class="subtitle">Todas tus citas registradas en el sistema, de la más reciente a la más antigua.</p>
			</div>

			<div class="actions">
				<button class="btn primary" on:click={nuevaCita}>+ Reservar Cita</button>
			</div>
		</div>
	</header>

	<main class="list-area">
		{#if loading}
			<div class="empty">Cargando citas...</div>
		{:else if error}
			<div class="empty error">{error}</div>
		{:else if citas.length === 0}
			<div class="empty">
				<img src="/icons/empty-calendar.svg" alt="Sin citas" />
				<p>No tienes citas registradas.</p>
				<button class="btn outline" on:click={nuevaCita}>Reservar una cita</button>
			</div>
		{:else}
			<div class="grid">
				{#each citas as cita (cita.id)}
					<CitaCard {cita} onClick={() => verCita(cita)} />
				{/each}
			</div>
		{/if}
	</main>
</div>
{/if}

<style>
	@import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700&display=swap');
	:global(body) { font-family: 'Montserrat', sans-serif; }

	.page { max-width: 1100px; margin: 2rem auto; padding: 0 1rem; }

	.topbar { background: linear-gradient(90deg,#f2fbff,#f8fdff); padding: 16px; border-radius: 12px; box-shadow: 0 8px 20px rgba(6,88,147,0.04); }
	.topbar-inner { display:flex; justify-content:space-between; align-items:center; gap:12px; }
	.topbar h1 { margin:0; color:#073b5a; }
	.subtitle { margin:4px 0 0 0; color:#58727f; }

	.actions { display:flex; gap:8px; }
	.btn { padding: 0.6rem 0.9rem; border-radius:10px; font-weight:600; border:none; cursor:pointer; }
	.btn.primary { background: linear-gradient(90deg,#065893,#179cbc); color:white; }
	.btn.outline { background:transparent; border:2px solid rgba(6,88,147,0.08); color:#065893; }

	.list-area { margin-top: 1rem; }
	.empty { text-align:center; padding: 2rem; color:#445a66; }
	.empty.error { color:#c04760; }
	.empty img { width:96px; margin-bottom:12px; }

	.grid { display: grid; gap: 12px; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); }

	@media (max-width: 880px) { .topbar-inner { flex-direction: column; align-items:flex-start; } }
</style>
