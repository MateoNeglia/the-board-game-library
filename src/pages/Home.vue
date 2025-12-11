<script setup>
import { computed } from "vue";
import { useGameCollection } from "@/composition/useGameCollection";

const { game } = useGameCollection();

const recommendedGames = computed(() => {
  return Array.isArray(game.value) ? game.value.slice(0, 10) : [];
});
</script>

<template>
  <div class="home-page">
    <section>
    <div class="banner">
      <picture>
        <source media="(min-width: 1200px)" srcset="/tbgl-default.jpg" type="image/webp" />
        <source media="(min-width: 750px)" srcset="/tbgl-tablet.jpg" type="image/jpeg" />
        <source media="(min-width: 300px)" srcset="/tbgl-mobile.jpg" type="image/jpeg" />
        <img src="/tbgl-default.jpg" alt="Banner" />
      </picture>
      <div class="banner-circle">
        <div class="circle-content">
          <div class="circle-overlay">
            <div class="banner-header">
              <h2 class="banner__heading">Comienza ahora</h2>
            </div>
            <div class="banner__buttons">
              <router-link class="banner-btn" to="/catalogo">Ir al catálogo</router-link>
            </div>
          </div>
        </div>
      </div>
    </div>
    </section>

  
    <section class="tutorial">
    <div class="tutorial-container">
      <h2 class="tutorial-title">¿Cómo funciona?</h2>
      <p class="tutorial-subtitle">Rentar tus juegos favoritos es tan fácil como 1, 2, 3:</p>

      <div class="tutorial-steps container">
        <div class="step">
          <div class="step-icon">
            <img src="/paso-1.png" alt="Plan Icon" height="200"/>
          </div>
          <h3 class="step-title">1. Elige tu plan</h3>
          <p class="step-desc">
            Escoge una suscripción mensual, semestral o anual según cuánto quieras jugar.
          </p>
        </div>

        <div class="step">
          <div class="step-icon">
            <img src="/paso-2.svg" alt="Catalog Icon"  height="200" />
          </div>
          <h3 class="step-title">2. Selecciona tus juegos</h3>
          <p class="step-desc">
            Accede al catálogo y agrega los juegos que quieras recibir en casa.
          </p>
        </div>

        <div class="step">
          <div class="step-icon">
            <img src="/paso-3.png" alt="Play Icon" height="200"/>
          </div>
          <h3 class="step-title">3. ¡Juega y disfruta!</h3>
          <p class="step-desc">
            Recibe tus juegos, reúnete con tus amigos y disfruta de nuevas experiencias cada mes.
          </p>
        </div>
      </div>
    </div>
    </section>

  <!-- Recommended Games Section -->
    <section class="recommendations " v-if="recommendedGames.length">
    <div class="recommendations-container container">
      <h2 class="recommendations-title">Juegos recomendados</h2>
      <p class="recommendations-subtitle">
        Empieza con algunos de nuestros títulos más populares.
      </p>

      <div class="game-grid">
        <div
          v-for="game in recommendedGames"
          :key="game.id"
          class="game-card"
        >
          <img
            :src="game.cover || '/placeholder.png'"
            :alt="game.name"
            class="game-image"
          />
          <h3 class="game-name">{{ game.name }}</h3>
          <router-link
            :to="`/game/${game.id}`"
            class="game-link"
          >
            Ver más
          </router-link>
        </div>
      </div>
    </div>
    </section>
  </div>
</template>

<style scoped>

section {
  position: relative;  
}
.banner {
  position: relative;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  overflow: hidden;
  height: 522px;
}
picture {
  position: absolute;
  top: 0;
  left: 0;
  height: 100%;
  width: 100%;
}
picture img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.banner-circle {
  position: absolute;
  top: 50%;
  left: 30%;
  transform: translate(-50%, -50%);
  z-index: 2;
  display: block;
  border-radius: 50%;
  width: clamp(16rem, 35vw, 25rem);
  aspect-ratio: 1 / 1;
  background-color: var(--bs-info);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.2);
  overflow: hidden;
}
.circle-content {
  width: 100%;
  height: 100%;
  display: grid;
  place-items: center;
  border-radius: 50%;
  padding: clamp(1rem, 2.5vw, 2rem);
}
.circle-overlay {
  z-index: 3;
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: clamp(0.5rem, 1.5vw, 1rem);
  text-align: center;
  color: #fff;
}
.banner__heading {
  font-size: clamp(1.25rem, 2.5vw, 2rem);
  margin: 0;
}
.banner__buttons {
  display: flex;
  gap: clamp(0.5rem, 1.5vw, 1rem);
}
.banner-btn {
  display: inline-block;
  padding: clamp(0.5rem, 1.5vw, 0.75rem) clamp(0.75rem, 2vw, 1rem);
  border-radius: 999px;
  background: #fff;
  color: var(--bs-info);
  text-decoration: none;
  font-weight: 600;
}
.banner-btn:hover {
  background: rgba(255, 255, 255, 0.9);
}
@media (max-width: 768px) {  
  .banner {
    height: 600px;
  }
  .banner-circle {
    width: 70vw;
    top: 28%;
    left: 50%;
  }
}


.tutorial {
  padding: 4rem 1.5rem;  
  text-align: center;
}
.tutorial-title {
  font-size: 2rem;
  font-weight: 700;
  margin-bottom: 0.5rem;
}
.tutorial-subtitle {
  color: #555;
  margin-bottom: 3rem;
}
.tutorial-steps {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 2rem;
  justify-items: center;
}
.step {
  background: white;
  border-radius: 16px;
  padding: 2rem 1.5rem;
  box-shadow: 0 6px 14px rgba(0, 0, 0, 0.08);
  max-width: 300px;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}
.step:hover {
  transform: translateY(-6px);
  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.12);
}
.step-icon {
  font-size: 2.5rem;
  margin-bottom: 1rem;
}
.step-title {
  font-weight: 600;
  color: var(--bs-info);
  margin-bottom: 0.5rem;
}
.step-desc {
  font-size: 0.95rem;
  color: #555;
  line-height: 1.4;
}


.recommendations {
  padding: 4rem 1.5rem;  
  text-align: center;
}
.recommendations-title {
  font-size: 2rem;
  font-weight: 700;
  margin-bottom: 0.5rem;
}
.recommendations-subtitle {
  color: #555;
  margin-bottom: 3rem;
}
.game-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 2rem;
  justify-items: center;
}
.game-card {
  background: #fafafa;
  border-radius: 16px;
  padding: 1rem;
  box-shadow: 0 6px 14px rgba(0, 0, 0, 0.05);
  transition: transform 0.2s ease;
  max-width: 220px;
}
.game-card:hover {
  transform: translateY(-5px);
}
.game-image {
  width: 100%;
  height: 150px;
  object-fit: cover;
  border-radius: 12px;
  margin-bottom: 1rem;
}
.game-name {
  font-weight: 600;
  color: #333;
  margin-bottom: 0.5rem;
}
.game-link {
  display: inline-block;
  font-size: 0.9rem;
  color: var(--bs-info);
  text-decoration: none;
  font-weight: 600;
}
.game-link:hover {
  text-decoration: underline;
}
</style>
