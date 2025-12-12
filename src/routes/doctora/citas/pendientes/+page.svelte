<!-- Ruta: src/routes/doctora/citas/pendientes/+page.svelte -->
<!-- Citas Pendientes -->
<script>
	import { onMount } from 'svelte';
	import { user } from '$lib/stores/auth.js';
	import * as CitaService from '$lib/services/CitaService.js';
	import CitaCard from '$lib/components/CitaCard.svelte';
	import Alert from '$lib/components/Alert.svelte';
	import Button from '$lib/components/Button.svelte';
	import Modal from '$lib/components/Modal.svelte';

	/** @type {Array<any>} */
	let citas = /** @type {Array<any>} */([]);
	let loading = true;
	let error = '';
	let showError = false;
	let showRejectModal = false;
	/** @type {any|null} */
	let selectedCita = null;
	let rejectReason = '';
	let rejectLoading = false;

	onMount(async () => {
		try {
			if ($user?.id) {
				citas = await CitaService.obtenerCitasPendientes($user.id);
			}
		} catch (err) {
			error = err instanceof Error ? err.message : 'Error al cargar citas';
			showError = true;
		} finally {
			loading = false;
		}
	});

	/**
	 * @param {any} cita
	 */
	async function handleConfirmCita(cita) {
		try {
			await CitaService.confirmarCita(cita.id);
			citas = citas.filter((c) => c.id !== cita.id);
		} catch (err) {
			error = err instanceof Error ? err.message : 'Error al confirmar cita';
			showError = true;
		}
	}


	/**
	 * @param {any} cita
	 */
	function handleRejectClick(cita) {
		selectedCita = cita;
		rejectReason = '';
		showRejectModal = true;
	}

	async function confirmReject() {
		if (!rejectReason.trim()) {
			error = 'Por favor ingresa un motivo de rechazo';
			showError = true;
			return;
		}

		rejectLoading = true;
		try {
			await CitaService.rechazarCita(selectedCita.id, rejectReason);
			citas = citas.filter((c) => c.id !== selectedCita.id);
			showRejectModal = false;
		} catch (err) {
			error = err instanceof Error ? err.message : 'Error al rechazar cita';
			showError = true;
		} finally {
			rejectLoading = false;
		}
	}

	function handleClose() {
		showError = false;
	}
</script>

<div class="container">
	<h1>Citas Pendientes de Confirmación</h1>

	{#if showError}
		<Alert type="error" message={error} on:close={handleClose} />
	{/if}

	{#if loading}
		<p class="loading">Cargando citas pendientes...</p>
	{:else if citas.length === 0}
		<div class="empty-state">
			<p>No hay citas pendientes de confirmación</p>
		</div>
	{:else}
		<div class="citas-list">
			{#each citas as cita (cita.id)}
				<div class="cita-item">
					<CitaCard {cita} />
					<div class="actions">
						<Button on:click={() => handleConfirmCita(cita)}>
							✓ Confirmar
						</Button>
						<Button variant="danger" on:click={() => handleRejectClick(cita)}>
							✗ Rechazar
						</Button>
					</div>
				</div>
			{/each}
		</div>
	{/if}

	{#if showRejectModal && selectedCita}
		<Modal title="Rechazar Cita" on:close={() => (showRejectModal = false)}>
			<div class="modal-content">
				<p>¿Por qué deseas rechazar esta cita?</p>
				<textarea
					bind:value={rejectReason}
					placeholder="Motivo del rechazo..."
					rows="4"
				></textarea>

				<div class="modal-actions">
					<Button variant="secondary" on:click={() => (showRejectModal = false)}>
						Cancelar
					</Button>
					<Button variant="danger" loading={rejectLoading} on:click={confirmReject}>
						{rejectLoading ? 'Rechazando...' : 'Confirmar Rechazo'}
					</Button>
				</div>
			</div>
		</Modal>
	{/if}
</div>

<style>
	.container {
		max-width: 1000px;
		margin: 0 auto;
	}

	h1 {
		color: #065893;
		margin-bottom: 2rem;
	}

	.citas-list {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
		gap: 1.5rem;
	}

	.cita-item {
		background-color: white;
		border-radius: 8px;
		box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
		overflow: hidden;
	}

	.actions {
		display: flex;
		gap: 0.5rem;
		padding: 1rem;
		border-top: 1px solid #eee;
	}

	.actions :global(button) {
		flex: 1;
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

	.modal-content {
		display: flex;
		flex-direction: column;
		gap: 1rem;
	}

	textarea {
		width: 100%;
		padding: 0.75rem;
		border: 1px solid #ddd;
		border-radius: 4px;
		font-family: inherit;
		resize: vertical;
	}

	.modal-actions {
		display: flex;
		gap: 1rem;
		justify-content: flex-end;
	}
</style>
