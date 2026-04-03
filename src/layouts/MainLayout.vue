<script setup>
import { ref } from 'vue';
import { useRouter, useRoute } from 'vue-router';

const emit = defineEmits(['logout']);
const router = useRouter();
const route = useRoute();

const userName = ref('张三');
const userAvatar = ref('/images/user-avatar.jpg');

const navItems = [
  { path: '/treasure-box', icon: 'inventory_2', label: '时光宝盒' },
  { path: '/capsule', icon: 'auto_stories', label: '时光胶囊' },
  { path: '/index', icon: 'history_edu', label: '时光索引' },
  { path: '/gallery', icon: 'collections', label: '时光影廊' },
  { path: '/voice', icon: 'settings_voice', label: '时光留声' },
];

const isActive = (path) => route.path === path;

const handleLogout = () => {
  emit('logout');
  router.push('/');
};
</script>

<template>
  <div class="bg-background min-h-screen">
    <!-- Sidebar -->
    <aside
      class="bg-surface-container-low border-outline-variant/10 fixed top-0 left-0 z-50 flex h-screen w-64 flex-col border-r"
    >
      <!-- Logo Section -->
      <div class="flex flex-col items-start gap-2 px-8 py-10">
        <div class="mb-2 flex h-20 w-20 items-center justify-center overflow-hidden rounded-xl">
          <img
            alt="Time Memory Inn Logo"
            class="h-full w-full object-contain"
            src="/images/logo.png"
          />
        </div>
        <h1 class="text-primary text-2xl font-bold">时光忆栈</h1>
        <p class="text-on-surface-variant/60 text-xs font-medium tracking-widest uppercase">
          The Timeless Sanctuary
        </p>
      </div>

      <!-- Navigation -->
      <nav class="mt-4 flex flex-1 flex-col gap-1 px-4">
        <router-link
          v-for="item in navItems"
          :key="item.path"
          :to="item.path"
          :class="[
            'group nav-item flex items-center gap-3 rounded-xl px-6 py-3 transition-all duration-300 ease-out',
            isActive(item.path)
              ? 'bg-primary-container text-on-primary-container'
              : 'text-on-surface-variant hover:bg-surface hover:text-on-surface',
          ]"
        >
          <span
            class="material-symbols-outlined transition-transform duration-300 group-hover:scale-110"
            >{{ item.icon }}</span
          >
          <span class="text-sm font-medium">{{ item.label }}</span>
        </router-link>
      </nav>
    </aside>

    <!-- Right Container -->
    <div class="absolute top-0 right-0 bottom-0 left-64 flex flex-col">
      <!-- Top Header -->
      <header
        class="bg-surface border-outline-variant/10 z-40 flex h-16 shrink-0 items-center justify-between border-b px-8"
      >
        <div class="flex items-center gap-6">
          <div class="flex flex-col">
            <span class="text-primary text-xs font-bold tracking-tighter uppercase"
              >Family Archive</span
            >
            <span class="text-on-surface text-lg font-bold">幸福小家</span>
          </div>
        </div>

        <div class="flex items-center gap-6">
          <!-- User Info -->
          <div class="bg-surface-container-low flex items-center gap-3 rounded-full px-4 py-2">
            <div
              class="bg-primary-container text-on-primary-container flex h-8 w-8 items-center justify-center overflow-hidden rounded-full text-xs font-bold"
            >
              <img alt="User Profile Avatar" class="h-full w-full object-cover" :src="userAvatar" />
            </div>
            <div class="flex flex-col">
              <span class="text-on-surface-variant text-xs font-medium">Welcome back,</span>
              <span class="text-on-surface text-sm font-bold">{{ userName }}</span>
            </div>
          </div>

          <!-- Action Buttons -->
          <div class="flex items-center gap-4">
            <button class="text-on-surface-variant hover:text-primary p-2 transition-colors">
              <span class="material-symbols-outlined">family_home</span>
            </button>
            <button
              class="text-on-surface-variant hover:text-primary relative p-2 transition-colors"
            >
              <span class="material-symbols-outlined">notifications</span>
              <span
                class="bg-error border-surface absolute top-2 right-2 h-2 w-2 rounded-full border-2"
              ></span>
            </button>
            <div class="bg-outline-variant/30 h-6 w-px"></div>
            <button
              @click="handleLogout"
              class="text-primary hover:text-primary-container border-primary/20 rounded-full border px-4 py-2 text-sm font-bold transition-colors"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      <!-- Main Content Area -->
      <main class="bg-surface flex-1 overflow-y-auto p-8">
        <router-view v-slot="{ Component }">
          <transition name="page-fade" mode="out-in">
            <component :is="Component" />
          </transition>
        </router-view>
      </main>

      <!-- Footer -->
      <footer
        class="bg-surface border-outline-variant/10 h-[112px] shrink-0 border-t py-4 text-center"
      >
        <div class="text-primary flex items-center justify-center gap-2 opacity-50">
          <span class="material-symbols-outlined text-lg">hourglass_empty</span>
          <span class="font-headline text-sm font-bold">时光忆栈</span>
        </div>
        <p class="text-on-surface-variant/60 text-xs font-medium tracking-widest uppercase">
          匠心守护每一段家庭记忆 © 2024 Memory Inn
        </p>
      </footer>
    </div>

    <!-- Background Decorative Elements -->
    <div
      class="bg-primary-container/10 fixed top-0 right-0 -z-10 h-[500px] w-[500px] translate-x-1/2 -translate-y-1/2 rounded-full blur-[100px]"
    ></div>
    <div
      class="bg-tertiary-fixed/10 fixed bottom-0 left-64 -z-10 h-[400px] w-[400px] -translate-x-1/4 translate-y-1/4 rounded-full blur-[80px]"
    ></div>
  </div>
</template>

<style scoped>
.page-fade-enter-active,
.page-fade-leave-active {
  transition:
    opacity 0.25s ease,
    transform 0.25s ease;
}

.page-fade-enter-from {
  opacity: 0;
  transform: translateY(10px);
}

.page-fade-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}
</style>
