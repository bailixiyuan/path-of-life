<script setup>
import { ref, computed, onUnmounted } from 'vue';

const fileInput = ref(null);
const isDragging = ref(false);
const isUploading = ref(false);
const uploadProgress = ref(0);
const uploadedFiles = ref([]);
const objectUrls = ref([]);
const playingAudioId = ref(null);
const audioRefs = ref({});

const memories = ref([
  {
    id: 1,
    date: '2023-10-15',
    title: '春日出游',
    tags: ['#春日出游', '#户外'],
    type: 'image',
    preview: '/images/treasure-1.jpg',
    extra: '4 张图片和一段语音解说',
  },
  {
    id: 2,
    date: '2023-09-12',
    title: '生日派对',
    tags: ['#生日派对', '#庆祝活动'],
    type: 'video',
    preview: '/images/treasure-2.jpg',
    extra: '点击播放按钮回顾精彩瞬间',
  },
  {
    id: 3,
    date: '2023-08-05',
    title: '奶奶的故事',
    tags: ['#奶奶的故事', '#口述历史'],
    type: 'audio',
    preview: null,
    extra: '奶奶娓娓道来那些被时光掩盖的故事',
  },
]);

const newMemory = ref({
  title: '',
  tags: [],
  date: new Date().toISOString().split('T')[0],
});

const tagInput = ref('');

const addTag = () => {
  if (tagInput.value.trim() && !newMemory.value.tags.includes(tagInput.value.trim())) {
    newMemory.value.tags.push(tagInput.value.trim());
    tagInput.value = '';
  }
};

const removeTag = (tag) => {
  newMemory.value.tags = newMemory.value.tags.filter((t) => t !== tag);
};

const triggerUpload = () => {
  fileInput.value?.click();
};

const handleFileSelect = (event) => {
  const files = event.target.files;
  if (files.length > 0) {
    handleFiles(files);
  }
};

const handleDrop = (event) => {
  event.preventDefault();
  isDragging.value = false;
  const files = event.dataTransfer.files;
  if (files.length > 0) {
    handleFiles(files);
  }
};

const handleDragOver = (event) => {
  event.preventDefault();
  isDragging.value = true;
};

const handleDragLeave = () => {
  isDragging.value = false;
};

const handleFiles = (files) => {
  isUploading.value = true;
  uploadProgress.value = 0;

  const fileArray = Array.from(files);
  fileArray.forEach((file) => {
    const fileType = file.type.startsWith('image/')
      ? 'image'
      : file.type.startsWith('video/')
        ? 'video'
        : file.type.startsWith('audio/')
          ? 'audio'
          : 'other';

    const fileObj = {
      name: file.name,
      size: file.size,
      type: fileType,
      file: file,
    };

    const url = URL.createObjectURL(file);
    objectUrls.value.push(url);
    fileObj.preview = url;

    uploadedFiles.value.push(fileObj);
  });

  const interval = setInterval(() => {
    uploadProgress.value += 10;
    if (uploadProgress.value >= 100) {
      clearInterval(interval);
      setTimeout(() => {
        isUploading.value = false;
      }, 500);
    }
  }, 100);
};

const canSave = computed(() => {
  return newMemory.value.title.trim() && uploadedFiles.value.length > 0;
});

const formatFileSize = (bytes) => {
  if (bytes < 1024) return bytes + ' B';
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
  return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
};

onUnmounted(() => {
  objectUrls.value.forEach((url) => URL.revokeObjectURL(url));
});

const removeUploadedFile = (index) => {
  const file = uploadedFiles.value[index];
  if (file?.preview && file.preview.startsWith('blob:')) {
    URL.revokeObjectURL(file.preview);
    objectUrls.value = objectUrls.value.filter((url) => url !== file.preview);
  }
  uploadedFiles.value.splice(index, 1);
};

const toggleAudioPlay = (memoryId) => {
  if (playingAudioId.value === memoryId) {
    if (audioRefs.value[memoryId]) {
      audioRefs.value[memoryId].pause();
      audioRefs.value[memoryId].currentTime = 0;
    }
    playingAudioId.value = null;
  } else {
    playingAudioId.value = memoryId;
    setTimeout(() => {
      const audio = audioRefs.value[memoryId];
      if (audio) {
        audio.play();
      }
    }, 0);
  }
};

const setAudioRef = (el, memoryId) => {
  if (el) {
    audioRefs.value[memoryId] = el;
    el.onended = () => {
      playingAudioId.value = null;
    };
  }
};

const saveMemory = () => {
  if (!newMemory.value.title.trim()) {
    alert('请输入记忆标题');
    return;
  }
  if (uploadedFiles.value.length === 0) {
    alert('请先上传文件');
    return;
  }

  const fileCount = uploadedFiles.value.length;
  const types = [...new Set(uploadedFiles.value.map((f) => f.type))];
  const primaryType = types.length === 1 ? types[0] : 'image';

  let extra = '';
  if (primaryType === 'image') {
    extra = `${fileCount} 张图片`;
  } else if (primaryType === 'video') {
    extra = `${fileCount} 个视频`;
  } else if (primaryType === 'audio') {
    extra = `${fileCount} 个音频文件`;
  }
  if (fileCount > 1) {
    extra += ' 等';
  }

  const newEntry = {
    id: Date.now(),
    date: newMemory.value.date,
    title: newMemory.value.title,
    tags: newMemory.value.tags.length > 0 ? newMemory.value.tags : ['#新记忆'],
    type: primaryType,
    preview: uploadedFiles.value[0]?.preview || '/images/treasure-1.jpg',
    extra: extra,
  };

  memories.value.unshift(newEntry);

  newMemory.value = {
    title: '',
    tags: [],
    date: new Date().toISOString().split('T')[0],
  };
  uploadedFiles.value = [];
  tagInput.value = '';
};
</script>

<template>
  <div class="space-y-12 pb-20">
    <!-- Section 1: Capture a Memory -->
    <section
      class="bg-surface-container-lowest border-outline-variant/10 rounded-3xl border p-8 shadow-sm"
    >
      <div class="flex flex-col gap-10 lg:flex-row">
        <!-- Upload Area -->
        <div class="flex-1 space-y-6">
          <div>
            <h3 class="font-headline text-primary mb-2 text-2xl font-bold">开启时光记忆</h3>
            <p class="text-on-surface-variant text-sm font-medium">
              为家庭档案捕捉新时刻。每一个细节都弥足珍贵。
            </p>
          </div>

          <!-- Single Upload Entry -->
          <div
            class="group relative cursor-pointer"
            @click="triggerUpload"
            @drop="handleDrop"
            @dragover="handleDragOver"
            @dragleave="handleDragLeave"
          >
            <input
              ref="fileInput"
              type="file"
              class="hidden"
              multiple
              accept="image/*,video/*,audio/*"
              @change="handleFileSelect"
            />
            <div
              class="bg-surface-container-low hover:border-primary group-hover:border-primary-container border-outline-variant relative flex flex-col items-center justify-center rounded-2xl border-2 border-dashed p-10 transition-all"
              :class="{ 'border-primary bg-primary/5': isDragging }"
            >
              <div
                class="bg-primary/10 text-primary mb-4 flex h-20 w-20 items-center justify-center rounded-full transition-transform group-hover:scale-110"
              >
                <span class="material-symbols-outlined text-4xl">cloud_upload</span>
              </div>
              <p class="text-on-surface text-lg font-bold">点击或拖拽文件上传</p>
              <p class="text-on-surface-variant mt-1 text-sm">支持批量上传图片、音频、视频</p>
              <div class="mt-4 flex gap-2">
                <span
                  class="bg-surface-container text-on-surface-variant rounded-full px-3 py-1 text-xs font-medium"
                >
                  <span class="material-symbols-outlined align-middle text-[14px]">image</span>
                  图片
                </span>
                <span
                  class="bg-surface-container text-on-surface-variant rounded-full px-3 py-1 text-xs font-medium"
                >
                  <span class="material-symbols-outlined align-middle text-[14px]">videocam</span>
                  视频
                </span>
                <span
                  class="bg-surface-container text-on-surface-variant rounded-full px-3 py-1 text-xs font-medium"
                >
                  <span class="material-symbols-outlined align-middle text-[14px]">mic</span>
                  音频
                </span>
              </div>
            </div>
          </div>

          <!-- Upload Progress -->
          <div v-if="isUploading" class="space-y-3">
            <div class="flex items-center justify-between">
              <span class="text-sm font-medium">正在上传...</span>
              <span class="text-primary text-sm font-bold">{{ uploadProgress }}%</span>
            </div>
            <div class="bg-surface-container-low h-2 overflow-hidden rounded-full">
              <div
                class="bg-primary h-full transition-all duration-300"
                :style="{ width: uploadProgress + '%' }"
              ></div>
            </div>
          </div>

          <!-- Uploaded Files Preview -->
          <div v-if="uploadedFiles.length > 0" class="space-y-3">
            <p class="text-on-surface-variant text-xs font-bold uppercase">
              已选择 {{ uploadedFiles.length }} 个文件
            </p>
            <div class="max-h-40 space-y-2 overflow-y-auto">
              <div
                v-for="(file, index) in uploadedFiles"
                :key="index"
                class="bg-surface-container-low flex items-center gap-3 rounded-lg p-3"
              >
                <div
                  v-if="file.type === 'image' && file.preview"
                  class="h-10 w-10 flex-shrink-0 overflow-hidden rounded-lg"
                >
                  <img :src="file.preview" class="h-full w-full object-cover" />
                </div>
                <div
                  v-else-if="file.type === 'video' && file.preview"
                  class="h-10 w-10 flex-shrink-0 overflow-hidden rounded-lg"
                >
                  <video :src="file.preview" class="h-full w-full object-cover" />
                </div>
                <div
                  v-else-if="file.type === 'audio' && file.preview"
                  class="bg-tertiary/10 flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg"
                >
                  <span class="material-symbols-outlined text-tertiary">graphic_eq</span>
                </div>
                <div
                  v-else
                  class="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg"
                  :class="{
                    'bg-primary/10 text-primary': file.type === 'image',
                    'bg-secondary/10 text-secondary': file.type === 'video',
                    'bg-tertiary/10 text-tertiary': file.type === 'audio',
                  }"
                >
                  <span class="material-symbols-outlined">{{
                    file.type === 'image' ? 'image' : file.type === 'video' ? 'videocam' : 'mic'
                  }}</span>
                </div>
                <div class="flex-1 overflow-hidden">
                  <p class="truncate text-sm font-medium">{{ file.name }}</p>
                  <p class="text-on-surface-variant text-xs">{{ formatFileSize(file.size) }}</p>
                </div>
                <button
                  class="text-on-surface-variant hover:text-error"
                  @click="removeUploadedFile(index)"
                >
                  <span class="material-symbols-outlined">close</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        <div class="bg-outline-variant/20 hidden w-px lg:block"></div>

        <!-- Form -->
        <div class="flex-1 space-y-4">
          <div class="space-y-1.5">
            <label class="text-on-surface-variant ml-1 text-xs font-bold uppercase">记忆标题</label>
            <input
              v-model="newMemory.title"
              class="bg-surface-container-low focus:ring-primary/20 w-full rounded-xl border-none px-4 py-2.5 text-sm outline-none focus:ring-2"
              placeholder="给这段记忆起个名字..."
              type="text"
            />
          </div>
          <div class="space-y-1.5">
            <label class="text-on-surface-variant ml-1 text-xs font-bold uppercase"
              >自定义标签</label
            >
            <div
              class="bg-surface-container-low flex min-h-[48px] flex-wrap items-center gap-2 rounded-xl p-3"
            >
              <span
                v-for="tag in newMemory.tags"
                :key="tag"
                class="bg-primary/10 text-primary flex items-center gap-1 rounded px-2 py-1 text-xs font-bold"
              >
                {{ tag }}
                <span
                  class="material-symbols-outlined hover:text-error cursor-pointer text-[14px]"
                  @click="removeTag(tag)"
                  >close</span
                >
              </span>
              <input
                v-model="tagInput"
                @keydown.enter="addTag"
                class="w-24 border-none bg-transparent p-0 text-sm outline-none focus:ring-0"
                placeholder="添加标签..."
                type="text"
              />
            </div>
          </div>
          <div class="space-y-1.5">
            <label class="text-on-surface-variant ml-1 text-xs font-bold uppercase">记录时间</label>
            <div class="relative">
              <span
                class="material-symbols-outlined text-outline absolute top-1/2 left-3 -translate-y-1/2 text-sm"
                >calendar_today</span
              >
              <input
                v-model="newMemory.date"
                class="bg-surface-container-low focus:ring-primary/20 w-full rounded-xl border-none py-2.5 pr-4 pl-10 text-sm outline-none focus:ring-2"
                type="date"
              />
            </div>
          </div>
          <button
            class="from-primary to-primary-container text-on-primary shadow-primary/20 disabled:from-outline disabled:to-outline/50 w-full rounded-xl bg-gradient-to-r py-4 font-bold shadow-lg transition-all hover:scale-[1.01] active:scale-[0.98] disabled:cursor-not-allowed"
            :disabled="!canSave"
            @click="saveMemory"
          >
            保存至宝盒
          </button>
        </div>
      </div>
    </section>

    <!-- Section 2: Memory Timeline -->
    <section class="relative">
      <div class="mb-12 flex items-center justify-between">
        <h3 class="font-headline text-primary text-3xl font-extrabold tracking-tight">
          家庭档案
          <span class="text-on-surface-variant ml-2 text-lg font-normal">Family Archive</span>
        </h3>
        <div class="flex gap-2">
          <button
            class="bg-surface-container-low text-primary hover:bg-primary-fixed rounded-full p-2 transition-colors"
          >
            <span class="material-symbols-outlined">filter_list</span>
          </button>
          <button
            class="bg-surface-container-low text-primary hover:bg-primary-fixed rounded-full p-2 transition-colors"
          >
            <span class="material-symbols-outlined">grid_view</span>
          </button>
        </div>
      </div>

      <!-- Timeline Line -->
      <div class="bg-primary-fixed absolute top-24 bottom-0 left-6 hidden w-0.5 md:block"></div>

      <div class="space-y-16">
        <!-- Entry -->
        <div v-for="memory in memories" :key="memory.id" class="group relative pl-0 md:pl-16">
          <!-- Timeline Dot -->
          <div
            class="bg-primary border-surface absolute top-6 left-[-6px] z-10 hidden h-4 w-4 rounded-full border-4 shadow-[0_0_0_2px_#abc9ec] transition-transform group-hover:scale-125 md:flex"
          ></div>

          <!-- Date & Actions -->
          <div class="mb-4 flex items-center justify-between">
            <span
              class="bg-primary-fixed text-on-primary-fixed-variant w-fit rounded-full px-4 py-1.5 text-xs font-bold tracking-widest"
            >
              {{ memory.date }}
            </span>
            <button class="text-outline hover:text-primary">
              <span class="material-symbols-outlined">more_horiz</span>
            </button>
          </div>

          <!-- Memory Card -->
          <div
            class="bg-surface-container-lowest border-outline-variant/10 overflow-hidden rounded-3xl border p-6 shadow-sm transition-shadow hover:shadow-md"
          >
            <!-- Tags -->
            <div class="mb-6 flex flex-wrap gap-2">
              <span
                v-for="tag in memory.tags"
                :key="tag"
                class="rounded px-2 py-0.5 text-[10px] font-bold tracking-wider uppercase"
                :class="
                  tag.includes('生日')
                    ? 'bg-secondary-fixed text-on-secondary'
                    : tag.includes('故事')
                      ? 'bg-surface-container-high text-on-surface-variant'
                      : 'bg-tertiary-fixed text-tertiary'
                "
              >
                {{ tag }}
              </span>
            </div>

            <!-- Image Content -->
            <div v-if="memory.type === 'image'" class="mb-6 h-[300px] overflow-hidden rounded-2xl">
              <img
                :alt="memory.title"
                class="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                :src="memory.preview"
              />
            </div>

            <!-- Video Content -->
            <div
              v-else-if="memory.type === 'video'"
              class="group/player relative mb-6 aspect-video overflow-hidden rounded-3xl"
            >
              <video
                v-if="memory.preview && memory.preview.startsWith('blob:')"
                :src="memory.preview"
                class="h-full w-full object-cover"
                controls
              />
              <img
                v-else
                alt="Video Preview"
                class="h-full w-full object-cover"
                :src="memory.preview"
              />
              <div
                v-if="memory.preview && !memory.preview.startsWith('blob:')"
                class="absolute inset-0 flex items-center justify-center bg-black/20 transition-opacity group-hover/player:bg-black/30"
              >
                <div
                  class="flex h-20 w-20 scale-100 items-center justify-center rounded-full border border-white/40 bg-white/30 text-white backdrop-blur-md transition-transform group-hover/player:scale-110"
                >
                  <span
                    class="material-symbols-outlined text-4xl"
                    style="font-variation-settings: 'FILL' 1"
                    >play_arrow</span
                  >
                </div>
              </div>
            </div>

            <!-- Audio Content -->
            <div v-else-if="memory.type === 'audio'" class="mb-8 flex items-center gap-6">
              <div
                class="bg-secondary-container text-on-secondary-container flex h-20 w-20 flex-shrink-0 items-center justify-center rounded-2xl shadow-inner"
              >
                <span class="material-symbols-outlined text-3xl">graphic_eq</span>
              </div>
              <div class="flex-1">
                <audio
                  v-if="memory.preview && memory.preview.startsWith('blob:')"
                  :ref="(el) => setAudioRef(el, memory.id)"
                  :src="memory.preview"
                  class="hidden"
                />
                <div
                  v-if="playingAudioId === memory.id"
                  class="flex h-16 w-full max-w-sm items-end gap-1"
                >
                  <div
                    class="w-1.5 rounded-full bg-blue-500"
                    :class="{ 'wave-bar': playingAudioId === memory.id }"
                    :style="{ height: '0.75rem', animationDelay: '0s' }"
                  ></div>
                  <div
                    class="w-1.5 rounded-full bg-blue-500"
                    :class="{ 'wave-bar': playingAudioId === memory.id }"
                    :style="{ height: '1.5rem', animationDelay: '0.1s' }"
                  ></div>
                  <div
                    class="w-1.5 rounded-full bg-blue-500"
                    :class="{ 'wave-bar': playingAudioId === memory.id }"
                    :style="{ height: '2.5rem', animationDelay: '0.2s' }"
                  ></div>
                  <div
                    class="w-1.5 rounded-full bg-blue-500"
                    :class="{ 'wave-bar': playingAudioId === memory.id }"
                    :style="{ height: '1.25rem', animationDelay: '0.3s' }"
                  ></div>
                  <div
                    class="w-1.5 rounded-full bg-blue-500"
                    :class="{ 'wave-bar': playingAudioId === memory.id }"
                    :style="{ height: '2rem', animationDelay: '0.4s' }"
                  ></div>
                  <div
                    class="w-1.5 rounded-full bg-blue-500"
                    :class="{ 'wave-bar': playingAudioId === memory.id }"
                    :style="{ height: '0.75rem', animationDelay: '0.5s' }"
                  ></div>
                  <div
                    class="w-1.5 rounded-full bg-blue-500"
                    :class="{ 'wave-bar': playingAudioId === memory.id }"
                    :style="{ height: '1.75rem', animationDelay: '0.6s' }"
                  ></div>
                  <div
                    class="w-1.5 rounded-full bg-blue-500"
                    :class="{ 'wave-bar': playingAudioId === memory.id }"
                    :style="{ height: '2.25rem', animationDelay: '0.7s' }"
                  ></div>
                  <div
                    class="w-1.5 rounded-full bg-blue-500"
                    :class="{ 'wave-bar': playingAudioId === memory.id }"
                    :style="{ height: '1.25rem', animationDelay: '0.8s' }"
                  ></div>
                  <div
                    class="w-1.5 rounded-full bg-blue-500"
                    :class="{ 'wave-bar': playingAudioId === memory.id }"
                    :style="{ height: '2.5rem', animationDelay: '0.9s' }"
                  ></div>
                </div>
              </div>
              <button
                class="bg-primary text-on-primary shadow-primary/30 flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-full shadow-lg transition-all hover:scale-105 active:scale-95"
                @click="toggleAudioPlay(memory.id)"
              >
                <span
                  class="material-symbols-outlined text-3xl"
                  style="font-variation-settings: 'FILL' 1"
                  >{{ playingAudioId === memory.id ? 'pause' : 'play_arrow' }}</span
                >
              </button>
            </div>

            <!-- Footer -->
            <div class="flex items-center justify-between">
              <p class="text-on-surface-variant text-sm italic">{{ memory.extra }}</p>
              <a
                class="text-primary flex cursor-pointer items-center gap-1 text-sm font-bold hover:underline"
              >
                查看详情
                <span class="material-symbols-outlined text-lg">chevron_right</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
@keyframes wave {
  0%,
  100% {
    transform: scaleY(0.4);
  }
  50% {
    transform: scaleY(1);
  }
}
.wave-bar {
  animation: wave 0.5s ease-in-out infinite;
  transform-origin: bottom;
}
</style>
