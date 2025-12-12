<!-- Ruta: src/routes/+page.svelte -->
<script>
  import { goto } from '$app/navigation';
  import revGen from '../lib/assets/revision-general.webp';
  import ort from '../lib/assets/ortodoncia.webp';
  import limDental from '../lib/assets/limpieza-dental.webp';
  import blanqDental from '../lib/assets/blanqueamiento.webp';
  import impDEnt from '../lib/assets/implantes-dentales.webp';
  import dent from '../lib/assets/dentistas.webp';
  import TestimonialCard from '$lib/components/TestimonialCard.svelte';

  const goToRegistro = () => goto('/registro');
  const goToLogin = () => goto('/login');
  const goToDoctorLogin = () => goto('/doctora/login');
</script>

<style>

  @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700&display=swap');
  @import url('https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700&display=swap');
  :global(body, html, *) {
    margin: 0;
    padding: 0;
    font-family: 'Montserrat', sans-serif;
  }

  .hero {
    position: relative;
    max-width: 100vw;
    min-height: 600px;
    background: linear-gradient(135deg, rgba(6, 46, 147, 0.4), rgba(71, 192, 168, 0.4)), 
                url('../lib/assets/bienvenida.webp') no-repeat center/cover;
    background-size: cover;
    background-attachment: fixed;
    display: flex;
    justify-content: center;
    align-items: center;
    flex-direction: column;
    text-align: center;
    color: white;
    padding: 80px 40px;
    gap: 40px;
  }

  .hero-content {
    max-width: 900px;
    display: flex;
    flex-direction: column;
    gap: 24px;
    align-items: center;
  }

  .hero h1 {
    font-size: 56px;
    line-height: 64px;
    font-weight: 800;
    margin: 0;
  }

  .hero p {
    font-size: 20px;
    line-height: 30px;
    margin: 0;
    opacity: 0.95;
  }

  .hero-buttons {
    display: flex;
    gap: 16px;
    justify-content: center;
    flex-wrap: wrap;
    padding-top: 16px;
  }

  .hero-buttons button {
    padding: 14px 32px;
    border-radius: 50px;
    border: none;
    font-size: 15px;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.3s ease;
  }

  .btn-primary {
    background: white;
    color: #065893;
  }

  .btn-primary:hover {
    transform: translateY(-3px);
    box-shadow: 0 8px 20px rgba(0, 0, 0, 0.25);
  }

  .btn-secondary {
    background: #179CBC;
    color: white;
  }

  .btn-secondary:hover {
    background: #0b6f88;
    transform: translateY(-3px);
    box-shadow: 0 8px 20px rgba(0, 0, 0, 0.25);
  }


  .section {
    padding: 100px 40px;
    display: flex;
    gap: 60px;
    align-items: center;
    justify-content: center;
    margin: 0 auto;
  }

  .section:nth-child(even) {
    flex-direction: row-reverse;
  }

  .section-content {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
  }

  .section-content h2{
    font-size: 42px;
    color: #179CBC;
    margin: 0 0 24px 0;
    line-height: 48px;
  }

  .section-content h3{
    font-size: 16px;
    color: #179CBC;
    margin: 16px 0 12px 0;
  }

  .section-content p {
    font-size: 16px;
    line-height: 26px;
    color: #065893;
    margin: 0 0 28px 0;
  }

  .section-content button {
    padding: 12px 28px;
    background: #179CBC;
    color: white;
    border: none;
    border-radius: 50px;
    font-size: 15px;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.3s ease;
  }

  .section-content button:hover {
    background: #043f68;
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(6, 88, 147, 0.25);
  }

  .section-image {
    display: flex;
    justify-content: center;
    align-items: center;
  }

  .section-image img {
    width: 17vw;
    height: auto;
    aspect-ratio: 3 / 4;
    border-radius: 16px;
    object-fit: cover;
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
  }

  #nosotros {
    justify-content: flex-start;
    padding: 0;
    gap: 0;
    height: fit-content;
  }
  #nosotros .section-content {
    flex: 1;
    align-items: flex-start;
    background: #96decf;
    height: 800px;
    padding: 10vh;
    box-sizing: border-box;
    
  }

  #nosotros .section-image .img{
    width: 60vw;
    height: 800px;
    object-fit: cover;
    background: linear-gradient(-90deg, rgba(6, 46, 147, 0.081) 50%, #96decf), 
                url('$lib/assets/dentistas.webp') center/cover no-repeat;
  }

  #nosotros .section-content h2 {
    color: #065893;
    font-size: 36px;
    
  }
  #nosotros .section-content p {
    max-width: 30vw;
  }

  #contactenos {
    background-color: #065893;
    justify-content: space-around;
    align-items: flex-start;
    padding: 60px 40px;
  }

  #contactenos .section-content {
    align-items: flex-start;
  }
  #contactenos p {
    color: white;
    font-size: 16px;
    margin: 8px 0;
    
  }
  #contactenos .section-content h2 {
    color:white;
    font-size: 26px;
  }

  #contactenos .btn-secondary {
    margin-top: 20px;
    background: transparent;
    border: white 2px solid;
    color: white;
  }

  .testimonials-section {
    background: linear-gradient(135deg, rgba(71, 192, 167, 0.1), rgba(6, 88, 147, 0.05));
    padding: 100px 40px;
    display: flex;
    flex-direction: column;
    gap: 60px;
    align-items: center;
  }

  .testimonials-header {
    text-align: center;
    max-width: 1000px;
  }

  .testimonials-header h2 {
    font-size: 42px;
    color: #179CBC;
    margin: 0 0 16px 0;
  }

  .testimonials-header p {
    font-size: 16px;
    color: #065893;
    margin: 0;
    line-height: 24px;
  }

  .testimonials-container {
    display: flex;
    flex-wrap: wrap;
    gap: 26px;
    width: 100%;
    max-width: 70vw;
    justify-content: center;
  }


  .services-flex{
    display: flex;
    gap: 1vw;
  }

  .services-flex p{
    max-width: 17vw;
  }
  

  @media (max-width: 768px) {
    .hero {
      min-height: auto;
      padding: 60px 20px;
    }

    .hero h1 {
      font-size: 36px;
      line-height: 44px;
    }

    .hero p {
      font-size: 16px;
    }

    .hero-buttons {
      flex-direction: column;
      width: 100%;
    }

    .hero-buttons button {
      width: 100%;
    }

    .section {
      flex-direction: column !important;
      padding: 60px 20px;
      gap: 40px;
    }

    .section-content h2 {
      font-size: 28px;
    }

    .testimonials-container {
      grid-template-columns: 1fr;
    }
  }
</style>

<!-- Hero Section -->
<section class="hero" id="inicio">
  <div class="hero-content">
    <h1>Bienvenido a Clínica Virgen de Guadalupe</h1>
    <p>Tu sonrisa es nuestra prioridad. Ofrecemos servicios dentales de alta calidad con un enfoque en tu comodidad y bienestar.</p>
    <div class="hero-buttons">
      <button class="btn-primary" on:click={goToRegistro}>Registrarse como cliente</button>
      <button class="btn-secondary" on:click={goToLogin}>Reservar Cita</button>
    </div>
  </div>
</section>

<!-- sección de servicios ofrecidos con estilo de cartas con imagenes de cada uno de los serivicos como un carrusel -->
<section class="section" id="servicios">
  <div class="section-content">
    <h2>Sevicios destacados</h2>
    <p>Cuidamos tu salud bucal con los mejores tratamientos.</p>
    <div class="services-flex">

    <div>
      <div>
        <div class="section-image">
          <img src="{revGen}" alt="Revisión General" />
        </div>
        <h3>Revisión General</h3>
        <p>Revisión completa para evaluar la salud bucal y detectar posibles problemas.</p>
      </div>
    </div>
    <div>
      <div>
        <div class="section-image">
          <img src="{limDental}" alt="Limpieza Dental" />
        </div>
        <h3>Limpieza Dental</h3>
        <p>Realizamos una limpieza profesional para mantener tu salud bucal en óptimas condiciones.</p>
      </div>
    </div>
    <div>
      <div>
        <div class="section-image">
          <img src="{ort}" alt="Ortodoncia" />
        </div>
        <h3>Ortodoncia</h3>
        <p>Tratamientos para corregir la posición de los dientes y mejorar la estética y función dental.</p>
      </div>
    </div>
    <div>
      <div>
        <div class="section-image">
          <img src="{impDEnt}" alt="Implantes Dentales" />
        </div>
        <h3>Implantes Dentales</h3>
        <p>Soluciones para reemplazar dientes perdidos y restaurar la función masticatoria y estética.</p>
      </div>
    </div>
    <div>
      <div>
        <div class="section-image">
          <img src="{blanqDental}" alt="Blanqueamiento Dental" />
        </div>
        <h3>Blanqueamiento Dental</h3>
        <p>Tratamientos para aclarar el color de los dientes y mejorar la estética de tu sonrisa.</p>
      </div>
    </div>
    
    </div>
  </div>
</section>

<!-- About Section -->
<section class="section" id="nosotros">
  <div class="section-content">
    <h2>Acerca de Nosotros</h2>
    <p>
      En Clínica Dental Virgen de Guadalupe nos dedicamos a cuidar tu sonrisa con calidez, compromiso y profesionalismo. 
      Contamos con un equipo de especialistas altamente capacitados y tecnología moderna para ofrecerte tratamientos dentales de la más alta calidad en un ambiente seguro y confiable.
    </p>
    <p>
      Nuestra misión es brindarte una atención personalizada, enfocada en tus necesidades y bienestar, para que puedas disfrutar de una salud bucal óptima y una sonrisa radiante.Nuestra misión es brindarte una atención personalizada, enfocada en tu bienestar y en la prevensión de enfermedades bucales. 
      Queremos que cada visita sea una experiencia cómoda y positiva, ayudándote a mantener una sonrisa sana y hermosa durante toda tu vida.
      En Clínica Dental Virgen de Guadalupe, tu salud bucal es nuestra prioridad.
    </p>
    <button on:click={goToLogin}>Reserva tu Cita</button>
    
  </div>
  <div class="section-image">
    <div class="img"></div>
  </div>
</section>

<!-- Testimonials Section -->
<section class="testimonials-section" id="comentarios">
  <div class="testimonials-header">
    <h2>Lo que dicen nuestros pacientes</h2>
    <p>Lea los testimonios de nuestros clientes satisfechos. Vea cómo nuestros servicios han marcado la diferencia en sus vidas.</p>
  </div>

  <div class="testimonials-container">
    <TestimonialCard
      avatar={dent}
      name="María Fernanda R."
      role="Paciente verificada"
      stars={5}
      text="Excelente atención y trato amable. Me dejaron la sonrisa perfecta. 100% recomendados. El equipo profesional y las instalaciones impecables." />

    <TestimonialCard
      avatar={dent}
      name="Carlos M."
      role="Paciente verificada"
      stars={5}
      text="Profesionales muy atentos y cuidadosos. El tratamiento fue indoloro gracias a su experiencia. Recomiendo ampliamente." />

    <TestimonialCard
      avatar={dent}
      name="Ana García"
      role="Paciente verificada"
      stars={5}
      text="La mejor experiencia dental que he tenido. Excelente servicio y precios justos. Definitivamente volvería." />
    
    </div>
</section>

<footer class="section" id="contactenos">
  <div class="section-content">
    <h2>Contáctenos</h2>
    <p><b>Oficina:</b> Av. San Martin MZ. Flote. 5 Urb</p>
    <p><b>Teléfonos:</b> +51 985 118 020 | +51 990 218 999</p>
    <p><b>Email:</b> clinicadental@virgenguadalupe.com</p>
  </div>
  <div class="section-content" style="align-items: flex-end">
    <h2>Clínica Virgen de Guadalupe</h2>
    <p>Expertos en tratamiento dental</p>
    <p><b>Doctora:</b> Dra. María Elena Vásquez</p>
    <button class="btn-secondary" on:click={goToDoctorLogin}>Iniciar sesión como doctora</button>
  </div>
  
</footer>