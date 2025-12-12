<!-- Ruta: src/routes/doctora/pacientes/+page.svelte -->
<!-- Pacientes -->
<script>
	import { onMount } from 'svelte';
	import { user } from '$lib/stores/auth.js';
	import * as PacienteService from '$lib/services/PacienteService.js';
	import { goto } from '$app/navigation';

	/** @type {Array<any>} */
	let pacientes = /** @type {Array<any>} */([]);
	let loading = true;
	let error = '';
	let searchTerm = '';

	onMount(async () => {
		try {
			// Obtener todos los pacientes atendidos por esta doctora
			// pacientes = await PacienteService.getPacientesByDoctora($user.id);
			pacientes = [];
		} catch (err) {
			error = err instanceof Error ? err.message : 'Error al cargar pacientes';
		} finally {
			loading = false;
		}
	});

	$: filteredPacientes = pacientes.filter((p) =>
		p.nombreCompleto.toLowerCase().includes(searchTerm.toLowerCase()) ||
		p.dni.includes(searchTerm)
	);

	/** @param {any} paciente */
	function handlePacienteClick(paciente) {
		goto(`/doctora/pacientes/${paciente.id}`);
	}
</script>

<div class="container">
	<div class="header">
		<h1>Mis Pacientes</h1>
		<input
			type="text"
			placeholder="Buscar por nombre o DNI..."
			bind:value={searchTerm}
			class="search-input"
		/>
	</div>

	{#if error}
		<div class="error-message">{error}</div>
	{/if}

	{#if loading}
		<p class="loading">Cargando pacientes...</p>
	{:else if filteredPacientes.length === 0}
		<div class="empty-state">
			<p>No hay pacientes registrados</p>
		</div>
	{:else}
		<div class="pacientes-grid">
			{#each filteredPacientes as paciente (paciente.id)}
				<button
					class="paciente-card"
					on:click={() => handlePacienteClick(paciente)}
				>
					<h3>{paciente.nombreCompleto}</h3>
					<p class="dni">DNI: {paciente.dni}</p>
					<p class="telefono">Telf: {paciente.telefono}</p>
					<p class="email">{paciente.correo}</p>
					<div class="footer">
						<small>Click para ver historial</small>
					</div>
				</button>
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

	.search-input {
		padding: 0.75rem 1rem;
		border: 1px solid #ddd;
		border-radius: 4px;
		font-size: 1rem;
		width: 250px;
	}

	.pacientes-grid {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
		gap: 1rem;
	}

	.paciente-card {
		background-color: white;
		border: 1px solid #ddd;
		border-radius: 8px;
		padding: 1.5rem;
		text-align: left;
		cursor: pointer;
		transition: all 0.3s ease;
	}

	.paciente-card:hover {
		border-color: #47c0a7;
		box-shadow: 0 4px 12px rgba(71, 192, 167, 0.2);
		transform: translateY(-2px);
	}

	.paciente-card h3 {
		margin: 0 0 0.5rem 0;
		color: #065893;
	}

	.paciente-card p {
		margin: 0.25rem 0;
		color: #666;
		font-size: 0.9rem;
	}

	.dni,
	.email {
		color: #047ac7;
		font-weight: 500;
	}

	.paciente-card .footer {
		margin-top: 1rem;
		padding-top: 1rem;
		border-top: 1px solid #eee;
		text-align: right;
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
