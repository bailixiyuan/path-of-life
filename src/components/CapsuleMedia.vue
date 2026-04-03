<script setup>
import { ref, watch } from 'vue';

const props = defineProps({
  capsule: { type: Object, required: true },
});

const emit = defineEmits(['update:currentIndex', 'update:isPlaying']);

const currentIndex = ref(props.capsule.currentIndex || 0);
const isPlaying = ref(props.capsule.isPlaying || false);
const currentTime = ref(props.capsule.currentTime || 0);
const duration = ref(props.capsule.duration || 0);

watch(
  () => props.capsule.currentIndex,
  (val) => {
    currentIndex.value = val;
  }
);
watch(
  () => props.capsule.isPlaying,
  (val) => {
    isPlaying.value = val;
  }
);

const togglePlay = () => {
  const file = props.capsule.content.files[currentIndex.value];
  if (!file) return;

  if (file.type.startsWith('audio')) {
    if (!props.capsule.audioRef) return;
    if (!isPlaying.value) {
      props.capsule.audioRef.src = file.url;
      props.capsule.audioRef.play();
      isPlaying.value = true;
    } else {
      props.capsule.audioRef.pause();
      isPlaying.value = false;
    }
  } else if (file.type.startsWith('video')) {
    if (!props.capsule.videoRef) return;
    if (props.capsule.videoRef.paused) {
      props.capsule.videoRef.play();
      isPlaying.value = true;
    } else {
      props.capsule.videoRef.pause();
      isPlaying.value = false;
    }
  }
  emit('update:isPlaying', isPlaying.value);
};

const prevFile = () => {
  const total = props.capsule.content.files.length;
  currentIndex.value = (currentIndex.value - 1 + total) % total;
  isPlaying.value = false;
  emit('update:currentIndex', currentIndex.value);
  emit('update:isPlaying', false);
  setTimeout(() => togglePlay(), 100);
};

const nextFile = () => {
  const total = props.capsule.content.files.length;
  currentIndex.value = (currentIndex.value + 1) % total;
  isPlaying.value = false;
  emit('update:currentIndex', currentIndex.value);
  emit('update:isPlaying', false);
  setTimeout(() => togglePlay(), 100);
};

const formatTime = (seconds) => {
  if (!seconds || isNaN(seconds)) return '00:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
};

const currentFile = () => props.capsule.content.files[currentIndex.value];
</script>

<template>
  <div class="relative overflow-hidden rounded-2xl">
    <!-- 图片 -->
    <div v-if="currentFile()?.type?.startsWith('image')" class="relative aspect-video">
      <img :src="currentFile()?.url" class="h-full w-full object-cover" />
      <button
        v-if="props.capsule.content.files.length > 1"
        class="absolute top-1/2 left-2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-black/30 text-white backdrop-blur-sm hover:bg-black/50"
        @click.stop="prevFile"
      >
        <span class="material-symbols-outlined">chevron_left</span>
      </button>
      <button
        v-if="props.capsule.content.files.length > 1"
        class="absolute top-1/2 right-2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-black/30 text-white backdrop-blur-sm hover:bg-black/50"
        @click.stop="nextFile"
      >
        <span class="material-symbols-outlined">chevron_right</span>
      </button>
      <div
        v-if="props.capsule.content.files.length > 1"
        class="absolute bottom-2 left-1/2 flex -translate-x-1/2 gap-1"
      >
        <span
          v-for="(_, idx) in props.capsule.content.files"
          :key="idx"
          class="h-1.5 w-1.5 rounded-full"
          :class="idx === currentIndex ? 'bg-white' : 'bg-white/50'"
        ></span>
      </div>
    </div>

    <!-- 视频 -->
    <div
      v-else-if="currentFile()?.type?.startsWith('video')"
      class="relative aspect-video bg-black"
    >
      <video
        :ref="
          (el) => {
            if (el) props.capsule.videoRef = el;
          }
        "
        :src="currentFile()?.url"
        class="h-full w-full"
        playsinline
        preload="metadata"
        @timeupdate="currentTime = props.capsule.videoRef?.currentTime || 0"
        @loadedmetadata="duration = props.capsule.videoRef?.duration || 0"
        @ended="isPlaying = false"
      ></video>
      <div
        class="absolute right-0 bottom-0 left-0 bg-gradient-to-t from-black/80 to-transparent p-3"
      >
        <div class="flex items-center gap-2">
          <button class="text-white" @click.stop="togglePlay">
            <span class="material-symbols-outlined">{{ isPlaying ? 'pause' : 'play_arrow' }}</span>
          </button>
          <div class="flex-1">
            <input
              type="range"
              :value="currentTime"
              :max="duration || 100"
              class="h-1 w-full cursor-pointer appearance-none rounded-full bg-white/30 [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white"
              @input="
                (e) => {
                  if (props.capsule.videoRef) props.capsule.videoRef.currentTime = e.target.value;
                }
              "
            />
          </div>
          <span class="text-xs text-white"
            >{{ formatTime(currentTime) }}/{{ formatTime(duration) }}</span
          >
        </div>
      </div>
      <div
        v-if="!isPlaying"
        class="absolute inset-0 flex cursor-pointer items-center justify-center bg-black/30"
        @click="togglePlay"
      >
        <div class="flex h-14 w-14 items-center justify-center rounded-full bg-white/90 text-black">
          <span class="material-symbols-outlined text-4xl">play_arrow</span>
        </div>
      </div>
      <button
        v-if="props.capsule.content.files.length > 1"
        class="absolute top-1/2 left-2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-black/30 text-white backdrop-blur-sm hover:bg-black/50"
        @click.stop="prevFile"
      >
        <span class="material-symbols-outlined">chevron_left</span>
      </button>
      <button
        v-if="props.capsule.content.files.length > 1"
        class="absolute top-1/2 right-2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-black/30 text-white backdrop-blur-sm hover:bg-black/50"
        @click.stop="nextFile"
      >
        <span class="material-symbols-outlined">chevron_right</span>
      </button>
      <div
        v-if="props.capsule.content.files.length > 1"
        class="absolute bottom-2 left-1/2 flex -translate-x-1/2 gap-1"
      >
        <span
          v-for="(_, idx) in props.capsule.content.files"
          :key="idx"
          class="h-1.5 w-1.5 rounded-full"
          :class="idx === currentIndex ? 'bg-white' : 'bg-white/50'"
        ></span>
      </div>
    </div>

    <!-- 音频 -->
    <div
      v-else-if="currentFile()?.type?.startsWith('audio')"
      class="bg-surface-container-lowest p-4"
    >
      <audio
        :ref="
          (el) => {
            if (el) props.capsule.audioRef = el;
          }
        "
        @timeupdate="currentTime = props.capsule.audioRef?.currentTime || 0"
        @loadedmetadata="duration = props.capsule.audioRef?.duration || 0"
        @ended="isPlaying = false"
      ></audio>
      <div class="flex items-center gap-3">
        <button
          class="bg-primary text-on-primary flex h-10 w-10 items-center justify-center rounded-full"
          @click="togglePlay"
        >
          <span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 1">{{
            isPlaying ? 'pause' : 'play_arrow'
          }}</span>
        </button>
        <div class="flex-1">
          <div class="text-on-surface-variant flex justify-between text-[10px]">
            <span class="max-w-[120px] truncate">{{ currentFile()?.name }}</span>
            <span>{{ props.capsule.content.files.length }}个音频</span>
          </div>
          <input
            type="range"
            :value="currentTime"
            :max="duration || 100"
            class="bg-surface-container-highest [&::-webkit-slider-thumb]:bg-primary] mt-1 h-1.5 w-full cursor-pointer appearance-none rounded-full [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full"
            @input="
              (e) => {
                if (props.capsule.audioRef) props.capsule.audioRef.currentTime = e.target.value;
              }
            "
          />
          <div class="text-on-surface-variant mt-1 flex justify-between text-[10px]">
            <span>{{ formatTime(currentTime) }}</span>
            <span>{{ formatTime(duration) }}</span>
          </div>
        </div>
        <button
          v-if="props.capsule.content.files.length > 1"
          class="text-on-surface-variant hover:text-on-surface flex h-8 w-8 items-center justify-center"
          @click="nextFile"
        >
          <span class="material-symbols-outlined">skip_next</span>
        </button>
      </div>
      <div v-if="props.capsule.content.files.length > 1" class="mt-3 flex justify-center gap-1">
        <span
          v-for="(_, idx) in props.capsule.content.files"
          :key="idx"
          class="h-1.5 w-1.5 rounded-full"
          :class="idx === currentIndex ? 'bg-primary' : 'bg-outline-variant'"
        ></span>
      </div>
    </div>
  </div>
</template>
