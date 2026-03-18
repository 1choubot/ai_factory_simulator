<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

function getRandomFloat(min, max, step) {
  const randomValue = Math.random() * (max - min) + min;
  let decimals = 0;
  if (step.toString().includes('.')) {
    decimals = step.toString().split('.')[1].length;
  }
  return parseFloat(randomValue.toFixed(decimals));
}

const kpiData = ref([
  { label: '环境综合指数', value: '92', trend: '↑2', status: 'up' },
  { label: '异常点数量', value: '3', trend: '↑1', status: 'down' },
  { label: '温湿度合格率', value: '98%', trend: '', status: 'normal' },
  { label: '噪音超标', value: '1处', trend: '', status: 'down' },
  { label: '防爆合格率', value: '100%', trend: '', status: 'normal' },
  { label: '防腐合格率', value: '95%', trend: '', status: 'normal' }
])

const dimData = ref([
  { title: '温湿度', score: 98, desc: '合格率98% · 异常1处', percent: 98, color: 'var(--cyan)' },
  { title: '防爆', score: 100, desc: '全部符合 · 无异常', percent: 100, color: 'var(--accent-green)' },
  { title: '防腐', score: 95, desc: '合格率95% · 涂层老化2处', percent: 95, color: 'var(--cyan)' },
  { title: '噪音', score: 92, desc: '低噪音要求符合率92% · 超标1处', percent: 92, color: 'var(--accent-gold)' },
  { title: '场地布局', score: 88, desc: '布局评分88 · 优化建议2项', percent: 88, color: 'var(--accent-gold)' }
])

let timer = null;
onMounted(() => {
  timer = setInterval(() => {
    // 环境综合指数：90~94，1；百分比随着数值联动
    const envIndex = getRandomFloat(90, 94, 1);
    kpiData.value[0].value = envIndex.toString();
    kpiData.value[0].trend = '↑' + ((envIndex - 85)).toFixed(0);

    // 温湿度：96~98，0.2
    const tempHum = getRandomFloat(96, 98, 0.2);
    dimData.value[0].score = tempHum;
    dimData.value[0].percent = Math.floor(tempHum);
    kpiData.value[2].value = tempHum.toString() + '%';

    // 噪音：92~95，1
    const noise = getRandomFloat(92, 95, 1);
    dimData.value[3].score = noise;
    dimData.value[3].percent = noise;
  }, 1000);
});

onUnmounted(() => {
  if (timer) clearInterval(timer);
});

const tableData = [
  { area: '装配车间', temp: '23.5', hum: '45', noise: '72', exp: 'Ex dⅡB', cor: '良好', status: 'normal', badge: '正常' },
  { area: '热处理车间', temp: '38.2', hum: '38', noise: '85', exp: 'Ex dⅡC', cor: '涂层老化', status: 'warning', badge: '噪音超标' },
  { area: '机加工车间', temp: '24.0', hum: '50', noise: '78', exp: 'Ex nA', cor: '良好', status: 'normal', badge: '正常' },
  { area: '喷涂车间', temp: '22.5', hum: '65', noise: '70', exp: 'Ex e', cor: '良好', status: 'warning', badge: '湿度偏高' },
  { area: '仓库A', temp: '20.0', hum: '40', noise: '55', exp: '无要求', cor: '良好', status: 'normal', badge: '正常' },
  { area: '化工区', temp: '25.0', hum: '45', noise: '68', exp: 'Ex dⅡC', cor: '严重腐蚀', status: 'critical', badge: '防腐失效' }
]

const suggestions = [
  { title: '🔊 噪音治理 · 热处理车间', desc: '热处理车间噪音85dB超标，建议加装隔音罩或调整设备位置', tags: [{ text: '高优先级', type: 'high' }, { text: '噪音', type: 'normal' }] },
  { title: '💧 湿度控制 · 喷涂车间', desc: '喷涂车间湿度65%偏高，可能影响涂层质量，建议加强除湿', tags: [{ text: '中优先级', type: 'medium' }, { text: '温湿度', type: 'normal' }] },
  { title: '🛡️ 防腐维护 · 化工区', desc: '化工区防腐涂层严重腐蚀，建议立即安排重新涂装', tags: [{ text: '高优先级', type: 'high' }, { text: '防腐', type: 'normal' }] }
]
</script>

<template>
  <div class="env-dashboard">
    <!-- 页面标题 -->
    <div class="page-title">
      <el-icon><OfficeBuilding /></el-icon>
      环境智能分析中心
      <span class="title-badge">环 · 全维度分析</span>
    </div>

    <!-- 关键指标卡片 (6项) -->
    <div class="kpi-row">
      <div v-for="(kpi, index) in kpiData" :key="index" class="glass-card kpi-card">
        <div class="kpi-label">{{ kpi.label }}</div>
        <div class="kpi-value">
          {{ kpi.value }}
          <span v-if="kpi.trend" class="trend" :class="kpi.status">{{ kpi.trend }}</span>
        </div>
      </div>
    </div>

    <!-- 环境五维健康卡片 -->
    <div class="five-dim-row">
      <div v-for="(dim, index) in dimData" :key="index" class="glass-card dim-card">
        <div class="dim-header">
          <div class="dim-icon"><el-icon><DataLine /></el-icon></div>
          {{ dim.title }}
        </div>
        <div class="dim-score-large" :style="{ color: dim.color }">{{ dim.score }}</div>
        <div class="dim-desc">{{ dim.desc }}</div>
        <div class="dim-bar-bg">
          <div class="dim-bar-fill" :style="{ width: dim.percent + '%', background: dim.color }"></div>
        </div>
      </div>
    </div>

    <!-- 核心：左侧表格 + 右侧建议模块 -->
    <div class="two-col">
      <!-- 左侧环境数据表格 -->
      <div class="glass-card panel">
        <div class="section-title">
          <el-icon><Monitor /></el-icon> 环境监测数据表
        </div>
        <table class="data-table">
          <thead>
            <tr>
              <th>区域</th>
              <th>温度(℃)</th>
              <th>湿度(%RH)</th>
              <th>噪音(dB)</th>
              <th>防爆等级</th>
              <th>防腐状态</th>
              <th>整体状态</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(row, index) in tableData" :key="index" :class="[row.status + '-row']">
              <td>{{ row.area }}</td>
              <td>{{ row.temp }}</td>
              <td>{{ row.hum }}</td>
              <td>{{ row.noise }}</td>
              <td>{{ row.exp }}</td>
              <td>{{ row.cor }}</td>
              <td><span class="badge" :class="row.status">{{ row.badge }}</span></td>
            </tr>
          </tbody>
        </table>
        <div class="flex-between" style="margin-top:16px; border-top:1px dashed var(--cyan-border); padding-top:12px;">
          <span>🔍 共12个监测区域，当前显示6个关键区域</span>
          <span>⚠️ 异常3处，严重1处</span>
          <span>📊 综合指数 92</span>
        </div>
      </div>

      <!-- 右侧建议模块 -->
      <div class="glass-card suggestions-card">
        <div class="section-title" style="margin-bottom:0;">
          <el-icon><Warning /></el-icon> 环境优化建议
        </div>
        <div v-for="(sug, index) in suggestions" :key="index" class="suggestion-item">
          <div class="suggestion-title">{{ sug.title }}</div>
          <div class="suggestion-desc">{{ sug.desc }}</div>
          <div class="meta-tags">
            <span v-for="(tag, tidx) in sug.tags" :key="tidx" class="tag" :class="tag.type">{{ tag.text }}</span>
          </div>
        </div>
        <div class="flex-between" style="margin-top:auto;">
          <span>📋 共5条待处理</span>
          <span class="view-all">查看全部 ></span>
        </div>
      </div>
    </div>

    <!-- 底部：三个核心图表 -->
    <div class="bottom-charts">
      <!-- 温湿度趋势 -->
      <div class="glass-card chart-item">
        <div class="chart-title"><el-icon><TrendCharts /></el-icon> 温湿度趋势 (本周)</div>
        <div class="line-chart">
          <svg width="100%" height="100%" viewBox="0 0 200 80" preserveAspectRatio="none">
            <polyline points="10,30 30,40 50,35 70,45 90,40 110,50 130,45 150,55 170,50 190,60" stroke="var(--cyan)" stroke-width="2" fill="none" stroke-dasharray="4 2"/>
            <polyline points="10,60 30,55 50,58 70,52 90,50 110,48 130,45 150,42 170,40 190,38" stroke="var(--accent-gold)" stroke-width="2" fill="none" stroke-dasharray="4 2"/>
          </svg>
        </div>
        <div class="flex-between"><span><span style="color:var(--cyan)">●</span> 温度 · <span style="color:var(--accent-gold)">●</span> 湿度</span><span>整体平稳</span></div>
      </div>
      <!-- 异常类型分布 -->
      <div class="glass-card chart-item">
        <div class="chart-title"><el-icon><PieChart /></el-icon> 异常类型分布</div>
        <div class="pie-container">
          <div class="pie"></div>
          <div class="pie-labels">
            <div><span class="dot" style="background:var(--accent-red)"></span> 噪音 30%</div>
            <div><span class="dot" style="background:var(--accent-gold)"></span> 温湿度 25%</div>
            <div><span class="dot" style="background:var(--cyan)"></span> 防腐 25%</div>
            <div><span class="dot" style="background:var(--accent-green)"></span> 布局 20%</div>
          </div>
        </div>
      </div>
      <!-- 场地布局评分 -->
      <div class="glass-card chart-item">
        <div class="chart-title"><el-icon><Histogram /></el-icon> 区域布局评分</div>
        <div class="bar-chart">
          <div class="bar-group"><div class="bar" style="height:90px;"></div><span class="bar-label">装配</span></div>
          <div class="bar-group"><div class="bar" style="height:70px; background:var(--accent-gold);"></div><span class="bar-label">热处理</span></div>
          <div class="bar-group"><div class="bar" style="height:80px;"></div><span class="bar-label">机加</span></div>
          <div class="bar-group"><div class="bar" style="height:60px;"></div><span class="bar-label">喷涂</span></div>
          <div class="bar-group"><div class="bar" style="height:95px;"></div><span class="bar-label">仓库</span></div>
        </div>
        <div class="flex-between"><span>热处理布局待优化</span><span class="tag medium">评分70</span></div>
      </div>
    </div>

    <!-- 底部信息栏 -->
    <div class="footer-info">
      <span>数据更新时间：2026-03-18 09:00</span>
      <span>模型建议采纳率 86% · 本周环境优化效益：异常↓20% 合规率↑3%</span>
    </div>
  </div>
</template>

<style scoped>
.env-dashboard {
  display: flex;
  flex-direction: column;
  gap: 20px;
  animation: fadeIn 0.4s ease;
}

.page-title {
  font-size: 24px;
  font-weight: 700;
  color: var(--text-primary);
  display: flex;
  align-items: center;
  gap: 12px;
  text-shadow: 0 0 10px rgba(0, 240, 255, 0.3);
}

.title-badge {
  background: rgba(0, 240, 255, 0.1);
  border: 1px solid var(--cyan-border);
  border-radius: 40px;
  padding: 4px 14px;
  font-size: 14px;
  font-weight: 500;
  color: var(--cyan);
  box-shadow: 0 0 10px rgba(0, 240, 255, 0.2);
}

/* 关键指标 */
.kpi-row {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: 16px;
}

.kpi-card {
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.kpi-label {
  font-size: 13px;
  color: var(--text-secondary);
}

.kpi-value {
  font-size: 26px;
  font-weight: 700;
  color: var(--cyan);
  display: flex;
  align-items: baseline;
  gap: 6px;
  text-shadow: 0 0 10px var(--cyan-glow);
}

.trend {
  font-size: 12px;
  font-weight: 600;
  padding: 2px 8px;
  border-radius: 20px;
  background: rgba(0, 255, 163, 0.1);
  color: var(--accent-green);
  border: 1px solid rgba(0, 255, 163, 0.3);
  text-shadow: none;
}
.trend.down {
  background: rgba(255, 64, 96, 0.1);
  color: var(--accent-red);
  border-color: rgba(255, 64, 96, 0.3);
}

/* 五维健康 */
.five-dim-row {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 16px;
}

.dim-card {
  padding: 18px 16px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.dim-header {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 16px;
  font-weight: 600;
  color: var(--text-primary);
}

.dim-icon {
  width: 28px;
  height: 28px;
  background: rgba(0, 240, 255, 0.1);
  border: 1px solid var(--cyan-border);
  border-radius: 8px;
  display: flex;
  justify-content: center;
  align-items: center;
  color: var(--cyan);
}

.dim-score-large {
  font-size: 32px;
  font-weight: 700;
  line-height: 1;
  text-shadow: 0 0 10px currentColor;
}

.dim-desc {
  font-size: 12px;
  color: var(--text-secondary);
}

.dim-bar-bg {
  height: 6px;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 10px;
  overflow: hidden;
}

.dim-bar-fill {
  height: 100%;
  border-radius: 10px;
  box-shadow: 0 0 8px currentColor;
}

/* 两列布局 */
.two-col {
  display: grid;
  grid-template-columns: 1.8fr 1.2fr;
  gap: 20px;
}

.panel {
  padding: 20px;
}

.section-title {
  font-size: 16px;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 16px;
  display: flex;
  align-items: center;
  gap: 8px;
}
.section-title .el-icon {
  color: var(--cyan);
  font-size: 18px;
}

/* 表格 */
.data-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 13px;
  text-align: left;
}

.data-table th {
  padding: 12px 10px;
  background: rgba(0, 240, 255, 0.05);
  color: var(--cyan);
  border-bottom: 1px solid var(--cyan-border);
  font-weight: 500;
}

.data-table td {
  padding: 12px 10px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.05);
  color: var(--text-primary);
}

.data-table tr:hover td {
  background: rgba(0, 240, 255, 0.03);
}

.warning-row td {
  background: rgba(255, 187, 0, 0.05) !important;
}

.critical-row td {
  background: rgba(255, 64, 96, 0.05) !important;
}

.badge {
  padding: 2px 8px;
  border-radius: 12px;
  font-size: 12px;
  background: rgba(0, 240, 255, 0.1);
  border: 1px solid var(--cyan-border);
  color: var(--text-primary);
}

.badge.warning {
  background: rgba(255, 187, 0, 0.1);
  border-color: rgba(255, 187, 0, 0.3);
  color: var(--accent-gold);
}

.badge.critical {
  background: rgba(255, 64, 96, 0.1);
  border-color: rgba(255, 64, 96, 0.3);
  color: var(--accent-red);
}

/* 建议模块 */
.suggestions-card {
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.suggestion-item {
  border-bottom: 1px solid rgba(255, 255, 255, 0.05);
  padding-bottom: 14px;
}

.suggestion-item:last-child {
  border-bottom: none;
  padding-bottom: 0;
}

.suggestion-title {
  font-weight: 600;
  font-size: 14px;
  color: var(--text-primary);
}

.suggestion-desc {
  font-size: 12px;
  color: var(--text-secondary);
  margin: 6px 0 10px;
  line-height: 1.5;
}

.meta-tags {
  display: flex;
  gap: 8px;
}

.tag {
  font-size: 12px;
  padding: 2px 8px;
  border-radius: 4px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  color: var(--text-secondary);
}

.tag.high {
  background: rgba(255, 64, 96, 0.1);
  border-color: rgba(255, 64, 96, 0.3);
  color: var(--accent-red);
}

.tag.medium {
  background: rgba(255, 187, 0, 0.1);
  border-color: rgba(255, 187, 0, 0.3);
  color: var(--accent-gold);
}

.view-all {
  color: var(--cyan);
  font-size: 12px;
  cursor: pointer;
  transition: all 0.3s;
}

.view-all:hover {
  text-shadow: 0 0 8px var(--cyan);
}

/* 底部图表 */
.bottom-charts {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}

.chart-item {
  padding: 18px;
}

.chart-title {
  font-size: 14px;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 12px;
  display: flex;
  align-items: center;
  gap: 6px;
}
.chart-title .el-icon { color: var(--cyan); }

.line-chart {
  height: 90px;
  background: rgba(0, 0, 0, 0.2);
  border: 1px solid var(--cyan-border);
  border-radius: 8px;
  margin: 10px 0;
}

.pie-container {
  display: flex;
  align-items: center;
  gap: 20px;
  margin-top: 10px;
}

.pie {
  width: 80px;
  height: 80px;
  border-radius: 50%;
  background: conic-gradient(
    var(--accent-red) 0% 30%, 
    var(--accent-gold) 30% 55%, 
    var(--cyan) 55% 80%, 
    var(--accent-green) 80% 100%
  );
  box-shadow: 0 0 15px rgba(0, 0, 0, 0.5);
  border: 2px solid var(--bg-dark);
}

.pie-labels {
  display: flex;
  flex-direction: column;
  gap: 8px;
  font-size: 12px;
  color: var(--text-secondary);
}

.pie-labels div {
  display: flex;
  align-items: center;
  gap: 6px;
}

.dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  box-shadow: 0 0 5px currentColor;
}

.bar-chart {
  display: flex;
  align-items: flex-end;
  gap: 12px;
  height: 110px;
  padding-bottom: 25px;
  border-bottom: 1px solid var(--cyan-border);
  position: relative;
  margin-top: 10px;
}

.bar-group {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.bar {
  width: 100%;
  background: var(--cyan);
  border-radius: 4px 4px 0 0;
  box-shadow: 0 0 10px var(--cyan-glow);
  transition: height 0.3s;
}

.bar-label {
  position: absolute;
  bottom: 4px;
  font-size: 12px;
  color: var(--text-secondary);
}

.flex-between {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 12px;
  color: var(--text-secondary);
}

.footer-info {
  display: flex;
  justify-content: space-between;
  font-size: 12px;
  color: var(--text-secondary);
  border-top: 1px dashed var(--cyan-border);
  padding-top: 12px;
  opacity: 0.8;
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}
</style>

