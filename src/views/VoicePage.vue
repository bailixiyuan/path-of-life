<script setup>
import { ref } from 'vue';

const messages = ref([
  {
    id: 1,
    type: 'voice',
    author: '爷爷',
    role: '长辈',
    avatar: '/images/avatar-1.jpg',
    time: '10:45 AM',
    content: '今天的晚饭很好吃，大家记得早点休息。',
    duration: '12"',
    likes: 12,
    replies: 1,
    liked: false,
    color: '#fffdf0',
  },
  {
    id: 2,
    type: 'photo',
    author: '爸爸',
    role: '主理人',
    avatar: '/images/avatar-2.jpg',
    time: '昨天 18:20',
    image: '/images/photo-sunset.jpg',
    content: '下班路上的夕阳太美了，随手一拍分享给大家。',
    likes: 8,
    replies: 3,
    liked: false,
    color: '#f0f9ff',
  },
  {
    id: 3,
    type: 'text',
    author: '小妹',
    role: '成员',
    avatar: '/images/avatar-3.jpg',
    time: '星期二',
    content: '"生活不仅仅是呼吸，更是那些让我们屏住呼吸的时刻。"',
    likes: 24,
    replies: 0,
    liked: true,
    color: '#fff5f7',
  },
  {
    id: 4,
    type: 'reminder',
    author: '提醒箱',
    role: '自动推送',
    time: '',
    title: '本周末家庭聚餐',
    location: '老家院子',
    eventTime: '周六 18:00',
    likes: 0,
    replies: 0,
    liked: false,
    color: '#f7fee7',
  },
  {
    id: 5,
    type: 'text',
    author: '妈妈',
    role: '成员',
    avatar: '/images/avatar-4.jpg',
    time: '刚才',
    content: '周末聚餐我准备做大家最爱吃的红烧肉！',
    likes: 0,
    replies: 0,
    liked: false,
    color: '#fffaf5',
  },
  {
    id: 6,
    type: 'photo',
    author: '小石头',
    role: '成员',
    avatar: '',
    time: '昨天',
    image: '/images/drawing-child.jpg',
    content: '我画的我们家！',
    likes: 0,
    replies: 0,
    liked: false,
    color: '#fdf4ff',
    isChild: true,
  },
]);

const rotations = [-2, 1.5, -1, 3, -1.5, 2];
const selectedColor = ref(0);
const inputText = ref('');
const colors = ['#fffdf0', '#f0f9ff', '#fff5f7', '#f7fee7'];

const toggleLike = (msg) => {
  msg.liked = !msg.liked;
  msg.likes += msg.liked ? 1 : -1;
};
</script>

<template>
  <div class="flex h-[calc(100vh-12rem)] flex-col overflow-hidden">
    <header class="flex w-full items-center justify-between px-8 py-6">
      <div class="flex flex-col">
        <h1 class="font-headline text-primary text-2xl font-bold tracking-tight">时光留声</h1>
        <span class="text-on-surface-variant text-sm font-medium opacity-70"
          >时光忆栈 · 家族留言墙</span
        >
      </div>

      <div
        class="bg-surface/80 ml-8 flex flex-1 items-center gap-4 rounded-2xl border border-white/40 p-3 shadow-[0_-10px_40px_rgba(0,0,0,0.05)] backdrop-blur-xl"
      >
        <div class="border-on-surface-variant/10 flex items-center gap-1 border-r px-2">
          <button
            class="text-on-surface-variant hover:text-primary hover:bg-primary/10 flex h-10 w-10 items-center justify-center rounded-full transition-all"
          >
            <span class="material-symbols-outlined">mic</span>
          </button>
          <button
            class="text-on-surface-variant hover:text-primary hover:bg-primary/10 flex h-10 w-10 items-center justify-center rounded-full transition-all"
          >
            <span class="material-symbols-outlined">image</span>
          </button>
          <button
            class="text-on-surface-variant hover:text-primary hover:bg-primary/10 flex h-10 w-10 items-center justify-center rounded-full transition-all"
          >
            <span class="material-symbols-outlined">sentiment_satisfied</span>
          </button>
        </div>
        <div class="border-on-surface-variant/10 mr-2 flex items-center gap-2 border-r px-2">
          <button
            v-for="(color, idx) in colors"
            :key="idx"
            @click="selectedColor = idx"
            class="border-on-surface-variant/10 h-5 w-5 rounded-full border shadow-sm transition-transform hover:scale-110"
            :style="{ backgroundColor: color }"
            :class="{ 'ring-primary/20 ring-2': selectedColor === idx }"
          ></button>
        </div>
        <div class="relative flex-1">
          <input
            v-model="inputText"
            class="bg-surface-container-low text-on-surface-variant placeholder:text-outline/50 focus:ring-primary/20 w-full rounded-xl border-none px-4 py-3 font-medium focus:ring-2"
            placeholder="写下你想对家人说的话..."
            type="text"
          />
        </div>
        <button
          class="bg-primary hover:bg-on-primary-fixed-variant shadow-primary/20 flex items-center gap-2 rounded-xl px-6 py-3 font-bold text-white shadow-lg transition-all active:scale-95"
        >
          <span class="material-symbols-outlined text-sm">edit</span>
          <span>贴上标签</span>
        </button>
      </div>
    </header>

    <main class="custom-scrollbar relative flex-1 overflow-y-auto px-6 pb-8">
      <div
        class="mx-auto grid max-w-7xl grid-cols-1 gap-8 pt-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
      >
        <div
          v-for="(msg, index) in messages"
          :key="msg.id"
          class="note-texture flex flex-col gap-4 rounded-xl p-6 shadow-[0_10px_20px_rgba(0,0,0,0.05)] transition-transform hover:scale-105 hover:rotate-0"
          :class="msg.type === 'voice' ? 'min-h-[220px]' : ''"
          :style="{
            backgroundColor: msg.color,
            transform: `rotate(${rotations[index % rotations.length]}deg)`,
          }"
        >
          <div class="flex items-center justify-between">
            <div class="flex items-center gap-3">
              <template v-if="msg.type === 'reminder'">
                <div
                  class="bg-tertiary flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold text-white"
                >
                  <span class="material-symbols-outlined text-lg">notifications</span>
                </div>
                <div class="flex flex-col">
                  <span class="font-headline text-secondary text-sm font-bold">{{
                    msg.author
                  }}</span>
                  <span class="text-on-surface-variant/60 text-[10px]">{{ msg.role }}</span>
                </div>
              </template>
              <template v-else-if="msg.isChild">
                <div
                  class="bg-secondary-container text-on-secondary-container flex h-8 w-8 items-center justify-center rounded-full"
                >
                  <span class="material-symbols-outlined text-lg">child_care</span>
                </div>
                <span class="font-headline text-secondary text-sm font-bold">{{ msg.author }}</span>
              </template>
              <template v-else>
                <img
                  class="h-8 w-8 rounded-full object-cover shadow-sm"
                  :src="msg.avatar"
                  :alt="msg.author"
                />
                <div class="flex flex-col">
                  <span class="font-headline text-secondary text-sm font-bold">{{
                    msg.author
                  }}</span>
                  <span class="text-on-surface-variant/60 text-[10px] uppercase">{{
                    msg.role
                  }}</span>
                </div>
              </template>
            </div>
            <span v-if="msg.time" class="text-on-surface-variant/60 text-[10px]">{{
              msg.time
            }}</span>
          </div>

          <div class="flex flex-1 flex-col gap-3">
            <template v-if="msg.type === 'voice'">
              <p class="text-on-surface-variant mb-4 text-base leading-relaxed font-medium">
                {{ msg.content }}
              </p>
              <div
                class="flex cursor-pointer items-center gap-3 rounded-lg bg-white/40 p-3 transition-colors hover:bg-white/60"
              >
                <span
                  class="material-symbols-outlined text-primary"
                  style="font-variation-settings: 'FILL' 1"
                  >play_circle</span
                >
                <div class="flex h-6 flex-1 items-end gap-0.5">
                  <div class="bg-primary/40 h-2 w-1 rounded-full"></div>
                  <div class="bg-primary h-4 w-1 rounded-full"></div>
                  <div class="bg-primary/60 h-5 w-1 rounded-full"></div>
                  <div class="bg-primary/80 h-3 w-1 rounded-full"></div>
                  <div class="bg-primary h-6 w-1 rounded-full"></div>
                  <div class="bg-primary/30 h-2 w-1 rounded-full"></div>
                  <div class="bg-primary/70 h-4 w-1 rounded-full"></div>
                </div>
                <span class="text-primary text-xs font-bold">{{ msg.duration }}</span>
              </div>
            </template>

            <template v-else-if="msg.type === 'photo'">
              <img
                class="h-32 w-full rounded-lg object-cover shadow-inner"
                :src="msg.image"
                :alt="msg.content"
              />
              <p class="text-on-surface-variant text-sm font-medium">{{ msg.content }}</p>
            </template>

            <template v-else-if="msg.type === 'reminder'">
              <div class="mb-2 flex items-start gap-2">
                <span class="material-symbols-outlined text-tertiary mt-1">event</span>
                <p class="text-on-surface-variant text-base font-bold">{{ msg.title }}</p>
              </div>
              <p class="text-on-surface-variant/80 pl-8 text-sm">
                地点：{{ msg.location }}<br />时间：{{ msg.eventTime }}
              </p>
            </template>

            <template v-else>
              <p class="text-on-surface-variant text-lg leading-relaxed font-medium italic">
                {{ msg.content }}
              </p>
            </template>
          </div>

          <div class="mt-2 flex items-center justify-between">
            <template v-if="msg.type === 'reminder'">
              <span class="text-on-surface-variant/60 text-[10px]">全员可见</span>
              <button class="bg-tertiary/20 text-tertiary rounded-full px-3 py-1 text-xs font-bold">
                我会参加
              </button>
            </template>
            <template v-else>
              <div class="flex w-full justify-end gap-4">
                <button
                  @click="toggleLike(msg)"
                  class="flex items-center gap-1 transition-colors"
                  :class="
                    msg.liked ? 'text-primary' : 'text-on-surface-variant/60 hover:text-error'
                  "
                >
                  <span
                    class="material-symbols-outlined text-sm"
                    :class="{ 'filled-favorite': msg.liked }"
                    >favorite</span
                  >
                  <span class="text-xs" :class="msg.liked ? 'font-bold' : ''">{{ msg.likes }}</span>
                </button>
                <button
                  class="text-on-surface-variant/60 hover:text-primary flex items-center gap-1 transition-colors"
                >
                  <span class="material-symbols-outlined text-sm">chat_bubble</span>
                  <span class="text-xs">{{ msg.replies > 0 ? msg.replies : '回复' }}</span>
                </button>
              </div>
            </template>
          </div>
        </div>
      </div>
    </main>

    <div
      class="bg-primary/5 pointer-events-none fixed top-20 right-[-100px] -z-10 h-[300px] w-[300px] rounded-full blur-[100px]"
    ></div>
    <div
      class="bg-secondary/5 pointer-events-none fixed bottom-20 left-[-50px] -z-10 h-[250px] w-[250px] rounded-full blur-[80px]"
    ></div>
  </div>
</template>

<style scoped>
.note-texture {
  background-image: url(/images/note-texture.png);
}

.custom-scrollbar::-webkit-scrollbar {
  width: 4px;
}

.custom-scrollbar::-webkit-scrollbar-track {
  background: transparent;
}

.custom-scrollbar::-webkit-scrollbar-thumb {
  background: rgba(67, 97, 127, 0.1);
  border-radius: 10px;
}

.filled-favorite {
  font-variation-settings: 'FILL' 1;
}
</style>
