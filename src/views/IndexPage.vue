<script setup>
import { ref, computed } from 'vue';

const searchQuery = ref('');
const selectedTimeFilter = ref('month');
const selectedTypeFilter = ref([]);
const selectedCategory = ref('all');
const isSearching = ref(false);

const filteredResults = computed(() => {
  let results = searchResults.value;

  if (searchQuery.value.trim()) {
    const query = searchQuery.value.toLowerCase();
    results = results.filter(
      (item) =>
        item.title.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query) ||
        item.tags.some((tag) => tag.toLowerCase().includes(query))
    );
  }

  if (selectedTypeFilter.value.length > 0) {
    results = results.filter((item) => selectedTypeFilter.value.includes(item.type));
  }

  if (selectedTimeFilter.value && selectedTimeFilter.value !== 'date') {
    const now = new Date();
    let startDate = new Date();

    switch (selectedTimeFilter.value) {
      case 'week':
        startDate.setDate(now.getDate() - 7);
        break;
      case 'month':
        startDate.setMonth(now.getMonth() - 1);
        break;
      case '2023':
        startDate = new Date('2023-01-01');
        break;
    }

    results = results.filter((item) => {
      const itemDate = new Date(item.date);
      return itemDate >= startDate;
    });
  }

  return results;
});

const categories = ref([
  {
    id: 'all',
    name: '所有回忆',
    icon: 'folder_shared',
  },
  {
    id: 'grandpa',
    name: '爷爷的回忆录',
    icon: 'book_2',
    children: ['知青岁月', '家书辑录', '老照片集'],
  },
  {
    id: 'child',
    name: '孩子成长史',
    icon: 'child_care',
    children: ['百天记录', '幼儿园时光'],
  },
  {
    id: 'travel',
    name: '年度旅行',
    icon: 'event_note',
  },
  {
    id: 'recipe',
    name: '家族菜谱',
    icon: 'restaurant_menu',
  },
]);

const timeFilters = [
  { value: 'week', label: '本周' },
  { value: 'month', label: '近一月' },
  { value: '2023', label: '2023' },
  { value: 'date', label: '选择日期' },
];

const typeFilters = [
  { value: 'image', label: '图片', icon: 'image' },
  { value: 'video', label: '视频', icon: 'videocam' },
  { value: 'audio', label: '音频', icon: 'mic' },
];

const searchResults = ref([
  {
    id: 1,
    title: '爷爷的家书 - 1972年',
    type: 'document',
    preview: 'https://picsum.photos/seed/1972/400/300',
    date: '1972-10-12',
    description: '见字如面。在这里一切都好，只是时常挂念家里的老井和那棵枣树...',
    tags: ['文本档案', 'OCR已识别'],
    selected: false,
  },
  {
    id: 2,
    title: '孩子的第一步',
    type: 'video',
    preview: 'https://picsum.photos/seed/baby1/400/300',
    date: '2023-05-21',
    description: '在老家院子里的记录，伴随着家人的欢笑声。',
    tags: ['4K视频', '精华片段'],
    selected: false,
  },
  {
    id: 3,
    title: '2023 除夕氛围',
    type: 'audio',
    preview: null,
    date: '2023-01-21',
    description: '环境音录制：包含了长辈的叮嘱和远处的礼花声。',
    tags: ['FLAC音频', 'ASR已转译'],
    selected: false,
  },
  {
    id: 4,
    title: '爷爷的老照片 - 1985年春节',
    type: 'image',
    preview: 'https://picsum.photos/seed/1985/400/300',
    date: '1985-02-20',
    description: '1985年春节全家福，摄于老宅门前，枣树下的合影。',
    tags: ['老照片', 'OCR已识别'],
    selected: false,
  },
  {
    id: 5,
    title: '孩子的第一首歌',
    type: 'audio',
    preview: null,
    date: '2023-08-15',
    description: '幼儿园汇报演出时的录音，奶声奶气的童声演唱。',
    tags: ['音频', 'ASR已转译'],
    selected: false,
  },
  {
    id: 6,
    title: '2022年张家界之旅',
    type: 'video',
    preview: 'https://picsum.photos/seed/zhangjiajie/400/300',
    date: '2022-07-10',
    description: '夏日避暑之旅，天子山的云海和黄石寨的日出。',
    tags: ['4K视频', '精华片段'],
    selected: false,
  },
  {
    id: 7,
    title: '家族菜谱 - 红烧肉做法',
    type: 'document',
    preview: 'https://picsum.photos/seed/hongshaorou/400/300',
    date: '2020-11-05',
    description: '奶奶手写的红烧肉秘方，记录了三代传承的味道。',
    tags: ['文本档案', 'OCR已识别'],
    selected: false,
  },
  {
    id: 8,
    title: '孩子的百天纪念',
    type: 'image',
    preview: 'https://picsum.photos/seed/baitian/400/300',
    date: '2023-02-14',
    description: '百天纪念照，摄影师抓拍的可爱表情。',
    tags: ['照片', '精华片段'],
    selected: false,
  },
  {
    id: 9,
    title: '2019年年会致辞',
    type: 'audio',
    preview: null,
    date: '2019-12-31',
    description: '公司年会上的发言录音，回忆那些奋斗的岁月。',
    tags: ['音频', 'ASR已转译'],
    selected: false,
  },
  {
    id: 10,
    title: '爷爷的知青岁月回忆录',
    type: 'document',
    preview: 'https://picsum.photos/seed/zhiqing/400/300',
    date: '2018-06-01',
    description: '爷爷口述整理的知青岁月，记录那个年代的点点滴滴。',
    tags: ['文本档案', 'OCR已识别'],
    selected: false,
  },
  {
    id: 11,
    title: '孩子的幼儿园毕业典礼',
    type: 'video',
    preview: 'https://picsum.photos/seed/kindergarten/400/300',
    date: '2023-06-20',
    description: '幼儿园毕业典礼完整记录园长致辞和颁发证书环节。',
    tags: ['4K视频', '精华片段'],
    selected: false,
  },
  {
    id: 12,
    title: '2021年国庆赏秋',
    type: 'image',
    preview: 'https://picsum.photos/seed/autumn2021/400/300',
    date: '2021-10-03',
    description: '香山红叶季，层林尽染的秋日美景。',
    tags: ['照片', '精华片段'],
    selected: false,
  },
  {
    id: 13,
    title: '家族聚会录音 - 2024春节',
    type: 'audio',
    preview: null,
    date: '2024-02-10',
    description: '春节家族聚会，长辈们的欢声笑语和孩子的祝福。',
    tags: ['FLAC音频', 'ASR已转译'],
    selected: false,
  },
  {
    id: 14,
    title: '妈妈的手写信',
    type: 'document',
    preview: 'https://picsum.photos/seed/letter/400/300',
    date: '2019-05-12',
    description: '母亲节收到的信，字里行间都是的爱与牵挂。',
    tags: ['文本档案', 'OCR已识别'],
    selected: false,
  },
  {
    id: 15,
    title: '孩子的第一次滑雪',
    type: 'video',
    preview: 'https://picsum.photos/seed/skiing/400/300',
    date: '2024-01-15',
    description: '崇礼滑雪场，勇敢挑战中级雪道。',
    tags: ['4K视频', '精华片段'],
    selected: false,
  },
  {
    id: 16,
    title: '2018年厦门旅行',
    type: 'image',
    preview: 'https://picsum.photos/seed/xiamen/400/300',
    date: '2018-10-02',
    description: '鼓浪屿漫步，沙滩、钢琴博物馆和海风。',
    tags: ['照片', '精华片段'],
    selected: false,
  },
  {
    id: 17,
    title: '上周家庭聚餐',
    type: 'image',
    preview: 'https://picsum.photos/seed/dinner2026/400/300',
    date: '2026-03-28',
    description: '周末家庭聚餐，爷爷做的红烧肉获得了大家的一致好评。',
    tags: ['照片', '精华片段'],
    selected: false,
  },
  {
    id: 18,
    title: '孩子学骑自行车',
    type: 'video',
    preview: 'https://picsum.photos/seed/bike2026/400/300',
    date: '2026-03-20',
    description: '终于学会骑自行车了，在小区花园里骑了三圈。',
    tags: ['4K视频', '精华片段'],
    selected: false,
  },
  {
    id: 19,
    title: '清明节扫墓录音',
    type: 'audio',
    preview: null,
    date: '2026-04-01',
    description: '清明节去扫墓，錄下了孩子给太爷爷太奶奶说的话。',
    tags: ['FLAC音频', 'ASR已转译'],
    selected: false,
  },
  {
    id: 20,
    title: '春天的郁金香',
    type: 'image',
    preview: 'https://picsum.photos/seed/tulip2026/400/300',
    date: '2026-03-15',
    description: '公园里的郁金香开了，带孩子去赏花拍的纪念照。',
    tags: ['照片', '精华片段'],
    selected: false,
  },
  {
    id: 21,
    title: '孩子幼儿园汇报演出',
    type: 'video',
    preview: 'https://picsum.photos/seed/show2026/400/300',
    date: '2026-03-10',
    description: '幼儿园舞蹈表演，穿上新裙子的宝贝太可爱了。',
    tags: ['4K视频', '精华片段'],
    selected: false,
  },
  {
    id: 22,
    title: '周末游乐园',
    type: 'image',
    preview: 'https://picsum.photos/seed/amusement2026/400/300',
    date: '2026-03-05',
    description: '周末带孩子去游乐园，坐旋转木马开心得大笑。',
    tags: ['照片', '精华片段'],
    selected: false,
  },
  {
    id: 23,
    title: '睡前故事录音',
    type: 'audio',
    preview: null,
    date: '2026-03-25',
    description: '每晚的睡前故事时间，今天讲的是小猪佩奇。',
    tags: ['音频', 'ASR已转译'],
    selected: false,
  },
  {
    id: 24,
    title: '植树节种树',
    type: 'image',
    preview: 'https://picsum.photos/seed/tree2026/400/300',
    date: '2026-03-12',
    description: '植树节带孩子去郊外种了一棵小树苗，期待它长成大树。',
    tags: ['照片', '精华片段'],
    selected: false,
  },
]);

const selectedCount = computed(() => searchResults.value.filter((r) => r.selected).length);

const toggleTypeFilter = (type) => {
  const index = selectedTypeFilter.value.indexOf(type);
  if (index === -1) {
    selectedTypeFilter.value.push(type);
  } else {
    selectedTypeFilter.value.splice(index, 1);
  }
};

const performSearch = () => {
  isSearching.value = true;
  setTimeout(() => {
    isSearching.value = false;
  }, 300);
};

const toggleSelection = (id) => {
  const item = searchResults.value.find((r) => r.id === id);
  if (item) {
    item.selected = !item.selected;
  }
};

const formatDate = (dateStr) => {
  const date = new Date(dateStr);
  return `${date.getFullYear()}年${String(date.getMonth() + 1).padStart(2, '0')}月${String(date.getDate()).padStart(2, '0')}日`;
};

const getTypeIcon = (type) => {
  switch (type) {
    case 'document':
      return 'description';
    case 'video':
      return 'videocam';
    case 'audio':
      return 'audio_file';
    default:
      return 'image';
  }
};
</script>

<template>
  <div class="flex h-[calc(100vh-12rem)] overflow-hidden">
    <!-- Left Sidebar: Category Tree -->
    <aside class="bg-surface-container-low flex w-80 flex-shrink-0 flex-col">
      <div class="flex-1 overflow-y-auto p-8">
        <h2 class="text-primary mb-8 text-2xl font-extrabold tracking-tight">时光索引</h2>
        <nav class="space-y-2">
          <div
            class="bg-primary flex cursor-pointer items-center gap-3 rounded-xl px-4 py-3 text-white shadow-sm transition-transform active:scale-95"
            @click="selectedCategory = 'all'"
            :class="{ 'ring-primary ring-2 ring-offset-2': selectedCategory === 'all' }"
          >
            <span class="material-symbols-outlined">folder_shared</span>
            <span class="font-semibold">所有回忆</span>
          </div>

          <div class="mt-6">
            <p
              class="text-on-surface-variant/60 mb-3 px-4 text-[10px] font-bold tracking-widest uppercase"
            >
              分类目录
            </p>
            <div class="space-y-1">
              <details
                v-for="cat in categories.filter((c) => c.children)"
                :key="cat.id"
                class="group"
              >
                <summary
                  class="hover:bg-surface-container-highest flex cursor-pointer list-none items-center gap-3 rounded-xl px-4 py-2 transition-colors"
                >
                  <span
                    class="material-symbols-outlined text-on-surface-variant transition-transform group-open:rotate-90"
                    >chevron_right</span
                  >
                  <span class="material-symbols-outlined text-primary-container">{{
                    cat.icon
                  }}</span>
                  <span class="text-sm font-medium">{{ cat.name }}</span>
                </summary>
                <div class="border-outline-variant/30 mt-1 ml-10 space-y-1 border-l">
                  <a
                    v-for="child in cat.children"
                    :key="child"
                    class="text-on-surface-variant hover:text-primary block px-4 py-2 text-sm transition-colors"
                    href="#"
                  >
                    {{ child }}
                  </a>
                </div>
              </details>

              <a
                v-for="cat in categories.filter((c) => !c.children && c.id !== 'all')"
                :key="cat.id"
                class="hover:bg-surface-container-highest flex cursor-pointer items-center gap-3 rounded-xl px-4 py-2 transition-colors"
                @click="selectedCategory = cat.id"
                :class="{ 'bg-surface-container-highest': selectedCategory === cat.id }"
              >
                <span class="material-symbols-outlined text-on-surface-variant">{{
                  cat.icon
                }}</span>
                <span class="text-sm font-medium">{{ cat.name }}</span>
              </a>
            </div>
          </div>
        </nav>
      </div>
    </aside>

    <!-- Main Content Area -->
    <section class="bg-surface flex flex-1 flex-col overflow-hidden">
      <!-- Top Search & Filter Bar -->
      <header class="bg-surface-bright/80 space-y-6 px-10 py-8 backdrop-blur-xl">
        <div class="group relative max-w-4xl">
          <div class="absolute inset-y-0 left-5 flex items-center">
            <span class="material-symbols-outlined text-primary">search</span>
          </div>
          <input
            v-model="searchQuery"
            @input="performSearch"
            @keyup.enter="performSearch"
            class="bg-surface-container-lowest text-on-surface placeholder:text-outline focus:ring-primary/20 w-full rounded-2xl border-none px-14 py-4 shadow-sm transition-all focus:ring-2"
            placeholder="搜索回忆（支持全文检索、图片OCR及音频识别）..."
            type="text"
          />
          <div class="absolute inset-y-2 right-2 flex items-center">
            <button
              class="bg-primary rounded-xl px-5 py-2 text-sm font-bold text-white transition-transform active:scale-95"
              @click="performSearch"
            >
              检索
            </button>
          </div>
        </div>

        <div class="flex flex-wrap items-center gap-6">
          <div class="flex items-center gap-3">
            <span class="text-on-surface-variant text-xs font-bold">时间跨度:</span>
            <div class="bg-surface-container-low flex rounded-lg p-1">
              <button
                v-for="filter in timeFilters"
                :key="filter.value"
                class="rounded-md px-3 py-1 text-xs font-medium transition-colors"
                :class="
                  selectedTimeFilter === filter.value
                    ? 'text-primary bg-white shadow-sm'
                    : 'text-on-surface-variant hover:text-primary'
                "
                @click="
                  selectedTimeFilter = filter.value;
                  performSearch();
                "
              >
                {{ filter.label }}
              </button>
            </div>
          </div>

          <div class="flex items-center gap-3">
            <span class="text-on-surface-variant text-xs font-bold">文件类型:</span>
            <div class="flex gap-2">
              <button
                v-for="type in typeFilters"
                :key="type.value"
                class="border-outline-variant/30 hover:bg-surface-container-low flex items-center gap-1 rounded-lg border px-3 py-1 text-xs font-medium transition-colors"
                :class="{
                  'border-primary bg-primary-fixed text-primary': selectedTypeFilter.includes(
                    type.value
                  ),
                }"
                @click="
                  toggleTypeFilter(type.value);
                  performSearch();
                "
              >
                <span class="material-symbols-outlined text-[16px]">{{ type.icon }}</span>
                {{ type.label }}
              </button>
            </div>
          </div>
        </div>
      </header>

      <!-- Search Results & Grid -->
      <div class="flex-1 overflow-y-auto px-10 pb-32">
        <div class="mb-8 flex items-end justify-between">
          <div>
            <h3 class="text-on-surface text-xl font-bold">
              {{ isSearching ? '搜索中...' : '检索结果' }}
            </h3>
            <p class="text-on-surface-variant text-sm">
              {{ isSearching ? '正在检索...' : `共找到 ${filteredResults.length} 个相关记忆片段` }}
            </p>
          </div>
          <div class="flex items-center gap-2">
            <span class="text-on-surface-variant text-xs">排序方式:</span>
            <select
              class="text-primary cursor-pointer border-none bg-transparent text-xs font-bold focus:ring-0"
            >
              <option>最新上传</option>
              <option>发生时间</option>
              <option>文件大小</option>
            </select>
          </div>
        </div>

        <div
          v-if="filteredResults.length === 0"
          class="flex flex-col items-center justify-center py-20"
        >
          <span class="material-symbols-outlined text-on-surface-variant text-6xl">search_off</span>
          <p class="text-on-surface-variant mt-4 text-lg">没有找到匹配的回忆</p>
          <p class="text-on-surface-variant/60 text-sm">试试调整搜索关键词或筛选条件</p>
        </div>

        <div v-else class="grid grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-3">
          <div
            v-for="result in filteredResults"
            :key="result.id"
            class="group border-outline-variant/10 bg-surface-container-lowest relative overflow-hidden rounded-3xl border transition-all hover:-translate-y-1 hover:shadow-xl"
          >
            <div class="relative aspect-[4/3] overflow-hidden">
              <img
                v-if="result.preview"
                :alt="result.title"
                class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                :src="result.preview"
              />
              <div
                v-else
                class="bg-primary/5 flex flex-col items-center justify-center p-8 text-center"
              >
                <span class="material-symbols-outlined text-primary-container text-6xl"
                  >audio_file</span
                >
                <h4 class="mt-4 text-lg font-bold">{{ result.title }}</h4>
              </div>

              <div
                class="absolute top-4 left-4 flex items-center gap-1 rounded-full bg-white/80 px-3 py-1 backdrop-blur-md"
              >
                <span
                  class="material-symbols-outlined text-[14px]"
                  :class="{
                    'text-primary':
                      result.tags.includes('OCR已识别') || result.tags.includes('ASR已转译'),
                    'text-error': result.tags.includes('精华片段'),
                  }"
                >
                  {{
                    result.tags.includes('精华片段')
                      ? 'favorite'
                      : result.tags.includes('OCR已识别')
                        ? 'description'
                        : 'graphic_eq'
                  }}
                </span>
                <span class="text-on-surface text-[10px] font-bold uppercase">
                  {{
                    result.tags.find(
                      (t) => t.includes('OCR') || t.includes('ASR') || t.includes('精华')
                    ) || ''
                  }}
                </span>
              </div>

              <div
                class="from-on-surface/60 absolute inset-0 flex items-end bg-gradient-to-t to-transparent p-6 opacity-0 transition-opacity group-hover:opacity-100"
              >
                <button class="text-on-surface w-full rounded-xl bg-white py-2 text-sm font-bold">
                  {{
                    result.type === 'video'
                      ? '播放视频'
                      : result.type === 'audio'
                        ? '试听音频'
                        : '查看详情'
                  }}
                </button>
              </div>
            </div>

            <div class="p-6">
              <div class="mb-2 flex items-start justify-between">
                <h4 class="text-lg font-bold">{{ result.title }}</h4>
                <input
                  :checked="result.selected"
                  class="border-outline-variant text-primary focus:ring-primary cursor-pointer rounded"
                  type="checkbox"
                  @change="toggleSelection(result.id)"
                />
              </div>
              <p class="text-on-surface-variant mb-4 line-clamp-2 text-sm italic">
                {{ result.description }}
              </p>
              <div
                class="border-outline-variant/10 flex items-center justify-between border-t pt-4"
              >
                <div class="flex items-center gap-2">
                  <span class="material-symbols-outlined text-outline text-[16px]">{{
                    getTypeIcon(result.type)
                  }}</span>
                  <span class="text-on-surface-variant text-[11px] font-medium">{{
                    formatDate(result.date)
                  }}</span>
                </div>
                <span
                  class="bg-surface-container-low text-on-surface-variant rounded-md px-2 py-0.5 text-[11px]"
                >
                  {{ result.tags[0] }}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Floating Action Bar for Archiving -->
      <footer
        v-if="selectedCount > 0"
        class="fixed bottom-8 left-1/2 z-50 w-full max-w-2xl -translate-x-1/2 px-6"
      >
        <div
          class="bg-on-surface flex items-center justify-between rounded-3xl px-4 py-4 text-white shadow-2xl backdrop-blur-md"
        >
          <div class="flex items-center gap-4 px-2">
            <div
              class="bg-primary-container text-on-primary-container flex h-10 w-10 items-center justify-center rounded-xl font-bold"
            >
              {{ selectedCount }}
            </div>
            <div>
              <p class="text-sm font-bold">已选择 {{ selectedCount }} 个文件</p>
              <p class="text-[10px] opacity-60">准备进行回忆归档</p>
            </div>
          </div>
          <div class="flex items-center gap-3">
            <button
              class="flex items-center gap-2 rounded-xl border border-white/20 px-5 py-2.5 text-sm font-semibold transition-colors hover:bg-white/10"
            >
              <span class="material-symbols-outlined text-[18px]">picture_as_pdf</span>
              生成 PDF
            </button>
            <button
              class="bg-primary hover:bg-primary-container hover:text-on-primary-container flex items-center gap-2 rounded-xl px-6 py-2.5 text-sm font-bold text-white transition-all"
            >
              <span class="material-symbols-outlined text-[18px]">archive</span>
              一键归档与导出 (ZIP)
            </button>
          </div>
        </div>
      </footer>
    </section>
  </div>
</template>
