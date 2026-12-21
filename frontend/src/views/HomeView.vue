<script setup>
import { useTheme } from 'vuetify';

import enneagramLight from '../assets/enneagram-light.svg';
import enneagramDark from '../assets/enneagram-dark.svg';

const theme = useTheme();
</script>

<template>
  <section>
    <div class="home-view-container">
      <v-col>
        <div class="home-image-container">
          <v-img width="300px" aspect-ratio="16/9" cover
            :src="theme.global.current.value.dark ? enneagramDark : enneagramLight" />
        </div>
      </v-col>
    </div>
  </section>
</template>

<style scoped>
.home-view-container {
  display: flex;
  justify-content: center;
}

.home-image-container {
  display: flex;
  justify-content: center;
  max-width: 400px;
}
</style>
