<!-- Ruta: src/routes/doctora/+layout.svelte -->
<!-- Layout Doctora (navbar + slot) -->
<script>
  import { goto } from '$app/navigation';
  import { isAuthenticated, userType, logout, user } from '$lib/stores/auth.js';
  import { onMount } from 'svelte';

  let isOpen = false;

  onMount(() => {
    if (!$isAuthenticated || $userType !== 'doctora') {
      goto('/doctora/login');
    }
  });

  async function handleLogout() {
    await logout();
    goto('/');
  }

  function toggleMenu() {
    isOpen = !isOpen;
  }
</script>

<nav class="navbar">
  <div class="navbar-brand">
    <h1>Clínica Virgen - Doctora</h1>
  </div>

  <div class="navbar-menu" class:active={isOpen}>
    <a href="/doctora" class="nav-link">Dashboard</a>
    <a href="/doctora/citas/pendientes" class="nav-link">Citas Pendientes</a>
    <a href="/doctora/citas/historial" class="nav-link">Historial</a>
    <a href="/doctora/pacientes" class="nav-link">Pacientes</a>
    <button class="nav-logout" on:click={handleLogout}>Logout</button>
  </div>

  <button class="menu-toggle" aria-label="Abrir menú" aria-expanded={isOpen} on:click={toggleMenu}>
    <span></span>
    <span></span>
    <span></span>
  </button>
</nav>

<main>
  {#if $isAuthenticated}
    <slot />
  {/if}
</main>

<style>
  .navbar {
    background-color: #065893;
    padding: 1rem;
    display: flex;
    justify-content: space-between;
    align-items: center;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  }

  .navbar-brand h1 {
    color: white;
    margin: 0;
    font-size: 1.5rem;
  }

  .navbar-menu {
    display: flex;
    gap: 1rem;
    align-items: center;
  }

  .nav-link {
    color: white;
    text-decoration: none;
    padding: 0.5rem 1rem;
    border-radius: 4px;
    transition: background-color 0.3s ease;
  }

  .nav-link:hover {
    background-color: #47c0a7;
  }

  .nav-logout {
    background-color: #c04760;
    color: white;
    border: none;
    padding: 0.5rem 1rem;
    border-radius: 4px;
    cursor: pointer;
    transition: background-color 0.3s ease;
  }

  .nav-logout:hover {
    background-color: #a23850;
  }

  .menu-toggle {
    display: none;
    flex-direction: column;
    background: none;
    border: none;
    cursor: pointer;
    gap: 5px;
  }

  .menu-toggle span {
    width: 25px;
    height: 3px;
    background-color: white;
    border-radius: 2px;
    transition: all 0.3s ease;
  }

  @media (max-width: 768px) {
    .menu-toggle {
      display: flex;
    }

    .navbar-menu {
      position: absolute;
      top: 60px;
      right: 0;
      left: 0;
      flex-direction: column;
      background-color: #065893;
      padding: 1rem;
      display: none;
    }

    .navbar-menu.active {
      display: flex;
    }
  }

  main {
    padding: 2rem;
    max-width: 1200px;
    margin: 0 auto;
  }
</style>
