<script lang="ts">
  import { onMount } from 'svelte';
  import { goto } from '$app/navigation';
  import { initAuthListener } from '$lib/stores/auth.js';
  import { page } from '$app/stores';

  onMount(() => {
    // Inicializa el listener de auth para que authStore.loading se actualice
    const unsub = initAuthListener();
    return () => unsub && typeof unsub === 'function' && unsub();
  });

  const handleNavClick = (event: MouseEvent, href: string) => {
    event.preventDefault();
    const hashIndex = href.indexOf('#');
    if (hashIndex !== -1) {
      const id = href.slice(hashIndex + 1);
      goto(`/#${id}`);
    } else {
      goto(href);
    }
  };

  const goToRegistro = () => goto('/registro');
  const goToLogin = () => goto('/login');
  
</script>

<style>
   @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700&display=swap');
   @import url('https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700&display=swap');
  :global(html) {
    overflow-y: scroll;
  }

  :global(html, body) {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  header {
    position: sticky;
    top: 0;
    z-index: 100;
    width: 100%;
    background: #ffffff;
    padding: 10px 20px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
    height: 100px;
    display: flex;
    align-items: center;
    box-sizing: border-box;
  }

  .header-wrapper {
    position: relative;
    width: 100%;
    max-width: 1400px;
    margin: 0 auto;
    display: flex;
    align-items: center;
  }

  /* LOGO A LA IZQUIERDA */
  .logo-section {
    display: flex;
    align-items: center;
    flex-shrink: 0;
    object-fit: cover;
  }

  .logo-section img {
    height: 150px;
    width: auto;
  }

  /* NAV CENTRADO */
  nav {
    position: absolute;
    left: 50%;
    transform: translateX(-50%);
    display: flex;
    align-items: center;
    gap: 60px;
  }

  nav .links {
    display: flex;
    gap: 40px;
  }

  nav .links a {
    font-family: 'Montserrat', sans-serif;
    font-weight: 500;
    font-size: 14px;
    color: #3D3D3D;
    text-decoration: none;
    transition: color 0.3s ease;
    cursor: pointer;
  }

  nav .links a:hover{
    color: #065893;
    font-weight: 600;
  }

  /* BOTONES A LA DERECHA */
  .cta-buttons {
    margin-left: auto;
    display: flex;
    gap: 12px;
    flex-shrink: 0;
  }

  .cta-buttons button {
    padding: 10px 24px;
    border-radius: 50px;
    border: none;
    color: white;
    font-family: 'Montserrat', sans-serif;
    font-size: 14px;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.3s ease;
  }

  .btn-registrarse {
    background: #065893;
  }

  .btn-registrarse:hover {
    background: #043f68;
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(6, 88, 147, 0.25);
  }

  .btn-reservar {
    background: #179CBC;
  }

  .btn-reservar:hover {
    background: #0b6f88;
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(71, 192, 167, 0.25);
  }

  @media (max-width: 900px) {
    nav {
      position: static;
      transform: none;
      margin: 20px 0 0 0;
      flex-direction: column;
      gap: 20px;
    }

    .header-wrapper {
      flex-direction: column;
      padding-bottom: 20px;
      height: auto;
    }

    .cta-buttons {
      margin-left: 0;
    }
  }
</style>

{#if !$page.url.pathname.startsWith('/paciente')}
<header>
  <div class="header-wrapper">

    <!-- LOGO -->
    <div class="logo-section">
      <img src="/logo2.png" alt="Logo Clínica" />
    </div>

    <!-- NAV CENTRADO -->
    <nav>
      <div class="links">
        <a href="#inicio" on:click={(e) => handleNavClick(e, '#inicio')}>Inicio</a>
        <a href="#servicios" on:click={(e) => handleNavClick(e, '#servicios')}>Servicios</a>
        <a href="#nosotros" on:click={(e) => handleNavClick(e, '#nosotros')}>Nosotros</a>
        <a href="#comentarios" on:click={(e) => handleNavClick(e, '#comentarios')}>Comentarios</a>
        <a href="#contactenos" on:click={(e) => handleNavClick(e, '#contactenos')}>Contáctenos</a>

      </div>
    </nav>

    <!-- BOTONES DERECHA -->
    <div class="cta-buttons">
      <button class="btn-registrarse" on:click={goToRegistro}>Registrarse</button>
      <button class="btn-reservar" on:click={goToLogin}>Reservar Cita</button>
    </div>

  </div>
</header>
{/if}

<main class="main-content">
  <slot />
</main>
