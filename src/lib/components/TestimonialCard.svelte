<script>
  export let avatar = '/assets/images/paciente1.jpg';
  export let name = 'Paciente';
  export let role = 'Paciente verificada';
  export let stars = 5; // number of stars
  export let text = '';

  const starsString = typeof stars === 'number'
    ? '★'.repeat(Math.max(0, Math.min(5, Math.round(stars))))
    : String(stars);
</script>

<div class="testimonial-card">
  <div class="testimonial-header">
    <img src={avatar} alt="Paciente" class="testimonial-avatar">
    <div class="testimonial-info">
      <h3>{name}</h3>
      <p>{role}</p>
      <div class="stars">{starsString}</div>
      <p class="testimonial-text">{text}</p>
    </div>
  </div>
  
</div>

<style>
.testimonial-card {
    flex: 1;
    position: relative;
    display: flex;
    flex-direction: column;
    gap: 20px;
    background: white;
    padding: 32px;
    border-radius: 16px;
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
    max-width: 500px;
}

.testimonial-card::before {
  /* top solid red bar placed outside the card */
  content: '';
  position: absolute;
  top: -6px; /* moved above the card */
  left: 0px; /* extend a bit to the left so top bar meets right bar visually */
  height: calc(100% + 6px); /* thickness of the top bar */
  width: calc(100% + 6px ); /* stretch past both sides */
  background: #065893;
  border-radius: 22px;
  pointer-events: none;
  z-index: -2;
}


  .testimonial-card:hover {
    
    transition: 0.3s ease;
    transform: translateY(-4px);
    box-shadow: 0 12px 28px rgba(0, 0, 0, 0.12);
  }

  .testimonial-header {
    display: flex;
    gap: 20px;
    align-items: flex-start;
  }

  .testimonial-card:hover .testimonial-info {
    animation-duration: 0s;
    color:white;
  }
  

  .testimonial-avatar {
    width: 150px;
    aspect-ratio: 3/4;
    border-radius: 16px;
    object-fit: cover;
    flex-shrink: 0;
  }

  .testimonial-info{
    color: #065893;
  }

  .testimonial-info h3 {
    font-size: 16px;
    font-weight: 600;
    margin: 0;
  }

  .testimonial-info p {
    font-size: 13px;
    margin: 0;
    min-width: 200px;
  }

  .testimonial-text {
    font-size: 15px;
    line-height: 24px;
    margin: 0;
  }

  .stars {
    color: #FFB800;
    font-size: 14px;
  }
</style>