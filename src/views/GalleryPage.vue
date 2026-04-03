<script setup>
import { ref, computed } from 'vue';

const currentPage = ref('gallery');

const selectedStart = ref(10);
const selectedEnd = ref(40);

const years = ['2022', '2023 1月', '2023 3月', '2023 6月', '2023 9月', '2024'];

const timelineStart = ref(0);
const timelineEnd = ref(100);

const isDraggingStart = ref(false);
const isDraggingEnd = ref(false);

const startPosition = computed(() => {
  return `${timelineStart.value}%`;
});

const endPosition = computed(() => {
  return `${timelineEnd.value}%`;
});

const trackStyle = computed(() => {
  return {
    left: startPosition.value,
    right: `${100 - timelineEnd.value}%`,
  };
});

function onTimelineMouseDown(type, event) {
  event.preventDefault();
  if (type === 'start') {
    isDraggingStart.value = true;
  } else {
    isDraggingEnd.value = true;
  }
  document.addEventListener('mousemove', onMouseMove);
  document.addEventListener('mouseup', onMouseUp);
  document.addEventListener('touchmove', onTouchMove, { passive: false });
  document.addEventListener('touchend', onTouchEnd);
}

function getClientX(event) {
  return event.touches ? event.touches[0].clientX : event.clientX;
}

function onMouseMove(event) {
  updatePosition(getClientX(event));
}

function onMouseUp() {
  cleanupDrag();
}

function onTouchMove(event) {
  event.preventDefault();
  updatePosition(getClientX(event));
}

function onTouchEnd() {
  cleanupDrag();
}

function cleanupDrag() {
  isDraggingStart.value = false;
  isDraggingEnd.value = false;
  document.removeEventListener('mousemove', onMouseMove);
  document.removeEventListener('mouseup', onMouseUp);
  document.removeEventListener('touchmove', onTouchMove);
  document.removeEventListener('touchend', onTouchEnd);
}

function updatePosition(clientX) {
  const container = document.querySelector('.timeline-container');
  if (!container) return;

  const rect = container.getBoundingClientRect();
  const x = Math.max(0, Math.min(100, ((clientX - rect.left) / rect.width) * 100));

  if (isDraggingStart.value) {
    timelineStart.value = Math.min(x, timelineEnd.value - 5);
  } else if (isDraggingEnd.value) {
    timelineEnd.value = Math.max(x, timelineStart.value + 5);
  }
}

const isPlaying = ref(false);
const currentTime = ref('01:42');
const totalTime = ref('04:15');
const volume = ref(70);

function togglePlay() {
  isPlaying.value = !isPlaying.value;
}

const mediaItems = ref([
  {
    id: 1,
    src: '/images/gallery-1.jpg',
    alt: 'family dinner',
  },
  {
    id: 2,
    src: '/images/gallery-2.jpg',
    alt: 'family veranda',
    selected: true,
  },
  {
    id: 3,
    src: '/images/gallery-3.jpg',
    alt: 'morning coffee',
  },
]);
</script>

<template>
  <div class="bg-background flex h-screen flex-col overflow-hidden">
    <!-- Top Navigation -->
    <header class="z-50 flex w-full shrink-0 items-center justify-between px-10 py-6">
      <div class="flex items-center gap-4">
        <img
          class="h-8 opacity-80 mix-blend-multiply"
          data-alt="TIME MEMORY INN brand logo"
          src="/images/logo.png"
        />
        <span class="text-primary font-headline text-xl font-bold">时光影廊</span>
      </div>
      <div class="flex items-center gap-6">
        <button
          class="memory-gradient font-headline shadow-primary/20 flex items-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold text-white shadow-lg transition-all hover:opacity-90 active:scale-95"
        >
          <span
            class="material-symbols-outlined text-[20px]"
            style="font-variation-settings: 'FILL' 1"
            >auto_videocam</span
          >
          生成 AI 时光影片
        </button>
        <button
          class="border-outline-variant text-on-surface-variant font-headline hover:bg-surface-container-low flex items-center gap-2 rounded-full border px-5 py-2.5 text-sm font-semibold transition-all active:scale-95"
        >
          <span class="material-symbols-outlined text-[20px]">close</span>
          退出
        </button>
      </div>
    </header>

    <!-- Main Content -->
    <main class="flex flex-1 flex-col gap-6 overflow-hidden px-10 pb-6">
      <!-- Time Filter Area -->
      <section class="bg-surface-container-low relative w-full shrink-0 rounded-3xl p-6">
        <div class="mb-4 flex items-center justify-between px-2">
          <span class="text-on-surface flex items-center gap-2 font-semibold">
            <span class="material-symbols-outlined text-primary">calendar_month</span>
            时间筛选导入
          </span>
          <span
            class="text-primary bg-surface-container-lowest rounded-full px-4 py-1 text-sm font-bold"
            >2023年1月 - 2023年3月</span
          >
        </div>

        <!-- Interactive Timeline -->
        <div class="timeline-container relative px-4 py-6 select-none">
          <!-- Track Background -->
          <div
            class="bg-surface-variant relative h-2 w-full cursor-pointer overflow-hidden rounded-full"
          >
            <!-- Selected Range -->
            <div class="timeline-track absolute h-full rounded-full" :style="trackStyle"></div>
          </div>

          <!-- Start Handle -->
          <div
            class="border-primary absolute top-1/2 z-10 h-5 w-5 -translate-y-1/2 cursor-ew-resize rounded-full border-4 bg-white shadow-lg transition-transform hover:scale-125"
            :style="{ left: `calc(${startPosition} - 10px)` }"
            @mousedown="(e) => onTimelineMouseDown('start', e)"
          ></div>

          <!-- End Handle -->
          <div
            class="border-primary absolute top-1/2 z-10 h-5 w-5 -translate-y-1/2 cursor-ew-resize rounded-full border-4 bg-white shadow-lg transition-transform hover:scale-125"
            :style="{ left: `calc(${endPosition} - 10px)` }"
            @mousedown="(e) => onTimelineMouseDown('end', e)"
          ></div>

          <!-- Year Labels -->
          <div
            class="text-on-surface-variant mt-4 flex justify-between px-1 text-[10px] font-medium tracking-widest uppercase"
          >
            <span v-for="year in years" :key="year">{{ year }}</span>
          </div>
        </div>
      </section>

      <!-- Main Content Grid -->
      <div class="flex min-h-0 flex-1 gap-8">
        <!-- Sidebar: Media Previews (Left) -->
        <aside class="bg-surface-container-low flex w-80 shrink-0 flex-col rounded-3xl p-6">
          <div class="mb-6 flex items-center justify-between">
            <h3 class="text-on-surface font-bold">素材预览 (24)</h3>
            <button class="text-primary text-xs font-bold hover:underline">一键导入</button>
          </div>

          <div class="hide-scrollbar flex-1 space-y-4 overflow-y-auto pr-2">
            <div
              v-for="item in mediaItems"
              :key="item.id"
              class="group relative aspect-square cursor-pointer overflow-hidden rounded-2xl"
              :class="{
                'ring-primary ring-offset-surface-container-low ring-2 ring-offset-2':
                  item.selected,
                'opacity-60': !item.selected,
              }"
            >
              <img
                class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                :class="{ 'group-hover:scale-100': !item.selected }"
                :data-alt="item.alt"
                :src="item.src"
              />
              <div
                v-if="item.selected"
                class="absolute inset-0 flex items-center justify-center bg-black/20"
              >
                <span
                  class="material-symbols-outlined text-3xl text-white"
                  style="font-variation-settings: 'FILL' 1"
                  >play_circle</span
                >
              </div>
              <div
                v-else
                class="absolute inset-0 bg-black/10 transition-colors group-hover:bg-transparent"
              ></div>
            </div>
          </div>
        </aside>

        <!-- Focused Video Player (Right) -->
        <div class="flex min-w-0 flex-1 flex-col gap-6">
          <!-- Video Display -->
          <div
            class="relative flex flex-1 items-center justify-center overflow-hidden rounded-3xl bg-black shadow-2xl"
          >
            <img
              class="h-full w-full object-cover opacity-90"
              data-alt="Main video view"
              src="/images/gallery-2.jpg"
            />

            <!-- Simple Information Overlay (Top Left) -->
            <div class="absolute top-8 left-8 text-white">
              <h2 class="font-headline text-2xl font-bold drop-shadow-md">秋日的午后回忆</h2>
              <p class="mt-1 text-sm opacity-80">2023年10月15日 · 家族庭院</p>
            </div>
          </div>

          <!-- Standard Video Controls (Bottom) -->
          <div
            class="bg-surface-container-low flex shrink-0 items-center gap-6 rounded-3xl p-5 shadow-sm"
          >
            <!-- Play Controls -->
            <div class="flex items-center gap-3">
              <button
                class="text-on-surface hover:bg-surface-container-high flex h-10 w-10 items-center justify-center rounded-full transition-colors"
              >
                <span class="material-symbols-outlined">skip_previous</span>
              </button>
              <button
                class="bg-primary flex h-12 w-12 items-center justify-center rounded-full text-white shadow-lg transition-all hover:scale-105 active:scale-95"
                @click="togglePlay"
              >
                <span
                  v-if="isPlaying"
                  class="material-symbols-outlined text-[32px]"
                  style="font-variation-settings: 'FILL' 1"
                  >pause</span
                >
                <span
                  v-else
                  class="material-symbols-outlined text-[32px]"
                  style="font-variation-settings: 'FILL' 1"
                  >play_arrow</span
                >
              </button>
              <button
                class="text-on-surface hover:bg-surface-container-high flex h-10 w-10 items-center justify-center rounded-full transition-colors"
              >
                <span class="material-symbols-outlined">skip_next</span>
              </button>
            </div>

            <!-- Progress Slider -->
            <div class="flex min-w-0 flex-1 items-center gap-4">
              <span class="text-on-surface-variant shrink-0 font-mono text-[11px] font-bold">{{
                currentTime
              }}</span>
              <div
                class="bg-surface-variant group relative h-1.5 flex-1 cursor-pointer rounded-full"
              >
                <div class="bg-primary absolute top-0 left-0 h-full w-[35%] rounded-full"></div>
                <div
                  class="border-primary absolute top-1/2 left-[35%] h-3.5 w-3.5 -translate-y-1/2 scale-0 rounded-full border-2 bg-white shadow-md transition-transform group-hover:scale-100"
                ></div>
              </div>
              <span class="text-on-surface-variant shrink-0 font-mono text-[11px] font-bold">{{
                totalTime
              }}</span>
            </div>

            <!-- Volume & Fullscreen -->
            <div class="border-outline-variant flex shrink-0 items-center gap-4 border-l pl-6">
              <div class="flex items-center gap-3">
                <span class="material-symbols-outlined text-on-surface-variant">volume_up</span>
                <div class="bg-surface-variant relative h-1 w-20 rounded-full">
                  <div
                    class="absolute top-0 left-0 h-full rounded-full"
                    :style="{ width: volume + '%', background: '#43474d' }"
                  ></div>
                </div>
              </div>
              <button
                class="text-on-surface hover:bg-surface-container-high flex h-10 w-10 items-center justify-center rounded-full transition-colors"
              >
                <span class="material-symbols-outlined">fullscreen</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </main>
  </div>
</template>

<style scoped>
.memory-gradient {
  background: linear-gradient(135deg, #43617f 0%, #8eaccd 100%);
}

.timeline-track {
  background: linear-gradient(90deg, #cfe5ff 0%, #43617f 100%);
}

.hide-scrollbar::-webkit-scrollbar {
  display: none;
}

.hide-scrollbar {
  -ms-overflow-style: none;
  scrollbar-width: none;
}
</style>
