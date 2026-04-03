import { createRouter, createWebHistory } from 'vue-router';

const routes = [
  {
    path: '/',
    redirect: '/treasure-box',
  },
  {
    path: '/home',
    name: 'Home',
    component: () => import('../views/HomePage.vue'),
    meta: { title: '首页' },
  },
  {
    path: '/treasure-box',
    name: 'TreasureBox',
    component: () => import('../views/TreasureBoxPage.vue'),
    meta: { title: '时光宝盒' },
  },
  {
    path: '/capsule',
    name: 'Capsule',
    component: () => import('../views/CapsulePage.vue'),
    meta: { title: '时光胶囊' },
  },
  {
    path: '/index',
    name: 'Index',
    component: () => import('../views/IndexPage.vue'),
    meta: { title: '时光索引' },
  },
  {
    path: '/gallery',
    name: 'Gallery',
    component: () => import('../views/GalleryPage.vue'),
    meta: { title: '时光影廊' },
  },
  {
    path: '/voice',
    name: 'Voice',
    component: () => import('../views/VoicePage.vue'),
    meta: { title: '时光留声' },
  },
  {
    path: '/settings',
    name: 'Settings',
    component: () => import('../views/SettingsPage.vue'),
    meta: { title: '设置' },
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

router.beforeEach((to, from, next) => {
  const title = to.meta.title;
  document.title = title ? `时光忆栈 | ${title}` : '时光忆栈 | 登录与注册';
  next();
});

export default router;
