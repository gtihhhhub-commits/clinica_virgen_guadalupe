<!-- Ruta: src/routes/doctora/citas/historial/+page.svelte -->
<!-- Historial de Citas -->
<script>
	import { onMount } from 'svelte';
	import { user } from '$lib/stores/auth.js';
	import * as CitaService from '$lib/services/CitaService.js';
	import CitaCard from '$lib/components/CitaCard.svelte';
	import { formatearFechaRelativa } from '$lib/utils/formatters.js';

	/** @type {Array<any>} */
	let citas = /** @type {Array<any>} */([]);
	let loading = true;
	let error = '';
	let filterDate = new Date().toISOString().split('T')[0];

	onMount(async () => {
		try {
			if ($user?.id) {
				const selectedDate = new Date(filterDate);
				citas = await CitaService.obtenerCitasDelDia($user.id, selectedDate);
			}
		} catch (err) {
			error = err instanceof Error ? err.message : 'Error al cargar historial';
		} finally {
			loading = false;
		}
	});

	function handleDateChange() {
		loading = true;
		try {
			const selectedDate = new Date(filterDate);
			// Actualizar citas con la nueva fecha
			// citas = await CitaService.obtenerCitasDelDia($user.id, selectedDate);
		} catch (err) {
			error = err instanceof Error ? err.message : 'Error al cambiar fecha';
		} finally {
			loading = false;
		}
	}
</script>

<div class="container">
	<div class="header">
		<h1>Historial de Citas</h1>
		<div class="filter">
			<label for="date">Filtrar por fecha:</label>
			<input
				id="date"
				type="date"
				bind:value={filterDate}
				on:change={handleDateChange}
			/>
		</div>
	</div>

	{#if error}
		<div class="error-message">{error}</div>
	{/if}

	{#if loading}
		<p class="loading">Cargando citas...</p>
	{:else if citas.length === 0}
		<div class="empty-state">
			<p>No hay citas para la fecha seleccionada</p>
		</div>
	{:else}
		<div class="citas-list">
			{#each citas as cita (cita.id)}
				<div class="cita-item">
					<CitaCard {cita} />
					<div class="cita-time">
						<small>{formatearFechaRelativa(cita.fecha)}</small>
					</div>
				</div>
			{/each}
		</div>
	{/if}
</div>

<style>
	.container {
		max-width: 1000px;
		margin: 0 auto;
	}

	.header {
		display: flex;
		justify-content: space-between;
		align-items: center;
		margin-bottom: 2rem;
		flex-wrap: wrap;
		gap: 1rem;
	}

	h1 {
		margin: 0;
		color: #065893;
	}

	.filter {
		display: flex;
		gap: 0.5rem;
		align-items: center;
	}

	.filter label {
		color: #333;
		font-weight: 600;
	}

	.filter input[type='date'] {
		padding: 0.5rem;
		border: 1px solid #ddd;
		border-radius: 4px;
	}

	.citas-list {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
		gap: 1rem;
	}

	.cita-item {
		background-color: white;
		border-radius: 8px;
		box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
		overflow: hidden;
	}

	.cita-time {
		padding: 0.75rem 1rem;
		background-color: #f5f5f5;
		border-top: 1px solid #eee;
		text-align: right;
		color: #666;
	}

	.empty-state {
		text-align: center;
		padding: 3rem;
		background-color: #f5f5f5;
		border-radius: 8px;
		color: #666;
	}

	.loading {
		text-align: center;
		padding: 2rem;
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
