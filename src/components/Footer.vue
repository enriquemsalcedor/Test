<template>
     <footer>
       <p>&copy; {{ new Date().getFullYear() }} TEST. Todos los derechos reservados.</p>
     </footer>
</template>

<script>
    export default {
        name: 'Footer'
    }
</script>

<style scoped>
   footer {
       position: absolute;
       bottom: 0;
       width: 100%;
       background-color: #f0f0f0;
       color: #333;
       text-align: center;
       padding: 10px;
   }
</style>