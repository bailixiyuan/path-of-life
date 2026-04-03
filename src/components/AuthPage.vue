<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';

const emit = defineEmits(['login-success']);
const router = useRouter();

const activeTab = ref('email');
const showPassword = ref(false);
const showModal = ref(false);

const toggleTab = (tab) => {
  activeTab.value = tab;
};

const togglePassword = () => {
  showPassword.value = !showPassword.value;
};

const handleSubmit = (e) => {
  e.preventDefault();
  showModal.value = true;
};

const closeModal = () => {
  showModal.value = false;
  emit('login-success');
};

const handleJoin = () => {
  emit('login-success');
  router.push('/treasure-box');
};

const handleCreate = () => {
  emit('login-success');
  router.push('/treasure-box');
};
</script>

<template>
  <!-- Full Page Background Container -->
  <div class="absolute inset-0 z-0">
    <!-- Background Image -->
    <img
      alt="Warm indoor setting"
      class="h-full w-full object-cover opacity-10"
      src="/images/auth-bg.jpg"
    />
    <!-- Gradient Overlay -->
    <div
      class="from-surface via-surface/80 to-secondary-container/20 absolute inset-0 bg-gradient-to-br"
    ></div>
  </div>

  <!-- Main Content -->
  <div class="relative z-10 flex min-h-screen items-center justify-center">
    <!-- Main Content Container -->
    <main class="grid w-full max-w-[1200px] items-center gap-12 md:grid-cols-2">
      <!-- Left Side: Brand Story (Visible on Desktop) -->
      <div class="hidden flex-col gap-8 pr-12 md:flex">
        <header>
          <h1 class="font-headline text-primary mb-4 text-5xl font-extrabold tracking-tight">
            时光忆栈
          </h1>
          <p class="font-headline text-secondary text-xl font-medium tracking-wide">
            Time Memory Inn
          </p>
        </header>
        <div class="space-y-6">
          <h2 class="font-headline text-on-surface text-3xl leading-tight font-semibold">
            记录每一个细碎的温暖，<br />珍藏属于家庭的永恒记忆。
          </h2>
          <div class="flex items-center gap-4 py-4">
            <div class="flex -space-x-4">
              <img
                alt="User avatar"
                class="ring-surface h-12 w-12 rounded-full ring-4"
                src="/images/auth-1.jpg"
              />
              <img
                alt="User avatar"
                class="ring-surface h-12 w-12 rounded-full ring-4"
                src="/images/auth-2.jpg"
              />
              <img
                alt="User avatar"
                class="ring-surface h-12 w-12 rounded-full ring-4"
                src="/images/auth-3.jpg"
              />
            </div>
            <p class="text-on-surface-variant text-sm font-medium">
              加入 2,000+ 家庭，共同续写时光。
            </p>
          </div>
        </div>
        <div class="bg-surface-container-low border-outline-variant/10 rounded-3xl border p-6">
          <p class="text-on-secondary-container leading-relaxed italic">
            "家不仅仅是一个地方，更是一种记忆的延续。在时光忆栈，我们为每个家庭建立一个私密的数字策展室。"
          </p>
        </div>
      </div>

      <!-- Right Side: Auth Card -->
      <div class="flex justify-center md:justify-start">
        <div
          class="glass-panel shadow-on-surface/5 w-full max-w-md rounded-3xl border border-white/40 p-8 shadow-xl md:p-10"
        >
          <!-- Logo for Mobile -->
          <div class="mb-8 flex justify-center md:hidden">
            <span class="font-headline text-primary text-3xl font-extrabold tracking-tight"
              >时光忆栈</span
            >
          </div>

          <!-- Tabs -->
          <div class="border-outline-variant/20 relative mb-8 flex gap-8 border-b">
            <button
              @click="toggleTab('email')"
              :class="
                activeTab === 'email'
                  ? 'auth-tab-active'
                  : 'text-on-surface-variant font-label hover:text-primary relative pb-3 text-sm tracking-wide transition-all'
              "
              class="font-label pb-3 text-sm tracking-wide transition-all"
            >
              邮箱登录
            </button>
            <button
              @click="toggleTab('phone')"
              :class="
                activeTab === 'phone'
                  ? 'auth-tab-active'
                  : 'text-on-surface-variant font-label hover:text-primary relative pb-3 text-sm tracking-wide transition-all'
              "
              class="font-label pb-3 text-sm tracking-wide transition-all"
            >
              手机号登录
            </button>
          </div>

          <!-- Email Login Form -->
          <form v-if="activeTab === 'email'" @submit="handleSubmit" class="space-y-5">
            <div class="space-y-2">
              <label
                class="font-label text-on-surface-variant ml-1 block text-xs tracking-widest uppercase"
                >电子邮箱</label
              >
              <div class="relative">
                <span
                  class="material-symbols-outlined text-outline absolute top-1/2 left-4 -translate-y-1/2 text-lg"
                  >mail</span
                >
                <input
                  class="bg-surface-container-lowest ring-outline-variant/30 focus:ring-primary placeholder:text-outline/50 w-full rounded-xl border-none py-3.5 pr-4 pl-12 ring-1 transition-all outline-none focus:ring-2"
                  placeholder="hello@example.com"
                  type="email"
                />
              </div>
            </div>
            <div class="space-y-2">
              <div class="flex items-center justify-between px-1">
                <label
                  class="font-label text-on-surface-variant block text-xs tracking-widest uppercase"
                  >访问密码</label
                >
                <a class="font-label text-primary text-xs transition-all hover:underline" href="#"
                  >忘记密码？</a
                >
              </div>
              <div class="relative">
                <span
                  class="material-symbols-outlined text-outline absolute top-1/2 left-4 -translate-y-1/2 text-lg"
                  >lock</span
                >
                <input
                  :class="showPassword ? '' : 'placeholder:text-[#73777e]/50'"
                  class="bg-surface-container-lowest ring-outline-variant/30 focus:ring-primary w-full rounded-xl border-none py-3.5 pr-12 pl-12 ring-1 transition-all outline-none focus:ring-2"
                  :placeholder="showPassword ? '' : '••••••••'"
                  :type="showPassword ? 'text' : 'password'"
                />
                <button
                  @click="togglePassword"
                  class="text-outline/60 hover:text-outline absolute top-1/2 right-4 -translate-y-1/2 transition-colors"
                  type="button"
                >
                  <span class="material-symbols-outlined text-lg">{{
                    showPassword ? 'visibility_off' : 'visibility'
                  }}</span>
                </button>
              </div>
            </div>
            <div class="pt-2">
              <button
                class="from-primary to-primary-container text-on-primary font-headline shadow-primary/20 w-full rounded-xl bg-gradient-to-r py-4 font-bold shadow-lg transition-all hover:scale-[1.02] active:scale-[0.98]"
                type="submit"
              >
                登 录
              </button>
            </div>
            <div class="pt-4 text-center">
              <p class="text-on-surface-variant font-label text-sm">
                还没有账号？ <a class="text-primary font-bold hover:underline" href="#">立即注册</a>
              </p>
            </div>
          </form>

          <!-- Phone Login Form -->
          <form v-else class="space-y-5">
            <div class="space-y-2">
              <label
                class="font-label text-on-surface-variant ml-1 block text-xs tracking-widest uppercase"
                >手机号码</label
              >
              <div class="relative">
                <span
                  class="material-symbols-outlined text-outline absolute top-1/2 left-4 -translate-y-1/2 text-lg"
                  >smartphone</span
                >
                <input
                  class="bg-surface-container-lowest ring-outline-variant/30 focus:ring-primary w-full rounded-xl border-none py-3.5 pr-4 pl-12 ring-1 transition-all outline-none focus:ring-2"
                  placeholder="138 0000 0000"
                  type="tel"
                />
              </div>
            </div>
            <div class="space-y-2">
              <label
                class="font-label text-on-surface-variant ml-1 block text-xs tracking-widest uppercase"
                >图形验证</label
              >
              <div class="flex gap-3">
                <div class="relative flex-grow">
                  <span
                    class="material-symbols-outlined text-outline absolute top-1/2 left-4 -translate-y-1/2 text-lg"
                    >verified_user</span
                  >
                  <input
                    class="bg-surface-container-lowest ring-outline-variant/30 focus:ring-primary w-full rounded-xl border-none py-3.5 pr-4 pl-12 ring-1 transition-all outline-none focus:ring-2"
                    placeholder="输入图形码"
                    type="text"
                  />
                </div>
                <div
                  class="bg-surface-container border-outline-variant/20 flex h-[52px] w-28 items-center justify-center overflow-hidden rounded-xl border"
                >
                  <img alt="Captcha" class="scale-150 opacity-70" src="/images/auth-captcha.jpg" />
                </div>
              </div>
            </div>
            <div class="space-y-2">
              <label
                class="font-label text-on-surface-variant ml-1 block text-xs tracking-widest uppercase"
                >验证码</label
              >
              <div class="flex gap-3">
                <div class="relative flex-grow">
                  <span
                    class="material-symbols-outlined text-outline absolute top-1/2 left-4 -translate-y-1/2 text-lg"
                    >sms</span
                  >
                  <input
                    class="bg-surface-container-lowest ring-outline-variant/30 focus:ring-primary w-full rounded-xl border-none py-3.5 pr-4 pl-12 ring-1 transition-all outline-none focus:ring-2"
                    placeholder="6位验证码"
                    type="text"
                  />
                </div>
                <button
                  class="text-primary bg-primary-fixed hover:bg-primary-fixed-dim rounded-xl px-4 text-xs font-bold whitespace-nowrap transition-colors"
                  type="button"
                >
                  发送验证码
                </button>
              </div>
            </div>
            <button
              class="from-primary to-primary-container text-on-primary font-headline shadow-primary/20 w-full rounded-xl bg-gradient-to-r py-4 font-bold shadow-lg transition-all hover:scale-[1.02]"
              type="submit"
            >
              登 录 / 注 册
            </button>
          </form>

          <!-- Social Login Divider -->
          <div class="my-8 flex items-center gap-4">
            <div class="bg-outline-variant/20 h-px flex-grow"></div>
            <span class="font-label text-outline/60 text-[10px] tracking-[0.2em] uppercase"
              >其他方式登录</span
            >
            <div class="bg-outline-variant/20 h-px flex-grow"></div>
          </div>

          <!-- Social Icons -->
          <div class="flex justify-center gap-6">
            <button
              class="bg-surface-container-low border-outline-variant/10 text-on-surface-variant hover:text-primary hover:bg-surface-container flex h-12 w-12 items-center justify-center rounded-full border transition-all hover:shadow-md"
            >
              <svg class="h-6 w-6 fill-current" viewBox="0 0 24 24">
                <path
                  d="M12 0C5.373 0 0 5.373 0 12c0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 21.795 24 17.298 24 12c0-6.627-5.373-12-12-12"
                ></path>
              </svg>
            </button>
            <button
              class="bg-surface-container-low border-outline-variant/10 text-on-surface-variant hover:text-primary hover:bg-surface-container flex h-12 w-12 items-center justify-center rounded-full border transition-all hover:shadow-md"
            >
              <svg class="h-6 w-6 fill-current" viewBox="0 0 24 24">
                <path
                  d="M12.48 10.92v3.28h7.84c-.24 1.84-.908 3.152-1.928 4.176-1.228 1.228-3.14 2.568-6.752 2.568-5.432 0-9.696-4.408-9.696-9.84s4.264-9.84 9.696-9.84c2.936 0 5.152 1.156 6.704 2.612l2.304-2.304C18.664 1.488 15.904 0 12.48 0 5.688 0 0 5.688 0 12.48s5.688 12.48 12.48 12.48c3.672 0 6.44-1.208 8.616-3.48 2.24-2.24 2.944-5.392 2.944-7.904 0-.768-.064-1.488-.184-2.184h-11.376z"
                ></path>
              </svg>
            </button>
            <button
              class="bg-surface-container-low border-outline-variant/10 text-on-surface-variant hover:text-primary hover:bg-surface-container flex h-12 w-12 items-center justify-center rounded-full border transition-all hover:shadow-md"
            >
              <span class="material-symbols-outlined text-2xl">chat_bubble</span>
            </button>
          </div>
        </div>
      </div>
    </main>
  </div>

  <!-- Post-Registration Modal -->
  <div
    v-if="showModal"
    class="bg-on-background/20 fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-sm transition-opacity duration-300"
    @click.self="closeModal"
  >
    <div
      class="bg-surface w-full max-w-lg scale-100 rounded-3xl p-8 shadow-2xl transition-transform duration-300"
    >
      <div class="mb-8 text-center">
        <div
          class="bg-tertiary-container/20 mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full"
        >
          <span
            class="material-symbols-outlined text-tertiary text-4xl"
            style="font-variation-settings: 'FILL' 1"
            >check_circle</span
          >
        </div>
        <h3 class="font-headline text-on-surface text-2xl font-bold">注册成功！</h3>
        <p class="text-on-surface-variant mt-2">欢迎来到时光忆栈，现在请开启您的家族记忆之旅。</p>
      </div>
      <div class="grid gap-4">
        <!-- Option 1: Join Existing -->
        <div
          class="group bg-surface-container-lowest hover:border-primary-container rounded-2xl border-2 border-transparent p-6 text-left shadow-sm transition-all"
        >
          <div class="flex items-center gap-4">
            <div
              class="bg-primary/10 text-primary group-hover:bg-primary group-hover:text-on-primary flex h-12 w-12 items-center justify-center rounded-xl transition-colors"
            >
              <span class="material-symbols-outlined">group_add</span>
            </div>
            <div>
              <p class="font-headline text-on-surface font-bold">加入已有的时光忆栈</p>
              <p class="text-on-surface-variant mt-1 text-xs">通过输入"家庭号"寻找您的家人</p>
            </div>
          </div>
          <div class="mt-4">
            <input
              class="bg-surface-container-low ring-outline-variant/30 focus:ring-primary w-full rounded-xl border-none px-4 py-3 text-sm ring-1 outline-none focus:ring-2"
              placeholder="输入家庭号 (例如: #HOME1234)"
              type="text"
            />
          </div>
          <button
            @click="handleJoin"
            class="bg-primary text-on-primary mt-3 w-full rounded-lg py-2 text-sm font-bold"
          >
            立即加入
          </button>
        </div>

        <!-- Option 2: Create New -->
        <div
          class="group bg-surface-container-lowest hover:border-primary-container cursor-pointer rounded-2xl border-2 border-transparent p-6 text-left shadow-sm transition-all"
        >
          <div class="flex items-center gap-4">
            <div
              class="bg-secondary/10 text-secondary group-hover:bg-secondary group-hover:text-on-primary flex h-12 w-12 items-center justify-center rounded-xl transition-colors"
            >
              <span class="material-symbols-outlined">add_home</span>
            </div>
            <div>
              <p class="font-headline text-on-surface font-bold">创建新时光忆栈</p>
              <p class="text-on-surface-variant mt-1 text-xs">
                作为首位栈主，开启属于您家族的新篇章
              </p>
            </div>
          </div>
        </div>
      </div>
      <div class="mt-8 text-center">
        <button
          @click="closeModal"
          class="font-label text-outline hover:text-primary text-sm transition-colors"
        >
          稍后再说，先去随便逛逛
        </button>
      </div>
    </div>
  </div>

  <!-- Background Elements (Floating Blobs) -->
  <div
    class="bg-primary-container/20 absolute -top-24 -left-24 z-0 h-96 w-96 rounded-full blur-[100px]"
  ></div>
  <div
    class="bg-secondary-container/30 absolute -right-24 -bottom-24 z-0 h-96 w-96 rounded-full blur-[100px]"
  ></div>
</template>

<style scoped></style>
