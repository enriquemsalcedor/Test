<script setup>
import HelloWorld from './components/HelloWorld.vue'
import { RouterView } from 'vue-router'
import Header from './components/Header.vue'
import Footer from './components/Footer.vue'
import { computed, ref } from 'vue'
   
    const estilosGlobales = computed(() => {
        return {
            '--color-body': localStorage.body,
            '--color-titulo': localStorage.titulo,
            '--color-subtitulo': localStorage.subtitulo,
            '--color-contenido': localStorage.contenido,
        };
    });
</script>

<template>
  <Header/>

  <main :style="estilosGlobales">
    <RouterView />
  </main>


  <Footer/>
   
</template>

<style>
  :root {
    --color-body: ''; 
    --color-titulo: #000000; 
    --color-subtitulo: #000000; 
    --color-contenido: #000000; 

  }

  body, main {
    background-color: var(--color-body); 
  }
  h1 {
    color: var(--color-titulo);
  }
  h2,h3{
    color: var(--color-subtitulo);
  }
  p {
    color: var(--color-contenido);
  }
</style>
