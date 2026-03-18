import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: () => import('../views/Home.vue'),
    meta: { title: '首页' }
  },
  {
    path: '/personnel',
    name: 'Personnel',
    component: () => import('../views/Personnel.vue'),
    meta: { title: '人员管理' }
  },
  {
    path: '/equipment',
    name: 'Equipment',
    component: () => import('../views/Equipment.vue'),
    meta: { title: '设备管理' }
  },
  {
    path: '/material',
    name: 'Material',
    component: () => import('../views/Material.vue'),
    meta: { title: '材料管理' }
  },
  {
    path: '/process',
    name: 'Process',
    component: () => import('../views/Process.vue'),
    meta: { title: '工艺管理' }
  },
  {
    path: '/energy',
    name: 'Energy',
    component: () => import('../views/Energy.vue'),
    meta: { title: '环境管理' }
  },
  {
    path: '/analysis',
    name: 'Analysis',
    component: () => import('../views/Analysis.vue'),
    meta: { title: '数据分析与建议' }
  },
  {
    path: '/suggestion',
    name: 'Suggestion',
    component: () => import('../views/Suggestion.vue'),
    meta: { title: '优化建议' }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.beforeEach((to) => {
  document.title = `${to.meta.title} - AI工厂`
})

export default router
