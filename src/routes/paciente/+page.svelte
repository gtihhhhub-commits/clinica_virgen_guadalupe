<!-- Perfil del paciente: saludo, acciones y datos personales -->
<script lang="ts">
  import { user, isAuthenticated, logout } from '$lib/stores/auth.js';
  import { goto } from '$app/navigation';

  const go = (href: string) => goto(href);

  async function handleLogout() {
    await logout();
    goto('/');
  }
</script>

{#if $isAuthenticated}
<div class="profile-page">
  <header class="hero">
    <div class="hero-inner">
      <div class="greeting">
        <h1>Hola, <span class="name">{$user?.nombreCompleto || $user?.nombres || 'Paciente'}</span></h1>
        <p class="lead">Bienvenido a tu perfil. Aquí puedes ver y actualizar tus datos, revisar tus citas y acceder a tu historial clínico.</p>
        
      </div>

      <div class="hero-card">
        <div class="avatar-large">{($user?.nombreCompleto || 'P').charAt(0)}</div>
        <div class="mini-info">
          <div class="mi-row"><strong>{ $user?.nombreCompleto || $user?.nombres || 'Paciente' }</strong></div>
          <div class="mi-row muted">{ $user?.correo || $user?.email || '—' }</div>
          <div class="mi-row muted">{ $user?.telefono || '—' }</div>
        </div>
      </div>
    </div>
  </header>

  <section class="data-section">
    <div class="data-card">
      <h2>Mis datos</h2>
      <div class="data-grid">
        <div class="data-item">
          <span class="label">Nombre</span>
          <span class="value">{ $user?.nombreCompleto || ($user?.nombres + ' ' + $user?.apellidos) || 'N/A' }</span>
        </div>
        <div class="data-item">
          <span class="label">DNI</span>
          <span class="value">{ $user?.dni || 'N/A' }</span>
        </div>
        <div class="data-item">
          <span class="label">Teléfono</span>
          <span class="value">{ $user?.telefono || 'N/A' }</span>
        </div>
        <div class="data-item">
          <span class="label">Correo</span>
          <span class="value">{ $user?.correo || $user?.email || 'N/A' }</span>
        </div>
        <div class="data-item">
          <span class="label">Nacimiento</span>
          <span class="value">{ $user?.fechaNacimiento ? new Date($user.fechaNacimiento).toLocaleDateString() : 'N/A' }</span>
        </div>
      </div>
      <div class="data-actions">
        <button class="btn" on:click={() => go('/paciente/citas/historial')}>Ver historial de citas</button>
        <button class="btn logout" on:click={handleLogout}>Cerrar sesión</button>
      </div>
    </div>
  </section>
</div>
{/if}

<style>
  @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700&display=swap');

  :global(body) { font-family: 'Montserrat', sans-serif; }

  .profile-page { max-width: 1100px; margin: 2.5rem auto; padding: 0 1.25rem; }

  .hero {
    background: linear-gradient(135deg, #e6f4ff 0%, #f0f8ff 40%, #ffffff 100%);
    border-radius: 16px;
    padding: 1.25rem;
    box-shadow: 0 10px 30px rgba(6,88,147,0.06);
  }

  .hero-inner { display: flex; gap: 24px; align-items: center; justify-content: space-between; }

  .greeting h1 { margin: 0 0 0.4rem 0; font-size: 2rem; color: #073b5a; }
  .greeting .name { background: linear-gradient(90deg,#065893,#179cbc); -webkit-background-clip: text; background-clip: text; color: transparent; font-weight: 700; }

  .lead { margin: 0 0 1rem 0; color: #36596b; max-width: 58%; }

 
  .btn { padding: 0.6rem 1rem; border-radius: 10px; font-weight: 600; border: none; cursor: pointer; }
  
  .hero-card { background: linear-gradient(180deg,#ffffff,#f7fbff); padding: 14px; border-radius: 12px; display:flex; gap:12px; align-items:center; box-shadow: 0 6px 20px rgba(6,88,147,0.04); }
  .avatar-large { background: linear-gradient(135deg,#065893,#47c0a7); color: white; width:84px; height:84px; border-radius:50%; display:flex; align-items:center; justify-content:center; font-size:2rem; font-weight:700; }
  .mini-info .mi-row { font-weight:600; color:#073b5a; }
  .mini-info .muted { color:#6b7f8a; font-weight:500; }

  .data-section { margin-top: 1.4rem; }
  .data-card { background: linear-gradient(180deg,#ffffff,#fbfdff); padding:1.25rem; border-radius:14px; box-shadow: 0 8px 24px rgba(6,88,147,0.04); }
  .data-card h2 { margin:0 0 0.8rem 0; color:#073b5a; }

  .data-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px; }
  .data-item { background: rgba(6,88,147,0.03); padding: 12px; border-radius:10px; }
 
  .label { display:block; font-size:0.8rem; color:#6b7f8a; }
  .value { display:block; margin-top:6px; font-weight:700; color:#123445; }

  .data-actions { display:flex; gap:10px; margin-top:14px; }
  .btn.logout { background:#e74c3c; color:white; }

  @media (max-width: 880px) {
    .hero-inner { flex-direction: column; align-items: flex-start; }
    .lead { max-width: 100%; }
    .data-grid { grid-template-columns: 1fr; }
  }

</style>
