<script setup></script>

<template>
  <div class="flex h-[calc(100vh-12rem)] items-center justify-center">
    <div class="relative h-full w-full">
      <!-- Decorative Layer -->
      <div
        class="pointer-events-none absolute inset-0 grid grid-cols-6 grid-rows-4 gap-6 opacity-20"
      >
        <div class="bg-surface-container-high col-span-2 row-span-2 rounded-3xl"></div>
        <div class="bg-surface-container-high col-span-3 row-span-1 rounded-3xl"></div>
        <div class="bg-surface-container-high col-span-1 row-span-3 rounded-3xl"></div>
        <div class="bg-surface-container-high col-span-1 row-span-1 rounded-3xl"></div>
        <div class="bg-surface-container-high col-span-2 row-span-2 rounded-3xl"></div>
        <div class="bg-surface-container-high col-span-2 row-span-1 rounded-3xl"></div>
      </div>
      <!-- Central Content Card -->
      <div
        class="bg-surface-container-low border-outline-variant/10 relative rounded-3xl border p-8"
      >
        <div class="flex h-full flex-col items-center justify-center">
          <span class="material-symbols-outlined text-primary-container mb-4 text-6xl"
            >inventory_2</span
          >
          <h2 class="font-headline text-on-surface mb-2 text-2xl font-bold">时光宝盒</h2>
          <p class="text-on-surface-variant">这里是时光宝盒页面</p>
        </div>
      </div>
    </div>
  </div>
</template>
