<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue';
import CapsuleMedia from '@/components/CapsuleMedia.vue';

const capsules = ref([
  {
    id: 1,
    title: '致三十岁的自己',
    deliveryDate: new Date().toISOString().split('T')[0],
    openDate: new Date(Date.now() + 60 * 1000).toISOString(),
    status: 'locked',
    unlockType: 'time',
    type: 'image',
    currentIndex: 0,
    isPlaying: false,
    currentTime: 0,
    duration: 0,
    content: {
      files: [
        {
          name: 'IMG_001.jpg',
          size: 2048000,
          type: 'image/jpeg',
          url: 'https://picsum.photos/seed/capsule1a/400/300',
        },
        {
          name: 'IMG_002.jpg',
          size: 1536000,
          type: 'image/jpeg',
          url: 'https://picsum.photos/seed/capsule1b/400/300',
        },
        {
          name: 'IMG_003.jpg',
          size: 1856000,
          type: 'image/jpeg',
          url: 'https://picsum.photos/seed/capsule1c/400/300',
        },
      ],
    },
    currentIndex: 0,
    isPlaying: false,
    currentTime: 0,
    duration: 0,
  },
  {
    id: 2,
    title: '新婚的回忆',
    deliveryDate: new Date().toISOString().split('T')[0],
    openDate: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
    status: 'opened',
    unlockType: 'time',
    type: 'image',
    currentIndex: 0,
    isPlaying: false,
    currentTime: 0,
    duration: 0,
    content: {
      files: [
        {
          name: 'wedding_1.jpg',
          size: 3200000,
          type: 'image/jpeg',
          url: 'https://picsum.photos/seed/wedding1/400/300',
        },
        {
          name: 'wedding_2.jpg',
          size: 2800000,
          type: 'image/jpeg',
          url: 'https://picsum.photos/seed/wedding2/400/300',
        },
        {
          name: 'wedding_video.mp4',
          size: 15000000,
          type: 'video/mp4',
          url: 'https://www.w3schools.com/html/mov_bbb.mp4',
        },
      ],
    },
    currentIndex: 0,
    isPlaying: false,
    currentTime: 0,
    duration: 0,
  },
  {
    id: 3,
    title: '给 2030 年的来信',
    deliveryDate: new Date().toISOString().split('T')[0],
    openDate: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString(),
    status: 'locked',
    unlockType: 'password',
    type: 'video',
    currentIndex: 0,
    isPlaying: false,
    currentTime: 0,
    duration: 0,
    content: {
      files: [
        {
          name: 'message.mp4',
          size: 8000000,
          type: 'video/mp4',
          url: 'https://www.w3schools.com/html/mov_bbb.mp4',
        },
      ],
    },
  },
  {
    id: 4,
    title: '孩子的第一声啼哭',
    deliveryDate: '2023-01-05',
    openDate: '2024-01-05',
    status: 'opened',
    unlockType: 'time',
    type: 'audio',
    content: {
      files: [
        { name: 'baby_cry.m4a', size: 1200000, type: 'audio/m4a' },
        { name: 'first_laugh.m4a', size: 800000, type: 'audio/m4a' },
      ],
    },
    currentIndex: 0,
    isPlaying: false,
    currentTime: 0,
    duration: 0,
  },
]);

const now = ref(new Date());
let timer = null;

onMounted(() => {
  timer = setInterval(() => {
    now.value = new Date();
    capsules.value.forEach((capsule) => {
      if (capsule.status === 'locked' && capsule.unlockType === 'time') {
        const openDateTime = new Date(capsule.openDate).getTime();
        if (openDateTime <= now.value.getTime()) {
          capsule.status = 'opened';
        }
      }
    });
  }, 1000);
});

onUnmounted(() => {
  if (timer) clearInterval(timer);
});

const getDefaultUnlockDate = () => {
  const date = new Date();
  date.setHours(date.getHours() + 1);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');
  return `${year}-${month}-${day}T${hours}:${minutes}`;
};

const showCreateModal = ref(false);
const newCapsule = ref({
  title: '',
  unlockType: 'time',
  unlockDate: getDefaultUnlockDate(),
  unlockPassword: '',
  files: [],
});

const fileInputRef = ref(null);
const showPasswordModal = ref(false);
const passwordInput = ref('');
const unlockingCapsule = ref(null);
const currentFileIndex = ref(0);

const openPasswordModal = (capsule) => {
  unlockingCapsule.value = capsule;
  showPasswordModal.value = true;
  passwordInput.value = '';
};

const closePasswordModal = () => {
  showPasswordModal.value = false;
  passwordInput.value = '';
  unlockingCapsule.value = null;
};

const unlockWithPassword = () => {
  if (!unlockingCapsule.value) return;

  const capsule = capsules.value.find((c) => c.id === unlockingCapsule.value.id);
  if (capsule && capsule.unlockType === 'password') {
    capsule.status = 'opened';
    currentFileIndex.value = 0;
    closePasswordModal();
  }
};

const prevFile = () => {
  if (currentFileIndex.value > 0) {
    currentFileIndex.value--;
    stopMedia();
  }
};

const nextFile = () => {
  if (unlockingCapsule.value?.content?.files) {
    const total = unlockingCapsule.value.content.files.length;
    if (currentFileIndex.value < total - 1) {
      currentFileIndex.value++;
      stopMedia();
    }
  }
};

const isPlaying = ref(false);
const videoRef = ref(null);
const audioRef = ref(null);

const togglePlay = () => {
  const file = unlockingCapsule.value?.content?.files[currentFileIndex.value];
  if (!file) return;

  if (file.type.startsWith('video')) {
    if (videoRef.value) {
      if (videoRef.value.paused) {
        videoRef.value.play();
        isPlaying.value = true;
      } else {
        videoRef.value.pause();
        isPlaying.value = false;
      }
    }
  } else if (file.type.startsWith('audio')) {
    if (audioRef.value) {
      if (audioRef.value.paused) {
        audioRef.value.play();
        isPlaying.value = true;
      } else {
        audioRef.value.pause();
        isPlaying.value = false;
      }
    }
  }
};

const stopMedia = () => {
  isPlaying.value = false;
  if (videoRef.value) {
    videoRef.value.pause();
    videoRef.value.currentTime = 0;
  }
  if (audioRef.value) {
    audioRef.value.pause();
    audioRef.value.currentTime = 0;
  }
};

const getCurrentFile = () => {
  return unlockingCapsule.value?.content?.files[currentFileIndex.value];
};

const toggleCardPlay = (capsule) => {
  const currentFile = capsule.content.files[capsule.currentIndex || 0];
  if (!currentFile) return;

  if (currentFile.type.startsWith('audio')) {
    if (!capsule.audioRef) return;
    if (!capsule.isPlaying) {
      capsule.audioRef.src = currentFile.url;
      capsule.audioRef.play();
      capsule.isPlaying = true;
    } else {
      capsule.audioRef.pause();
      capsule.isPlaying = false;
    }
  } else if (currentFile.type.startsWith('video')) {
    if (!capsule.videoRef) return;
    if (capsule.videoRef.paused) {
      capsule.videoRef.play();
      capsule.isPlaying = true;
    } else {
      capsule.videoRef.pause();
      capsule.isPlaying = false;
    }
  }
};

const openFilePicker = () => {
  fileInputRef.value?.click();
};

const handleFileChange = (event) => {
  const files = Array.from(event.target.files);
  if (files.length > 0) {
    newCapsule.value.files = [...newCapsule.value.files, ...files];
  }
};

const removeFile = (index) => {
  newCapsule.value.files.splice(index, 1);
};

const formatFileSize = (bytes) => {
  if (bytes < 1024) return bytes + ' B';
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
  return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
};

const formatTime = (seconds) => {
  if (!seconds || isNaN(seconds)) return '00:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
};

const getContentType = (files) => {
  if (!files.length) return 'countdown';
  const firstType = files[0].type;
  if (firstType.startsWith('image')) return 'image';
  if (firstType.startsWith('video')) return 'video';
  if (firstType.startsWith('audio')) return 'audio';
  return 'countdown';
};

const openCreateModal = () => {
  showCreateModal.value = true;
};

const closeCreateModal = () => {
  showCreateModal.value = false;
  newCapsule.value = {
    title: '',
    unlockType: 'time',
    unlockDate: '',
    unlockPassword: '',
    files: [],
  };
};

const submitCapsule = () => {
  if (!newCapsule.value.title) {
    return;
  }

  const deliveryDate = new Date().toISOString().split('T')[0];
  const openDate =
    newCapsule.value.unlockType === 'time'
      ? newCapsule.value.unlockDate
      : new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString();

  const type = getContentType(newCapsule.value.files);

  const newCapsuleData = {
    id: Date.now(),
    title: newCapsule.value.title,
    deliveryDate,
    openDate,
    status: 'locked',
    unlockType: newCapsule.value.unlockType,
    type,
    currentIndex: 0,
    isPlaying: false,
    content: {
      files: newCapsule.value.files.map((f) => ({
        name: f.name,
        size: f.size,
        type: f.type,
        url:
          f.type.startsWith('image') || f.type.startsWith('video') || f.type.startsWith('audio')
            ? URL.createObjectURL(f)
            : null,
      })),
    },
  };

  capsules.value.unshift(newCapsuleData);
  closeCreateModal();
};

const getCountdown = (openDate) => {
  const target = new Date(openDate);
  const diff = target - now.value;

  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((diff % (1000 * 60)) / 1000);

  return { days, hours, minutes, seconds };
};

const formatDate = (dateStr) => {
  const date = new Date(dateStr);
  return `${date.getFullYear()}年${String(date.getMonth() + 1).padStart(2, '0')}月${String(date.getDate()).padStart(2, '0')}日`;
};
</script>

<template>
  <div class="space-y-12 pb-20">
    <!-- Header Section -->
    <header class="flex flex-col justify-between gap-8 pt-16 md:flex-row md:items-end">
      <div class="space-y-4">
        <h1 class="font-headline text-on-surface text-5xl font-extrabold tracking-tight">
          时光胶囊
        </h1>
        <p class="text-on-surface-variant max-w-md text-lg leading-relaxed">
          在时间的河流中，为未来的自己或挚爱留下一份珍贵的记忆碎片。
        </p>
      </div>
      <button
        class="from-primary to-primary-container text-on-primary group flex items-center gap-2 rounded-xl bg-gradient-to-r px-8 py-4 text-lg font-bold shadow-lg transition-all hover:opacity-90 active:scale-[0.98]"
        @click="openCreateModal"
      >
        <span class="material-symbols-outlined transition-transform group-hover:rotate-90"
          >add_circle</span
        >
        新建时光胶囊
      </button>
    </header>

    <!-- Main Content Grid -->
    <main>
      <div class="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
        <div
          v-for="capsule in capsules"
          :key="capsule.id"
          class="group border-outline-variant/10 bg-surface-container-low relative flex flex-col justify-between rounded-3xl border p-8 transition-transform hover:-translate-y-1"
        >
          <div class="mb-6 flex items-start justify-between">
            <div
              class="flex h-12 w-12 items-center justify-center rounded-full"
              :class="
                capsule.status === 'locked'
                  ? 'bg-primary-fixed text-primary'
                  : 'bg-tertiary-fixed text-tertiary'
              "
            >
              <span class="material-symbols-outlined">
                {{ capsule.status === 'locked' ? 'lock' : 'no_encryption' }}
              </span>
            </div>
            <span
              class="rounded-full px-3 py-1 text-xs font-semibold"
              :class="
                capsule.status === 'locked'
                  ? 'bg-surface-container-highest text-on-secondary-container'
                  : 'bg-tertiary-container/30 text-on-tertiary-container'
              "
            >
              {{ capsule.status === 'locked' ? '未开启' : '已开启' }}
            </span>
          </div>

          <div class="space-y-2">
            <h3 class="font-headline text-on-surface text-2xl font-bold">
              {{ capsule.title }}
            </h3>
            <p class="text-on-surface-variant text-sm">
              {{ capsule.status === 'locked' ? '投递于' : '开启于' }}
              {{
                capsule.status === 'locked'
                  ? formatDate(capsule.deliveryDate)
                  : formatDate(capsule.openDate)
              }}
            </p>
          </div>

          <div class="mt-10">
            <template v-if="capsule.status === 'locked' && capsule.unlockType === 'time'">
              <div
                class="border-outline-variant/15 bg-surface-container-lowest rounded-2xl border p-6"
              >
                <p class="text-outline mb-2 text-xs font-bold tracking-widest uppercase">
                  距离开启还有
                </p>
                <div class="font-headline text-primary flex gap-3 text-xl font-extrabold">
                  <span>
                    {{ getCountdown(capsule.openDate).days
                    }}<span class="text-on-surface-variant ml-1 text-xs font-normal">天</span>
                  </span>
                  <span>
                    {{ String(getCountdown(capsule.openDate).hours).padStart(2, '0')
                    }}<span class="text-on-surface-variant ml-1 text-xs font-normal">时</span>
                  </span>
                  <span>
                    {{ String(getCountdown(capsule.openDate).minutes).padStart(2, '0')
                    }}<span class="text-on-surface-variant ml-1 text-xs font-normal">分</span>
                  </span>
                  <span>
                    {{ String(getCountdown(capsule.openDate).seconds).padStart(2, '0')
                    }}<span class="text-on-surface-variant ml-1 text-xs font-normal">秒</span>
                  </span>
                </div>
              </div>
            </template>

            <template v-else-if="capsule.status === 'locked' && capsule.unlockType === 'password'">
              <div
                class="border-outline-variant bg-surface-container-lowest/50 flex flex-col items-center justify-center gap-4 rounded-2xl border border-dashed p-8"
              >
                <span class="material-symbols-outlined text-outline-variant text-4xl">lock</span>
                <p class="text-on-surface-variant px-4 text-center text-xs">
                  内容已封存，请输入密码解锁
                </p>
              </div>
            </template>

            <template
              v-else-if="
                capsule.status === 'opened' &&
                (capsule.type === 'image' || capsule.type === 'video' || capsule.type === 'audio')
              "
            >
              <CapsuleMedia
                :capsule="capsule"
                @update:current-index="(val) => (capsule.currentIndex = val)"
                @update:is-playing="(val) => (capsule.isPlaying = val)"
              />
            </template>

            <template v-else>
              <div
                class="border-outline-variant bg-surface-container-lowest/50 flex flex-col items-center justify-center gap-4 rounded-2xl border border-dashed p-8"
              >
                <span class="material-symbols-outlined text-outline-variant text-4xl"
                  >hourglass_empty</span
                >
                <p class="text-on-surface-variant px-4 text-center text-xs">内容已封存</p>
              </div>
            </template>
          </div>

          <div class="mt-6 flex items-center justify-between">
            <div class="text-on-surface-variant flex items-center gap-2">
              <span class="material-symbols-outlined text-sm">
                {{ capsule.unlockType === 'time' ? 'schedule' : 'lock_reset' }}
              </span>
              <span class="text-xs">
                {{ capsule.unlockType === 'time' ? '时间解锁' : '密码解锁' }}
              </span>
            </div>
            <button
              v-if="capsule.status === 'locked' && capsule.unlockType === 'password'"
              class="text-primary text-sm font-bold hover:underline"
              @click="openPasswordModal(capsule)"
            >
              立即开启
            </button>
          </div>
        </div>

        <div
          class="group border-outline-variant text-outline-variant hover:border-primary-container hover:text-primary flex cursor-pointer flex-col items-center justify-center gap-4 rounded-3xl border-2 border-dashed p-8 transition-all"
          @click="openCreateModal"
        >
          <div
            class="flex h-16 w-16 items-center justify-center rounded-full border-2 border-dashed border-current transition-transform group-hover:scale-110"
          >
            <span class="material-symbols-outlined text-3xl">post_add</span>
          </div>
          <span class="font-headline text-lg font-bold">开启新的时光之旅</span>
        </div>
      </div>
    </main>

    <!-- Create Modal -->
    <Teleport to="body">
      <div
        v-if="showCreateModal"
        class="bg-on-background/20 fixed inset-0 z-50 flex items-center justify-center p-6 backdrop-blur-sm"
      >
        <div
          class="animate-in fade-in zoom-in bg-surface-container-lowest w-full max-w-xl overflow-hidden rounded-2xl shadow-2xl duration-300"
        >
          <div class="border-surface-variant/30 flex items-center justify-between border-b p-8">
            <div>
              <h3 class="font-headline text-primary text-2xl font-bold">新建时光胶囊</h3>
              <p class="text-on-surface-variant text-sm">在此刻封存，在恰当的时间重逢。</p>
            </div>
            <button
              class="material-symbols-outlined text-on-surface-variant hover:text-error transition-colors"
              @click="closeCreateModal"
            >
              close
            </button>
          </div>

          <div class="max-h-[60vh] space-y-8 overflow-y-auto p-8">
            <div class="space-y-2">
              <label class="text-on-surface-variant text-xs font-bold tracking-wider uppercase"
                >胶囊标题</label
              >
              <input
                v-model="newCapsule.title"
                class="bg-surface-container-low focus:ring-primary/20 w-full rounded-xl border-none px-4 py-3 text-sm transition-all outline-none focus:ring-2"
                placeholder="例：给三十岁自己的告白"
                type="text"
              />
            </div>

            <div class="space-y-3">
              <label class="text-on-surface-variant text-xs font-bold tracking-wider uppercase"
                >存入内容</label
              >
              <input
                ref="fileInputRef"
                class="hidden"
                type="file"
                accept="image/*,video/*,audio/*"
                multiple
                @change="handleFileChange"
              />
              <div
                v-if="newCapsule.files.length === 0"
                class="border-outline-variant hover:border-primary-container flex cursor-pointer flex-col items-center justify-center gap-3 rounded-xl border-2 border-dashed p-8 transition-colors"
                @click="openFilePicker"
              >
                <span class="material-symbols-outlined text-outline-variant text-4xl"
                  >add_photo_alternate</span
                >
                <p class="text-on-surface-variant text-sm">点击上传照片、视频或音频</p>
              </div>
              <div v-else class="space-y-3">
                <div
                  v-for="(file, index) in newCapsule.files"
                  :key="index"
                  class="bg-surface-container-low flex items-center justify-between rounded-xl p-4"
                >
                  <div class="flex items-center gap-3">
                    <span class="material-symbols-outlined text-primary">{{
                      file.type.startsWith('image')
                        ? 'image'
                        : file.type.startsWith('video')
                          ? 'videocam'
                          : 'mic'
                    }}</span>
                    <div>
                      <p class="text-on-surface text-sm font-medium">{{ file.name }}</p>
                      <p class="text-on-surface-variant text-xs">{{ formatFileSize(file.size) }}</p>
                    </div>
                  </div>
                  <button
                    class="text-on-surface-variant hover:text-error material-symbols-outlined transition-colors"
                    @click="removeFile(index)"
                  >
                    close
                  </button>
                </div>
                <button
                  class="text-primary text-sm font-medium hover:underline"
                  @click="openFilePicker"
                >
                  + 继续添加
                </button>
              </div>
            </div>

            <div class="space-y-3">
              <label class="text-on-surface-variant text-xs font-bold tracking-wider uppercase"
                >解锁方式</label
              >
              <div class="flex gap-4">
                <label class="flex-1 cursor-pointer">
                  <input
                    v-model="newCapsule.unlockType"
                    class="peer hidden"
                    type="radio"
                    value="time"
                  />
                  <div
                    class="border-surface-variant peer-checked:border-primary peer-checked:bg-primary/5 rounded-xl border p-4 text-center transition-all"
                  >
                    <span class="material-symbols-outlined text-primary mb-1 block">schedule</span>
                    <span class="text-xs font-bold">时间解锁</span>
                  </div>
                </label>
                <label class="flex-1 cursor-pointer">
                  <input
                    v-model="newCapsule.unlockType"
                    class="peer hidden"
                    type="radio"
                    value="password"
                  />
                  <div
                    class="border-surface-variant peer-checked:border-secondary peer-checked:bg-secondary/5 rounded-xl border p-4 text-center transition-all"
                  >
                    <span class="material-symbols-outlined text-secondary mb-1 block"
                      >lock_reset</span
                    >
                    <span class="text-xs font-bold">密码解锁</span>
                  </div>
                </label>
              </div>

              <div v-if="newCapsule.unlockType === 'time'" class="mt-4">
                <input
                  v-model="newCapsule.unlockDate"
                  class="bg-surface-container-low focus:ring-primary/20 w-full rounded-xl border-none px-4 py-3 text-sm transition-all outline-none focus:ring-2"
                  type="datetime-local"
                />
                <p class="text-on-surface-variant mt-2 px-1 text-[10px]">
                  胶囊将在设定的时刻准时自动开启。
                </p>
              </div>

              <div v-else class="mt-4">
                <input
                  v-model="newCapsule.unlockPassword"
                  class="bg-surface-container-low focus:ring-primary/20 w-full rounded-xl border-none px-4 py-3 text-sm transition-all outline-none focus:ring-2"
                  placeholder="请输入6位数字密码"
                  type="password"
                  maxlength="6"
                />
                <p class="text-on-surface-variant mt-2 px-1 text-[10px]">
                  胶囊将在输入正确密码后开启。
                </p>
              </div>
            </div>
          </div>

          <div class="bg-surface-container-low flex gap-4 p-8">
            <button
              class="shadow-primary/20 text-on-primary from-primary to-primary-container flex-1 rounded-xl bg-gradient-to-r py-4 font-bold shadow-lg transition-all hover:opacity-90 active:scale-95"
              @click="submitCapsule"
            >
              存入时光胶囊
            </button>
            <button
              class="text-on-surface-variant hover:text-on-surface px-8 py-4 font-bold transition-colors"
              @click="closeCreateModal"
            >
              取消
            </button>
          </div>
        </div>
      </div>
    </Teleport>

    <!-- Password Unlock Modal -->
    <Teleport to="body">
      <div
        v-if="showPasswordModal"
        class="bg-on-background/20 fixed inset-0 z-50 flex items-center justify-center p-6 backdrop-blur-sm"
      >
        <div
          class="animate-in fade-in zoom-in bg-surface-container-lowest w-full max-w-sm overflow-hidden rounded-2xl shadow-2xl duration-300"
        >
          <div class="p-6 text-center">
            <div
              class="bg-primary-container text-primary mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full"
            >
              <span class="material-symbols-outlined text-4xl">lock</span>
            </div>
            <h3 class="font-headline text-on-surface mb-2 text-xl font-bold">输入密码</h3>
            <p class="text-on-surface-variant text-sm">请输入6位数字密码解锁胶囊</p>
          </div>
          <div class="px-6 pb-6">
            <input
              v-model="passwordInput"
              class="bg-surface-container-low focus:ring-primary/20 w-full rounded-xl border-none px-4 py-3 text-center text-lg tracking-widest transition-all outline-none focus:ring-2"
              placeholder="------"
              type="password"
              maxlength="6"
              @keyup.enter="unlockWithPassword"
            />
          </div>
          <div class="bg-surface-container-low flex gap-4 p-6 pt-0">
            <button
              class="shadow-primary/20 text-on-primary from-primary to-primary-container flex-1 rounded-xl bg-gradient-to-r py-3 font-bold shadow-lg transition-all hover:opacity-90 active:scale-95"
              @click="unlockWithPassword"
            >
              确认解锁
            </button>
            <button
              class="text-on-surface-variant hover:text-on-surface px-6 py-3 font-bold transition-colors"
              @click="closePasswordModal"
            >
              取消
            </button>
          </div>
        </div>
      </div>
    </Teleport>

    <!-- Media Viewer Modal -->
    <Teleport to="body">
      <div
        v-if="unlockingCapsule && unlockingCapsule.status === 'opened'"
        class="bg-on-background/80 fixed inset-0 z-50 flex items-center justify-center p-6 backdrop-blur-md"
      >
        <div class="relative w-full max-w-4xl">
          <button
            class="absolute -top-12 right-0 text-white/70 transition-colors hover:text-white"
            @click="unlockingCapsule = null"
          >
            <span class="material-symbols-outlined text-4xl">close</span>
          </button>

          <div class="overflow-hidden rounded-2xl bg-black">
            <div
              v-if="unlockingCapsule.type === 'image' || unlockingCapsule.type === 'video'"
              class="relative"
            >
              <video
                v-if="getCurrentFile()?.type.startsWith('video')"
                ref="videoRef"
                class="max-h-[70vh] w-full"
                @ended="isPlaying = false"
              >
                <source :src="getCurrentFile()?.url" :type="getCurrentFile()?.type" />
              </video>
              <img
                v-else
                :src="getCurrentFile()?.url"
                class="max-h-[70vh] w-full object-contain"
                @click="nextFile"
              />
              <div
                v-if="getCurrentFile()?.type.startsWith('video')"
                class="absolute inset-0 flex items-center justify-center"
                @click="togglePlay"
              >
                <div
                  v-if="!isPlaying"
                  class="flex h-20 w-20 cursor-pointer items-center justify-center rounded-full bg-white/20 backdrop-blur-sm transition-transform hover:scale-110"
                >
                  <span class="material-symbols-outlined text-5xl text-white">play_arrow</span>
                </div>
              </div>
              <div
                v-if="unlockingCapsule.content.files.length > 1"
                class="absolute top-1/2 left-0 flex h-12 w-12 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-sm transition-colors hover:bg-white/30"
                @click="prevFile"
              >
                <span class="material-symbols-outlined">chevron_left</span>
              </div>
              <div
                v-if="unlockingCapsule.content.files.length > 1"
                class="absolute top-1/2 right-0 flex h-12 w-12 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-sm transition-colors hover:bg-white/30"
                @click="nextFile"
              >
                <span class="material-symbols-outlined">chevron_right</span>
              </div>
            </div>

            <div v-else-if="unlockingCapsule.type === 'audio'" class="p-8">
              <audio ref="audioRef" @ended="isPlaying = false">
                <source :src="getCurrentFile()?.url" :type="getCurrentFile()?.type" />
              </audio>
              <div class="flex items-center gap-6">
                <div class="bg-primary/20 flex h-20 w-20 items-center justify-center rounded-full">
                  <span
                    class="material-symbols-outlined text-primary text-5xl"
                    style="font-variation-settings: 'FILL' 1"
                    >music_note</span
                  >
                </div>
                <div class="flex-1">
                  <h4 class="mb-2 text-lg font-medium text-white">
                    {{ getCurrentFile()?.name }}
                  </h4>
                  <div class="h-2 overflow-hidden rounded-full bg-white/20">
                    <div class="bg-primary h-full w-1/3"></div>
                  </div>
                  <div class="mt-2 flex justify-between text-sm text-white/60">
                    <span>00:00</span>
                    <span>{{ formatFileSize(getCurrentFile()?.size || 0) }}</span>
                  </div>
                </div>
              </div>
              <div class="mt-6 flex justify-center gap-8">
                <button class="text-white/70 transition-colors hover:text-white" @click="prevFile">
                  <span class="material-symbols-outlined text-4xl">skip_previous</span>
                </button>
                <button
                  class="bg-primary rounded-full p-4 text-white transition-opacity hover:opacity-90"
                  @click="togglePlay"
                >
                  <span
                    class="material-symbols-outlined text-5xl"
                    style="font-variation-settings: 'FILL' 1"
                    >{{ isPlaying ? 'pause' : 'play_arrow' }}</span
                  >
                </button>
                <button class="text-white/70 transition-colors hover:text-white" @click="nextFile">
                  <span class="material-symbols-outlined text-4xl">skip_next</span>
                </button>
              </div>
            </div>
          </div>

          <div
            class="group border-outline-variant text-outline-variant hover:border-primary-container hover:text-primary flex cursor-pointer flex-col items-center justify-center gap-4 rounded-3xl border-2 border-dashed p-8 transition-all"
            @click="openCreateModal"
          >
            <span
              v-for="(file, index) in unlockingCapsule.content.files"
              :key="index"
              class="h-2 w-2 rounded-full transition-colors"
              :class="index === currentFileIndex ? 'bg-white' : 'bg-white/40'"
            ></span>
          </div>
        </div>
      </div>
    </Teleport>
  </div>
</template>

<style scoped>
.ambient-shadow {
  box-shadow: 0 20px 40px rgba(27, 28, 25, 0.06);
}

@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

@keyframes zoomIn {
  from {
    transform: scale(0.95);
  }
  to {
    transform: scale(1);
  }
}

.animate-in {
  animation:
    fadeIn 0.3s ease-out,
    zoomIn 0.3s ease-out;
}
</style>
