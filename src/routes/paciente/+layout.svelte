<!-- Ruta: src/routes/paciente/+layout.svelte -->
<script lang="ts">
  import { goto } from '$app/navigation';
  import { isAuthenticated, userType, logout, user } from '$lib/stores/auth.js';
  import { onMount } from 'svelte';

  let isOpen = false;
  let showProfile = false;

  onMount(() => {
    if (!$isAuthenticated || $userType !== 'paciente') {
      goto('/login');
    }
  });

  async function handleLogout() {
    await logout();
    goto('/');
  }

  function toggleMenu() {
    isOpen = !isOpen;
  }

  function toggleProfile() {
    showProfile = !showProfile;
  }

  const go = (href: string) => {
    goto(href);
    isOpen = false;
    showProfile = false;
  };
</script>

<header class="header">
  <div class="header-wrapper">
    <!-- LOGO -->
    <div class="logo-section">
      <img src="/logo2.png" alt="Logo Clínica" />
    </div>

    <!-- NAV CENTRADO -->
    <nav class="nav-center">
      
      <a class="nav-item" href="/paciente/perfil" on:click|preventDefault={() => go('/paciente')}>Perfil</a>
      <a class="nav-item" href="/paciente/citas" on:click|preventDefault={() => go('/paciente/citas')}>Mis Citas</a>
      <a class="nav-item" href="/paciente/citas/historial" on:click|preventDefault={() => go('/paciente/citas/historial')}>Historial</a>
    </nav>
    

      <button class="menu-toggle" aria-label="Abrir menú" aria-expanded={isOpen} on:click={toggleMenu}>
        <span></span>
        <span></span>
        <span></span>
      </button>
    </div>

  <!-- Mobile menu -->
  <div class="mobile-menu" class:active={isOpen}>
    <a href="/paciente/citas" on:click|preventDefault={() => go('/paciente/citas')}>Mis Citas</a>
    <a href="/paciente/citas/historial" on:click|preventDefault={() => go('/paciente/citas/historial')}>Historial</a>
    <a href="/paciente/perfil" on:click|preventDefault={() => go('/paciente')}>Perfil</a>
    <button class="logout-btn" on:click={handleLogout}>Cerrar sesión</button>
  </div>
</header>

<main>
  {#if $isAuthenticated}
    <slot />
  {/if}
</main>

<style>
  @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700&display=swap');

  .header {
    position: sticky;
    top: 0;
    z-index: 100;
    width: 100%;
    background: #ffffff;
    box-shadow: 0 2px 8px rgba(0,0,0,0.06);
  }

  .header-wrapper {
    max-width: 1200px;
    margin: 0 auto;
    display: flex;
    align-items: center;
    gap: 20px;
    padding: 12px 20px;
  }

  .logo-section img {
    height: 64px;
    width: auto;
    object-fit: contain;
  }

  .nav-center {
    margin: 0 auto;
    display: flex;
    gap: 28px;
    align-items: center;
  }

  .nav-item {
    font-family: 'Montserrat', sans-serif;
    color: #3D3D3D;
    text-decoration: none;
    font-weight: 600;
    padding: 8px 12px;
    border-radius: 8px;
    transition: background 0.2s ease, color 0.2s ease;
  }

  .nav-item:hover {
    color: #065893;
    background: rgba(6,88,147,0.06);
  }


  .logout-btn {
    margin-top: 6px;
    background: #c04760;
    color: white;
    border: none;
    padding: 8px 10px;
    border-radius: 6px;
    cursor: pointer;
  }

  .menu-toggle {
    display: none;
    flex-direction: column;
    background: none;
    border: none;
    cursor: pointer;
    gap: 5px;
    margin-left: 6px;
  }

  .menu-toggle span {
    width: 26px;
    height: 3px;
    background-color: #065893;
    border-radius: 2px;
  }

  /* Mobile menu */
  .mobile-menu {
    display: none;
    flex-direction: column;
    gap: 8px;
    padding: 12px 20px 18px 20px;
    border-top: 1px solid #f0f0f0;
    background: white;
  }

  .mobile-menu.active {
    display: flex;
  }

  @media (max-width: 880px) {
    .nav-center {
      display: none;
    }

    .menu-toggle {
      display: flex;
    }
  }

  main {
    padding: 2rem;
    max-width: 1200px;
    margin: 0 auto;
  }
</style>

