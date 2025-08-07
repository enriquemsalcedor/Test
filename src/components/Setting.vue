<template :style="estilosGlobales">
    <div>
        <h1>Configuracion</h1>
        <div class="element">
            <div>
                <div>
                    <input type="color" id="body" v-model="body"/>
                    <label for="head">Body: </label>
                </div>
                <div>
                    <input type="color" id="titulo"  v-model="titulo" />
                    <label for="head">Tilulo: </label>
                </div>
                <div>
                    <input type="color" id="subtitulo"  v-model="subtitulo"/>
                    <label for="head">Subtitulo: </label>
                </div>
                <div>
                    <input type="color" id="contenido"  v-model="contenido"/>
                    <label for="head">Contenido: </label>
                </div>

            </div>
        </div>
    </div>
    <button @click="showChanges">ACEPTAR</button>

</template>

<script setup>
import { computed, ref } from 'vue'

  // valores de los inputs colors
  var body = ref('')
  var titulo = ref('')
  var subtitulo = ref('')
  var contenido = ref('')

  body.value = localStorage.body ? localStorage.body : ''
  titulo.value = localStorage.titulo ? localStorage.titulo : ''
  subtitulo.value = localStorage.subtitulo ? localStorage.subtitulo : ''
  contenido.value = localStorage.contenido ? localStorage.contenido : ''

  // ver los cambios
  const showChanges = () => {

      console.log('--showChanges--')
      // se almacena los valores en el LocalStorage para que persistan
      localStorage.body   = body.value
      localStorage.titulo = titulo.value
      localStorage.subtitulo = subtitulo.value
      localStorage.contenido = contenido.value

  }

  const estilosGlobales = computed(() => {
      return {
          '--color-body': body.value,
          '--color-titulo': titulo.value,
          '--color-subtitulo': subtitulo.value,
          '--color-contenido': contenido.value,
      };
  });

</script>

<style>

.element{
  display: flex;
  div{
      margin: 5px;
  }
}
p,label {
  font:
    1rem "Fira Sans",
    sans-serif;
}

input {
  margin: 0.4rem;
}

</style>