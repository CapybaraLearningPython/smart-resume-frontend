<script setup lang="ts">
  import { RouterView } from 'vue-router';

</script>

<template>
  <RouterView></RouterView>
</template>

<style>

  html,
  body {
    width: 100%;
    height: 100%;
    margin: 0;
    padding: 0;
    overflow: hidden;
    background: #fff;
  }

  /* Vue 挂载点 */
  #app {
    width: 100%;
    height: 100%;
  }

  /* 防止默认盒模型导致溢出 */
  * {
    box-sizing: border-box;
  }

</style>