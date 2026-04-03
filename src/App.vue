<script setup>
import { ref } from 'vue';
import AuthPage from './components/AuthPage.vue';
import MainLayout from './layouts/MainLayout.vue';

const isLoggedIn = ref(false);

const handleLogin = () => {
  isLoggedIn.value = true;
};

const handleLogout = () => {
  isLoggedIn.value = false;
};
</script>

<template>
  <MainLayout v-if="isLoggedIn" @logout="handleLogout" />
  <AuthPage v-else @login-success="handleLogin" />
</template>
