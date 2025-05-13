<template>
    <nav class="navbar navbar-expand-md navbar-light bg-light fixed-top p-0">
        <div class="container-fluid justify-content-center">
            <router-link to="/" class="navbar-brand p-0">
                <img src="@/assets/krausenet-logo-color-rn-transparent.png" alt="KrauseNet Logo" width="160" height="60" />
            </router-link>
            <button 
                class="navbar-toggler"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#navbarNav"
                aria-controls="navbarNav"
                aria-expanded="false"
                aria-label="Toggle navigation"
            >
                <span class="navbar-toggler-icon"></span>
            </button>
            <div class="collapse navbar-collapse" id="navbarNav">
                <ul class="navbar-nav ms-auto">
                    <li class="nav-item">
                        <router-link to="/" class="nav-link fs-5">Inicio</router-link>
                    </li>
                    <li class="nav-item">
                        <router-link to="/login" class="nav-link fs-5">Login</router-link>
                    </li>
                </ul>
            </div>
        </div>
    </nav>
  </template>
  
  <script>
  export default {
    name: 'App',
  };
  </script>
  