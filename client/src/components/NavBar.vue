<template>
  <nav class="navbar navbar-expand-lg navbar-light bg-light px-3">
    <router-link to="/" class="navbar-brand">
        <img :src="logo" alt="KrauseNet Logo" style="height: 40px;" />
    </router-link>
    <div class="collapse navbar-collapse">
      <ul class="navbar-nav ms-auto">
        <li class="nav-item">
          <router-link to="/" class="nav-link">Home</router-link>
        </li>
        <li class="nav-item">
          <router-link to="/login" class="nav-link">Login</router-link>
        </li>
        <li class="nav-item">
          <router-link to="/faq" class="nav-link">FAQ</router-link>
        </li>
        <li class="nav-item">
          <router-link to="/dashboard" class="nav-link">Dashboard</router-link>
        </li>
      </ul>
    </div>
  </nav>
</template>

<script setup>
import logo from '../assets/logo.png'
</script>

<style scoped>
</style>