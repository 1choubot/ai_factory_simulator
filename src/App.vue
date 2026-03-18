<script setup>
import { useRoute, useRouter } from 'vue-router'
import { computed } from 'vue'

const route = useRoute()
const router = useRouter()

const menuItems = [
  { path: '/', icon: 'HomeFilled', label: '系统首页' },
  { path: '/personnel', icon: 'User', label: '人员管理' },
  { path: '/equipment', icon: 'Monitor', label: '设备管理' },
  { path: '/material', icon: 'Box', label: '材料管理' },
  { path: '/process', icon: 'SetUp', label: '工艺管理' },
  { path: '/energy', icon: 'OfficeBuilding', label: '环境管理' },
  { path: '/analysis', icon: 'DataAnalysis', label: '数据分析' },
  { path: '/suggestion', icon: 'Lightning', label: '优化建议' }
]

const activeMenu = computed(() => route.path)

function handleMenuSelect(path) {
  router.push(path)
}
</script>

<template>
  <div class="app-layout">
    <aside class="sidebar">
      <div class="sidebar-header">
        <div class="logo-icon">
          <span>AI</span>
          <div class="logo-glow"></div>
        </div>
        <span class="logo-text">工厂</span>
      </div>
      <nav class="sidebar-nav">
        <div
          v-for="item in menuItems"
          :key="item.path"
          class="nav-item"
          :class="{ active: activeMenu === item.path }"
          @click="handleMenuSelect(item.path)"
        >
          <div class="nav-indicator"></div>
          <el-icon :size="18"><component :is="item.icon" /></el-icon>
          <span>{{ item.label }}</span>
        </div>
      </nav>
      <div class="sidebar-footer">
        <div class="footer-line"></div>
        <span class="version">v1.0.0</span>
      </div>
    </aside>

    <main class="main-content">
      <router-view v-slot="{ Component }">
        <transition name="page" mode="out-in">
          <component :is="Component" />
        </transition>
      </router-view>
    </main>
  </div>
</template>

<style scoped>
.app-layout {
  display: flex;
  min-height: 100vh;
}

.sidebar {
  width: 220px;
  background: rgba(4, 10, 18, 0.97);
  backdrop-filter: blur(30px);
  border-right: 1px solid rgba(0, 240, 255, 0.1);
  display: flex;
  flex-direction: column;
  position: fixed;
  top: 0;
  left: 0;
  bottom: 0;
  z-index: 100;
}

.sidebar-header {
  padding: 24px 20px;
  display: flex;
  align-items: center;
  gap: 12px;
  border-bottom: 1px solid rgba(0, 240, 255, 0.08);
}

.logo-icon {
  width: 38px;
  height: 38px;
  background: linear-gradient(135deg, #00F0FF, #007aff);
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 800;
  font-size: 14px;
  color: #fff;
  position: relative;
  box-shadow: 0 0 20px rgba(0, 240, 255, 0.3);
}

.logo-glow {
  position: absolute;
  inset: -4px;
  border-radius: 14px;
  background: rgba(0, 240, 255, 0.12);
  animation: breathe 3s ease infinite;
  pointer-events: none;
}

.logo-text {
  font-size: 17px;
  font-weight: 600;
  color: var(--text-primary);
  letter-spacing: 0.5px;
}

.sidebar-nav {
  flex: 1;
  padding: 16px 10px;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.nav-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 11px 14px;
  border-radius: 8px;
  cursor: pointer;
  color: var(--text-secondary);
  transition: all 0.25s ease;
  font-size: 13.5px;
  position: relative;
}

.nav-indicator {
  position: absolute;
  left: 0;
  top: 50%;
  transform: translateY(-50%);
  width: 3px;
  height: 0;
  background: var(--cyan);
  border-radius: 0 2px 2px 0;
  transition: height 0.25s ease;
  box-shadow: 0 0 8px var(--cyan-glow);
}

.nav-item:hover {
  background: rgba(0, 240, 255, 0.05);
  color: var(--text-primary);
}

.nav-item.active {
  background: rgba(0, 240, 255, 0.08);
  color: var(--cyan);
  font-weight: 500;
}

.nav-item.active .nav-indicator {
  height: 20px;
}

.sidebar-footer {
  padding: 16px 20px;
  text-align: center;
}

.footer-line {
  height: 1px;
  background: linear-gradient(90deg, transparent, rgba(0, 240, 255, 0.15), transparent);
  margin-bottom: 12px;
}

.version {
  font-size: 11px;
  color: var(--text-secondary);
  opacity: 0.4;
}

.main-content {
  flex: 1;
  margin-left: 220px;
  padding: 28px 32px;
  min-height: 100vh;
  background:
    radial-gradient(ellipse at 30% 0%, rgba(0, 240, 255, 0.04) 0%, transparent 50%),
    radial-gradient(ellipse at 70% 100%, rgba(0, 240, 255, 0.03) 0%, transparent 50%),
    var(--bg-dark);
}

.page-enter-active,
.page-leave-active {
  transition: all 0.3s ease;
}

.page-enter-from {
  opacity: 0;
  transform: translateY(10px);
}

.page-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}
</style>
