<script setup>

</script>

<template>
  <v-container>
    <v-row class="justify-center">
      <v-col cols="12" md="10" lg="8">
        <v-card class="pa-6 mb-6">
          <h1 class="text-h3 text-center mb-6">Sobre Nosotros</h1>
          
          <v-divider class="mb-6"></v-divider>
          
          <div class="text-body-1">
            <h2 class="text-h4 mb-4">Nuestra Historia</h2>
            <p class="mb-4">
              The Board Game Library nació de la pasión por los juegos de mesa y el deseo de crear una comunidad donde los amantes de este hobby pudieran descubrir, compartir y disfrutar de una amplia variedad de juegos sin la necesidad de invertir grandes cantidades de dinero en cada título.
            </p>
            <p class="mb-6">
              Fundada en 2022, nuestra biblioteca ha crecido hasta ofrecer cientos de títulos para todos los gustos y edades, desde clásicos atemporales hasta las últimas novedades del mercado.
            </p>

            <h2 class="text-h4 mb-4">Nuestra Misión</h2>
            <p class="mb-6">
              Nuestra misión es hacer que los juegos de mesa sean accesibles para todos, fomentando la interacción social, el pensamiento estratégico y momentos de diversión compartida a través de nuestro servicio de alquiler y eventos comunitarios.
            </p>

            <h2 class="text-h4 mb-4">Nuestro Equipo</h2>
            <v-row>
              <v-col cols="12" sm="6" md="4">
                <v-card class="mb-4">
                  <v-img
                    src="/about-avatar-1.png"
                    height="300"
                    cover
                  ></v-img>
                  <v-card-title>Ana García</v-card-title>
                  <v-card-subtitle>Fundadora & CEO</v-card-subtitle>
                  <v-card-text>
                    Apasionada por los juegos de estrategia y la creación de comunidades.
                  </v-card-text>
                </v-card>
              </v-col>
              
              <v-col cols="12" sm="6" md="4">
                <v-card class="mb-4">
                  <v-img
                    src="/about-avatar-2.png"
                    height="300"
                    cover
                  ></v-img>
                  <v-card-title>Carlos Rodríguez</v-card-title>
                  <v-card-subtitle>Director de Operaciones</v-card-subtitle>
                  <v-card-text>
                    Experto en logística y gestión de inventario de juegos.
                  </v-card-text>
                </v-card>
              </v-col>
              
              <v-col cols="12" sm="6" md="4">
                <v-card class="mb-4">
                  <v-img
                    src="/about-avatar-3.png"
                    height="300"
                    cover
                  ></v-img>
                  <v-card-title>Laura Martínez</v-card-title>
                  <v-card-subtitle>Coordinadora de Eventos</v-card-subtitle>
                  <v-card-text>
                    Organizadora de torneos y eventos comunitarios.
                  </v-card-text>
                </v-card>
              </v-col>
            </v-row>

            <h2 class="text-h4 mb-4 mt-6">Contáctanos</h2>
            <p class="mb-2">
              <strong>Dirección:</strong> Calle Principal 123, Ciudad
            </p>
            <p class="mb-2">
              <strong>Email:</strong> info@boardgamelibrary.com
            </p>
            <p class="mb-2">
              <strong>Teléfono:</strong> (123) 456-7890
            </p>
            <p class="mb-6">
              <strong>Horario:</strong> Lunes a Sábado, 10:00 - 20:00
            </p>
          </div>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<style scoped>
.v-card {
  border-radius: 8px;
  transition: transform 0.3s;
}

.v-card:hover {
  transform: translateY(-5px);
}
</style>