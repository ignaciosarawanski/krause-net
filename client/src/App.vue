<template>
  <div>
    <Navbar />
    <main class="container justify-content-center align-items-center d-flex" style="height: 100vh;">
      <router-view />
    </main>  
  </div>
</template>

<script>
import Navbar from './components/NavBar.vue'

export default {
  components: {
    Navbar
  }
}
</script>