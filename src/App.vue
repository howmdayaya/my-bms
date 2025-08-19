<template>
  <div>
    <h1>app</h1>

    <router-view></router-view>
    <hr>
  </div>
</template>

<script setup>
import { useUserStore } from '@/stores'
const userStore = useUserStore()

</script>

<style scoped></style>
