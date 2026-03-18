<script setup>
import { useFactoryStore } from '../stores/factory'
import { useRouter } from 'vue-router'
import { computed, onMounted, ref, watch } from 'vue'
import * as echarts from 'echarts'

const store = useFactoryStore()
const router = useRouter()

const radarChartRef = ref(null)
let radarChart = null

const moduleScores = computed(() => {
  const avg = obj => Math.round(Object.values(obj).reduce((a, b) => a + b, 0) / Object.values(obj).length)
  return [
    { name: '人', score: avg(store.personnel), color: '#4facfe' },
    { name: '机', score: avg(store.equipment), color: '#4facfe' },
    { name: '料', score: avg(store.material), color: '#43e97b' },
    { name: '法', score: avg(store.process), color: '#a18cd1' },
    { name: '环', score: avg(store.environment), color: '#f5a623' }
  ]
})

function updateRadarChart() {
  if (!radarChart) return
  const scores = moduleScores.value
  radarChart.setOption({
    backgroundColor: 'transparent',
    radar: {
      indicator: scores.map(s => ({ name: s.name, max: 100 })),
      shape: 'polygon',
      splitNumber: 4,
      axisName: { color: '#8fa4c4', fontSize: 13 },
      splitLine: { lineStyle: { color: 'rgba(79,172,254,0.15)' } },
      splitArea: { areaStyle: { color: ['rgba(79,172,254,0.02)', 'rgba(79,172,254,0.05)'] } },
      axisLine: { lineStyle: { color: 'rgba(79,172,254,0.2)' } }
    },
    series: [{
      type: 'radar',
      data: [{
        value: scores.map(s => s.score),
        name: '当前水平',
        areaStyle: { color: 'rgba(79,172,254,0.15)' },
        lineStyle: { color: '#4facfe', width: 2 },
        itemStyle: { color: '#4facfe' }
      }]
    }]
  })
}

onMounted(() => {
  if (radarChartRef.value) {
    radarChart = echarts.init(radarChartRef.value)
    updateRadarChart()
  }
  window.addEventListener('resize', () => {
    radarChart?.resize()
  })
})

watch([moduleScores], () => {
  updateRadarChart()
}, { deep: true })

const indicators = [
  { key: 'workEfficiency', label: '工作效率', icon: 'Promotion', trend: 'up', unit: '%' },
  { key: 'operationCost', label: '作业成本', icon: 'Coin', trend: 'down', unit: '%' },
  { key: 'laborIntensity', label: '人工强度', icon: 'TrendCharts', trend: 'down', unit: '%' },
  { key: 'completionQuality', label: '完成质量', icon: 'CircleCheck', trend: 'up', unit: '%' }
]

const modules = [
  { path: '/personnel', label: '人', icon: 'User', desc: '技能培训、工作经验、工时、节拍与精神状态' },
  { path: '/equipment', label: '机', icon: 'Monitor', desc: '使用年限、保养检修、超期服役与操作规范' },
  { path: '/material', label: '料', icon: 'Box', desc: '入厂检验、规范标准、库存、储存与保质期管控' },
  { path: '/process', label: '法', icon: 'SetUp', desc: '工艺方法完备性、审核、合理性与过程符合度' },
  { path: '/energy', label: '环', icon: 'OfficeBuilding', desc: '温湿度、防爆防腐、噪音控制与场地布局' }
]

function getValue(key) {
  return store[key]
}

function getBarColor(value, trend) {
  if (trend === 'up') return value >= 70 ? 'var(--accent-green)' : value >= 50 ? 'var(--accent-gold)' : 'var(--accent-red)'
  return value <= 30 ? 'var(--accent-green)' : value <= 50 ? 'var(--accent-gold)' : 'var(--accent-red)'
}

function getStatus(value, trend) {
  if (trend === 'up') {
    // 越高越好：效率、质量
    if (value >= 80) return { text: '↑ 5.2%', type: 'good' }
    if (value >= 60) return { text: '↑ 2.1%', type: 'normal' }
    if (value >= 40) return { text: '↓ 1.5%', type: 'warn' }
    return { text: '↓ 4.3%', type: 'bad' }
  }
  // 越低越好：成本、强度
  if (value <= 30) return { text: '↓ 3.8%', type: 'good' }
  if (value <= 50) return { text: '↓ 1.2%', type: 'normal' }
  if (value <= 70) return { text: '↑ 2.4%', type: 'warn' }
  return { text: '↑ 5.5%', type: 'bad' }
}

function navigateTo(path) {
  router.push(path)
}
</script>

<template>
  <div class="home">
    <!-- ===== 标题 ===== -->
    <header class="hero">
      <h1>AI <span>智能制造分析系统</span></h1>
    </header>

    <!-- ===== 顶部：四大指标卡片 ===== -->
    <section class="kpi-section">
      <div class="kpi-grid">
        <div
          v-for="(ind, idx) in indicators"
          :key="ind.key"
          class="kpi-card glass-card"
          :style="{ animationDelay: `${idx * 0.08}s` }"
        >
          <!-- 卡片顶部：图标 + 趋势 -->
          <div class="kpi-top">
            <div class="kpi-icon">
              <el-icon :size="22"><component :is="ind.icon" /></el-icon>
            </div>
            <span class="kpi-trend" :class="getStatus(getValue(ind.key), ind.trend).type">
              {{ getStatus(getValue(ind.key), ind.trend).text }}
            </span>
          </div>
          <!-- 数值 -->
          <div class="kpi-body">
            <span class="kpi-label">{{ ind.label }}</span>
            <span class="kpi-value">
              {{ getValue(ind.key) }}<small>{{ ind.unit }}</small>
            </span>
          </div>
          <!-- 进度条 -->
          <div class="kpi-bar-track">
            <div
              class="kpi-bar-fill"
              :style="{
                width: `${getValue(ind.key)}%`,
                background: `linear-gradient(90deg, ${getBarColor(getValue(ind.key), ind.trend)}, var(--cyan))`
              }"
            >
              <div class="bar-glow"></div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ===== 中央：AI 引擎 ===== -->
    <section class="engine-section">
      <!-- 数据流线 - 上 (动态SVG曲线) -->
      <svg class="flow-svg flow-up" preserveAspectRatio="none" viewBox="0 0 1000 100">
        <!-- 基础弱光连线 -->
        <path v-for="(pos, i) in [125, 375, 625, 875]" :key="'line-u'+i"
              :d="`M ${pos} 0 C ${pos} 60, 500 40, 500 100`" class="svg-line" pathLength="100" vector-effect="non-scaling-stroke" />
        <!-- 光效流动线 -->
        <path v-for="(pos, i) in [125, 375, 625, 875]" :key="'flow-u'+i"
              :d="`M ${pos} 0 C ${pos} 60, 500 40, 500 100`" class="svg-flow" pathLength="100" vector-effect="non-scaling-stroke"
              :style="{ animationDelay: `${i * 0.3}s` }" />
      </svg>

      <div class="engine-layout-wrapper">
        <div class="radar-container glass-card">
          <div ref="radarChartRef" class="radar-chart"></div>
        </div>

        <div class="engine-core">
          <!-- 多层光环 -->
          <div class="ring ring-1"></div>
          <div class="ring ring-2"></div>
          <div class="ring ring-3"></div>
          <div class="ring-pulse ring-pulse-1"></div>
          <div class="ring-pulse ring-pulse-2"></div>
          <div class="ring-pulse ring-pulse-3"></div>

          <!-- 轨道粒子点 -->
          <div class="orbit orbit-1">
            <div class="orbit-dot"></div>
          </div>
          <div class="orbit orbit-2">
            <div class="orbit-dot"></div>
          </div>

          <!-- 核心芯片 -->
          <div class="chip">
            <div class="chip-inner">
              <span class="chip-ai">AI</span>
              <span class="chip-label">智能决策引擎</span>
            </div>
            <div class="chip-breathe"></div>
          </div>

          <!-- 综合得分 -->
          <div class="score-badge">
            <span class="score-text">综合得分</span>
            <span class="score-num">{{ store.overallScore }}</span>
          </div>
        </div>
      </div>

      <!-- 数据流线 - 下 (动态SVG曲线) -->
      <svg class="flow-svg flow-down" preserveAspectRatio="none" viewBox="0 0 1000 100">
        <!-- 基础弱光连线，由下方的模块中心向中间AI引擎汇聚 -->
        <path v-for="(pos, i) in [100, 300, 500, 700, 900]" :key="'line-d'+i"
              :d="`M ${pos} 100 C ${pos} 40, 500 60, 500 0`" class="svg-line" pathLength="100" vector-effect="non-scaling-stroke" />
        <!-- 光效流动线 -->
        <path v-for="(pos, i) in [100, 300, 500, 700, 900]" :key="'flow-d'+i"
              :d="`M ${pos} 100 C ${pos} 40, 500 60, 500 0`" class="svg-flow" pathLength="100" vector-effect="non-scaling-stroke"
              :style="{ animationDelay: `${i * 0.3}s` }" />
      </svg>
    </section>

    <!-- ===== 底部：五大模块长条卡片 ===== -->
    <section class="modules-section">
      <div class="modules-list">
        <div
          v-for="(mod, idx) in modules"
          :key="mod.path"
          class="module-bar glass-card"
          :style="{ animationDelay: `${idx * 0.06}s` }"
          @click="navigateTo(mod.path)"
        >
          <div class="module-left">
            <div class="module-icon">
              <el-icon :size="24"><component :is="mod.icon" /></el-icon>
            </div>
            <div class="module-info">
              <div class="module-name-row">
                <span class="module-name">{{ mod.label }}</span>
              </div>
              <span class="module-desc">{{ mod.desc }}</span>
            </div>
          </div>
          <div class="module-right">
            <span class="module-enter">进入配置</span>
            <el-icon :size="16"><ArrowRight /></el-icon>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.home {
  max-width: 1400px;
  margin: 0 auto;
}

/* ===== Hero ===== */
.hero {
  text-align: center;
  padding: 8px 0 20px;
  animation: fadeInUp 0.5s ease;
}

.hero h1 {
  font-size: 28px;
  font-weight: 800;
  color: var(--text-primary);
  letter-spacing: 2px;
  text-shadow: 0 0 16px rgba(0, 240, 255, 0.1);
}

.hero h1 span {
  background: linear-gradient(90deg, var(--cyan), #007aff);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  filter: drop-shadow(0 0 8px rgba(0, 240, 255, 0.3));
}

.hero p {
  margin-top: 8px;
  font-size: 13px;
  color: var(--text-secondary);
  letter-spacing: 2px;
}

/* ===== KPI 卡片 ===== */
.kpi-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 14px;
}

.kpi-card {
  padding: 14px 20px 14px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  animation: fadeInUp 0.6s ease both;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.05);
}

.kpi-card:hover {
  transform: translateY(-4px);
  border-color: rgba(0, 240, 255, 0.3);
  box-shadow: 0 8px 24px rgba(0, 240, 255, 0.1), inset 0 1px 0 rgba(255, 255, 255, 0.1);
}

.kpi-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.kpi-icon {
  width: 38px;
  height: 38px;
  border-radius: 10px;
  background: rgba(0, 240, 255, 0.08);
  border: 1px solid rgba(0, 240, 255, 0.2);
  color: var(--cyan);
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: inset 0 0 10px rgba(0, 240, 255, 0.05);
}

.kpi-trend {
  font-size: 11px;
  display: flex;
  align-items: center;
  gap: 3px;
  padding: 4px 10px;
  border-radius: 20px;
  font-weight: 600;
  border: 1px solid transparent;
}

.kpi-trend.good {
  color: var(--accent-green);
  background: rgba(0, 255, 163, 0.1);
  border-color: rgba(0, 255, 163, 0.25);
  box-shadow: 0 0 12px rgba(0, 255, 163, 0.15);
}

.kpi-trend.normal {
  color: var(--cyan);
  background: rgba(0, 240, 255, 0.1);
  border-color: rgba(0, 240, 255, 0.25);
  box-shadow: 0 0 12px rgba(0, 240, 255, 0.15);
}

.kpi-trend.warn {
  color: var(--accent-gold);
  background: rgba(255, 200, 0, 0.1);
  border-color: rgba(255, 200, 0, 0.25);
  box-shadow: 0 0 12px rgba(255, 200, 0, 0.15);
}

.kpi-trend.bad {
  color: var(--accent-red);
  background: rgba(255, 80, 80, 0.1);
  border-color: rgba(255, 80, 80, 0.25);
  box-shadow: 0 0 12px rgba(255, 80, 80, 0.15);
}

.kpi-body {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
}

.kpi-label {
  font-size: 14px;
  color: var(--text-secondary);
  font-weight: 500;
}

.kpi-value {
  font-size: 28px;
  font-weight: 800;
  color: #ffffff;
  text-shadow: 0 0 16px var(--cyan-glow);
  letter-spacing: 1px;
  font-family: 'Din', 'Orbitron', -apple-system, sans-serif;
  font-variant-numeric: tabular-nums;
}

.kpi-value small {
  font-size: 14px;
  font-weight: 600;
  opacity: 0.7;
  margin-left: 2px;
}

/* 进度条 */
.kpi-bar-track {
  height: 4px;
  background: rgba(0, 240, 255, 0.06);
  border-radius: 2px;
  overflow: hidden;
  box-shadow: inset 0 1px 2px rgba(0, 0, 0, 0.3);
}

.kpi-bar-fill {
  height: 100%;
  border-radius: 2px;
  transition: width 0.8s cubic-bezier(0.4, 0, 0.2, 1);
  position: relative;
  box-shadow: 0 0 10px rgba(0, 240, 255, 0.3);
}

.bar-glow {
  position: absolute;
  right: 0;
  top: 50%;
  transform: translateY(-50%);
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #ffffff;
  box-shadow: 0 0 8px 2px var(--cyan), 0 0 16px 4px var(--cyan-glow);
  opacity: 1;
}

/* ===== 中央引擎 ===== */
.engine-section {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 5px 0;
  position: relative;
}

.flow-svg {
  width: 100%;
  height: 90px;
  display: block;
  overflow: visible;
  opacity: 0.8;
  flex-shrink: 0;
}

.svg-line {
  fill: none;
  stroke: rgba(0, 240, 255, 0.15);
  stroke-width: 1.5;
  transition: all 0.3s ease;
}

.svg-flow {
  fill: none;
  stroke: var(--cyan);
  stroke-width: 2.5;
  stroke-linecap: round;
  filter: drop-shadow(0 0 6px var(--cyan));
  stroke-dasharray: 15 100;
  stroke-dashoffset: 115;
  animation: svgFlowAnim 2.5s linear infinite;
}

@keyframes svgFlowAnim {
  0% { stroke-dashoffset: 115; }
  100% { stroke-dashoffset: 0; }
}

.engine-layout-wrapper {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  position: relative;
  min-height: 280px;
}

.radar-container {
  position: absolute;
  left: 8%;
  width: 320px;
  height: 280px;
  padding: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 10;
  border-radius: 12px;
}

.radar-chart {
  width: 100%;
  height: 100%;
}

.engine-core {
  position: relative;
  width: 220px;
  height: 220px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 4px 0;
}

/* 静态光环 */
.ring {
  position: absolute;
  top: 50%;
  left: 50%;
  border-radius: 50%;
  border: 1px solid;
  pointer-events: none;
}

.ring-1 {
  width: 130px;
  height: 130px;
  transform: translate(-50%, -50%);
  border-color: rgba(0, 240, 255, 0.25);
  box-shadow: 0 0 15px rgba(0, 240, 255, 0.08), inset 0 0 15px rgba(0, 240, 255, 0.05);
}

.ring-2 {
  width: 170px;
  height: 170px;
  transform: translate(-50%, -50%);
  border-color: rgba(0, 240, 255, 0.12);
  border-style: dashed;
  animation: ringRotate 30s linear infinite;
}

.ring-3 {
  width: 215px;
  height: 215px;
  transform: translate(-50%, -50%);
  border-color: rgba(0, 240, 255, 0.06);
}

/* 扩散光环 */
.ring-pulse {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 100px;
  height: 100px;
  border-radius: 50%;
  border: 1.5px solid rgba(0, 240, 255, 0.25);
  animation: ringExpand 3s ease-out infinite;
  pointer-events: none;
}

.ring-pulse-2 { animation-delay: 1s; }
.ring-pulse-3 { animation-delay: 2s; }

/* 轨道粒子 */
.orbit {
  position: absolute;
  top: 50%;
  left: 50%;
  border-radius: 50%;
  animation: ringRotate 8s linear infinite;
  pointer-events: none;
}

.orbit-1 {
  width: 155px;
  height: 155px;
  transform: translate(-50%, -50%);
}

.orbit-2 {
  width: 195px;
  height: 195px;
  transform: translate(-50%, -50%);
  animation-duration: 12s;
  animation-direction: reverse;
}

.orbit-dot {
  position: absolute;
  top: 0;
  left: 50%;
  width: 6px;
  height: 6px;
  background: var(--cyan);
  border-radius: 50%;
  transform: translateX(-50%);
  box-shadow: 0 0 10px var(--cyan-glow), 0 0 20px rgba(0, 240, 255, 0.2);
  animation: dotPulse 2s ease infinite;
}

/* 核心芯片 */
.chip {
  position: relative;
  z-index: 5;
  width: 90px;
  height: 90px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.chip-inner {
  width: 100%;
  height: 100%;
  background: linear-gradient(135deg, rgba(0, 240, 255, 0.15), rgba(0, 100, 200, 0.1));
  border: 1.5px solid rgba(0, 240, 255, 0.4);
  box-shadow: inset 0 0 20px rgba(0, 240, 255, 0.25);
  border-radius: 18px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 2px;
  position: relative;
  z-index: 2;
  backdrop-filter: blur(12px);
}

.chip-breathe {
  position: absolute;
  inset: -8px;
  border-radius: 26px;
  background: radial-gradient(circle, rgba(0, 240, 255, 0.12), transparent 70%);
  animation: breathe 3s ease infinite;
  pointer-events: none;
}

.chip-ai {
  font-size: 28px;
  font-weight: 900;
  background: linear-gradient(135deg, var(--cyan), #fff);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  line-height: 1;
  filter: drop-shadow(0 0 12px rgba(0, 240, 255, 0.5));
}

.chip-label {
  font-size: 9px;
  color: var(--text-secondary);
  letter-spacing: 2px;
}

.score-badge {
  position: absolute;
  bottom: -24px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 6px 18px;
  background: rgba(0, 240, 255, 0.08);
  border: 1px solid rgba(0, 240, 255, 0.25);
  border-radius: 20px;
  white-space: nowrap;
  z-index: 6;
  backdrop-filter: blur(12px);
  box-shadow: 0 4px 12px rgba(0, 240, 255, 0.1), inset 0 0 8px rgba(0, 240, 255, 0.05);
}

.score-text {
  font-size: 11.5px;
  color: #b0bec5;
  letter-spacing: 0.5px;
}

.score-num {
  font-size: 20px;
  font-weight: 800;
  color: var(--cyan);
  text-shadow: 0 0 10px var(--cyan-glow);
  font-family: 'Din', 'Orbitron', -apple-system, sans-serif;
}

/* ===== 底部模块 - 卡片横排 ===== */
.modules-section {
  margin-top: 5px;
}

.modules-list {
  display: flex;
  flex-direction: row;
  gap: 12px;
}

.module-bar {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  flex: 1;
  padding: 14px 10px;
  cursor: pointer;
  animation: fadeInUp 0.5s ease both;
  text-align: center;
  min-width: 0;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.05);
  transition: all 0.4s cubic-bezier(0.25, 0.8, 0.25, 1);
}

.module-bar:hover {
  transform: translateY(-4px) scale(1.02);
  border-color: rgba(0, 240, 255, 0.35);
  box-shadow: 0 8px 24px rgba(0, 240, 255, 0.12), inset 0 1px 0 rgba(255, 255, 255, 0.1);
}

.module-left {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
}

.module-icon {
  width: 40px;
  height: 40px;
  border-radius: 12px;
  background: rgba(0, 240, 255, 0.06);
  border: 1px solid rgba(0, 240, 255, 0.12);
  color: var(--cyan);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  box-shadow: inset 0 0 10px rgba(0, 240, 255, 0.05);
}

.module-info {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
}

.module-name-row {
  display: flex;
  align-items: center;
  gap: 8px;
}

.module-name {
  font-size: 15px;
  font-weight: 600;
  color: var(--text-primary);
  letter-spacing: 0.5px;
}

.module-desc {
  font-size: 11.5px;
  color: #b0bec5;
  line-height: 1.5;
  letter-spacing: 0.5px;
}

.module-right {
  display: flex;
  align-items: center;
  gap: 6px;
  color: var(--text-secondary);
  font-size: 13px;
  font-weight: 500;
  margin-top: 8px;
  opacity: 0;
  transform: translateY(4px);
  transition: all 0.3s ease;
}

.module-bar:hover .module-right {
  opacity: 1;
  transform: translateY(0);
  color: var(--cyan);
  text-shadow: 0 0 8px var(--cyan-glow);
}

/* ===== 响应式 ===== */
@media (max-width: 1024px) {
  .engine-layout-wrapper {
    flex-direction: column;
    align-items: center;
  }
  .radar-container {
    position: relative;
    left: auto;
    margin-bottom: 20px;
    width: 280px;
    height: 250px;
  }
  .kpi-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 640px) {
  .kpi-grid {
    grid-template-columns: 1fr;
  }
}
</style>
