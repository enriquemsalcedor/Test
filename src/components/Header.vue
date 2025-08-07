<template>
  <header class="header">
    <nav class="navigation">
      <ul>
        <li><a href="/">Inicio</a></li>
        <li><a href="setting">Configurracion</a></li>
        <li><a href="test">Test</a></li>
      </ul>
    </nav>
  </header>
</template>

<script setup>

</script>

<style>
  .header {
    background-color: '#f0f0f0';
    padding: 1rem;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .navigation ul {
    list-style: none;
    padding: 0;
    margin: 0;
    display: flex;
  }

  .navigation li {
    margin-left: 1rem;
  }

  .navigation a {
    text-decoration: none;
    color: #333;
  }
</style>