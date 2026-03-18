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
  { label: '材料种类', value: '128', trend: '', status: 'normal' },
  { label: '库存预警', value: '3', trend: '↑1', status: 'down' },
  { label: '合格率', value: '98.7%', trend: '↑0.3%', status: 'up' },
  { label: '周转天数', value: '4.5d', trend: '↓0.2d', status: 'up' },
  { label: '过期风险', value: '2', trend: '', status: 'normal' },
  { label: '供应商数', value: '32', trend: '', status: 'normal' }
])

const dimData = ref([
  { title: '入厂检验', score: 96, desc: '抽检合格率98% · 异常0批', percent: 96, color: 'var(--cyan)' },
  { title: '规范标准', score: 94, desc: '符合国标率94% · 偏差3项', percent: 94, color: 'var(--cyan)' },
  { title: '库存充足', score: 82, desc: '安全库存达标82% · 缺料2种', percent: 82, color: 'var(--accent-gold)' },
  { title: '储存合规', score: 90, desc: '温湿度合格率90% · 异常1处', percent: 90, color: 'var(--cyan)' },
  { title: '保质期', score: 88, desc: '过期风险2项 · 临期5项', percent: 88, color: 'var(--accent-gold)' }
])

let timer = null;
onMounted(() => {
  timer = setInterval(() => {
    // 库存充足：82~85，1
    const stock = getRandomFloat(82, 85, 1);
    dimData.value[2].score = stock;
    dimData.value[2].percent = stock;

    // 保质期：88~93，1
    const shelfLife = getRandomFloat(88, 93, 1);
    dimData.value[4].score = shelfLife;
    dimData.value[4].percent = shelfLife;

    // 合格率：98.1~98.8，0.1；百分比随着数值联动
    const passRate = getRandomFloat(98.1, 98.8, 0.1);
    kpiData.value[2].value = passRate + '%';
    kpiData.value[2].trend = '↑' + ((passRate - 98) * 10).toFixed(1) + '%';

    // 周转天数：4.5~5.1，0.2
    const days = getRandomFloat(4.5, 5.1, 0.2);
    kpiData.value[3].value = days + 'd';
    kpiData.value[3].trend = '↓' + ((5.2 - days)).toFixed(1) + 'd';
  }, 1000);
});

onUnmounted(() => {
  if (timer) clearInterval(timer);
});

const tableData = [
  { name: '铝合金A', stock: '1250', safeStock: '1000', life: '180', supplier: '西南铝业', inspection: '合格', status: 'normal', badge: '正常' },
  { name: '钢材B', stock: '320', safeStock: '500', life: '360', supplier: '宝钢', inspection: '合格', status: 'warning', badge: '低于安全库存' },
  { name: '塑料粒子C', stock: '820', safeStock: '800', life: '90', supplier: '巴斯夫', inspection: '免检', status: 'normal', badge: '正常' },
  { name: '粘合剂D', stock: '45', safeStock: '100', life: '30', supplier: '汉高', inspection: '合格', status: 'critical', badge: '严重短缺' },
  { name: '润滑油E', stock: '210', safeStock: '200', life: '15', supplier: '壳牌', inspection: '合格', status: 'warning', badge: '临近保质期' },
  { name: '电子元件F', stock: '5200', safeStock: '4000', life: '720', supplier: '村田', inspection: '抽检合格', status: 'normal', badge: '正常' }
]

const suggestions = [
  { title: '📦 紧急采购 · 钢材B', desc: '钢材B库存320kg，低于安全库存500kg，建议立即采购200kg', tags: [{ text: '高优先级', type: 'high' }, { text: '库存', type: 'normal' }] },
  { title: '⏳ 优先使用 · 润滑油E', desc: '润滑油E剩余保质期15天，建议本周内优先使用或折价处理', tags: [{ text: '高优先级', type: 'high' }, { text: '保质期', type: 'normal' }] },
  { title: '🔍 供应商评估 · 粘合剂D', desc: '粘合剂D频繁短缺，建议开发备用供应商', tags: [{ text: '中优先级', type: 'medium' }, { text: '供应链', type: 'normal' }] }
]
</script>

<template>
  <div class="material-dashboard">
    <!-- 页面标题 -->
    <div class="page-title">
      <el-icon><Box /></el-icon>
      材料智能分析中心
      <span class="title-badge">料 · 全维度分析</span>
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

    <!-- 材料五维健康卡片 -->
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
      <!-- 左侧材料数据表格 -->
      <div class="glass-card panel">
        <div class="section-title">
          <el-icon><Monitor /></el-icon> 材料数据表 · 多维度分析
        </div>
        <table class="data-table">
          <thead>
            <tr>
              <th>材料名称</th>
              <th>库存(kg)</th>
              <th>安全库存</th>
              <th>状态</th>
              <th>保质期(天)</th>
              <th>供应商</th>
              <th>入厂检验</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(row, index) in tableData" :key="index" :class="[row.status + '-row']">
              <td>{{ row.name }}</td>
              <td>{{ row.stock }}</td>
              <td>{{ row.safeStock }}</td>
              <td><span class="badge" :class="row.status">{{ row.badge }}</span></td>
              <td>{{ row.life }}</td>
              <td>{{ row.supplier }}</td>
              <td>{{ row.inspection }}</td>
            </tr>
          </tbody>
        </table>
        <div class="flex-between" style="margin-top:16px; border-top:1px dashed var(--cyan-border); padding-top:12px;">
          <span>🔍 共128种材料，当前显示6种关键材料</span>
          <span>⚠️ 库存预警3种，临期1种</span>
          <span>📊 平均库存周转 4.5d</span>
        </div>
      </div>

      <!-- 右侧建议模块 -->
      <div class="glass-card suggestions-card">
        <div class="section-title" style="margin-bottom:0;">
          <el-icon><Warning /></el-icon> 材料优化建议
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
      <!-- 库存趋势 -->
      <div class="glass-card chart-item">
        <div class="chart-title"><el-icon><TrendCharts /></el-icon> 库存趋势 (近30天)</div>
        <div class="line-chart">
          <svg width="100%" height="100%" viewBox="0 0 200 80" preserveAspectRatio="none">
            <polyline points="10,60 30,50 50,45 70,30 90,40 110,35 130,50 150,55 170,40 190,50" stroke="var(--cyan)" stroke-width="2" fill="none" stroke-dasharray="4 2"/>
          </svg>
        </div>
        <div class="flex-between"><span>总库存缓慢下降</span><span class="trend down">当前 -2%</span></div>
      </div>
      <!-- 材料类型分布 -->
      <div class="glass-card chart-item">
        <div class="chart-title"><el-icon><PieChart /></el-icon> 材料类型分布</div>
        <div class="pie-container">
          <div class="pie" style="background: conic-gradient(#00f0ff 0% 45%, #4a729e 45% 70%, #ff4060 70% 85%, #ffaa00 85% 100%); border: none;"></div>
          <div class="pie-labels">
            <div><span class="dot" style="background:#00f0ff"></span> 金属 45%</div>
            <div><span class="dot" style="background:#4a729e"></span> 塑料 25%</div>
            <div><span class="dot" style="background:#ff4060"></span> 化工 15%</div>
            <div><span class="dot" style="background:#ffaa00"></span> 电子 15%</div>
          </div>
        </div>
      </div>
      <!-- 保质期分布 -->
      <div class="glass-card chart-item">
        <div class="chart-title"><el-icon><Histogram /></el-icon> 保质期分布</div>
        <div class="bar-chart">
          <div class="bar-group"><div class="bar" style="height:40px; background:var(--accent-red);"></div><span class="bar-label">＜30天</span></div>
          <div class="bar-group"><div class="bar" style="height:70px; background:var(--accent-gold);"></div><span class="bar-label">30-90天</span></div>
          <div class="bar-group"><div class="bar" style="height:90px;"></div><span class="bar-label">90-180天</span></div>
          <div class="bar-group"><div class="bar" style="height:60px;"></div><span class="bar-label">＞180天</span></div>
        </div>
        <div class="flex-between"><span>临期材料 2种</span><span class="tag medium">注意</span></div>
      </div>
    </div>

    <!-- 底部信息栏 -->
    <div class="footer-info">
      <span>数据更新时间：2026-03-17 22:00</span>
      <span>模型建议采纳率 83% · 本周材料优化效益：库存成本↓3.2% 过期损失↓40%</span>
    </div>
  </div>
</template>

<style scoped>
.material-dashboard {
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

/* 数据表格 */
.data-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 13px;
}

.data-table th {
  text-align: left;
  padding: 12px 8px;
  background: rgba(255, 255, 255, 0.05);
  border-bottom: 2px solid var(--cyan-border);
  color: var(--cyan);
  font-weight: 600;
}

.data-table td {
  padding: 12px 8px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.05);
  color: var(--text-primary);
}

.warning-row td {
  background: rgba(255, 170, 0, 0.05);
}
.critical-row td {
  background: rgba(255, 64, 96, 0.05);
}

.badge {
  padding: 2px 10px;
  border-radius: 20px;
  font-size: 12px;
  background: rgba(0, 240, 255, 0.1);
  color: var(--cyan);
  border: 1px solid var(--cyan-border);
}
.badge.warning {
  background: rgba(255, 170, 0, 0.1);
  color: var(--accent-gold);
  border-color: rgba(255, 170, 0, 0.3);
}
.badge.critical {
  background: rgba(255, 64, 96, 0.1);
  color: var(--accent-red);
  border-color: rgba(255, 64, 96, 0.3);
}

/* 建议卡片 */
.suggestions-card {
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 16px;
  height: 100%;
}

.suggestion-item {
  border-bottom: 1px dashed rgba(255, 255, 255, 0.1);
  padding-bottom: 16px;
}
.suggestion-item:last-child {
  border-bottom: none;
}

.suggestion-title {
  font-weight: 600;
  font-size: 14px;
  color: var(--text-primary);
  margin-bottom: 8px;
}

.suggestion-desc {
  font-size: 12px;
  color: var(--text-secondary);
  line-height: 1.5;
  margin-bottom: 10px;
}

.meta-tags {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.tag {
  font-size: 12px;
  padding: 2px 8px;
  border-radius: 4px;
  background: rgba(255, 255, 255, 0.1);
  color: var(--text-secondary);
  border: 1px solid rgba(255, 255, 255, 0.2);
}
.tag.high {
  background: rgba(255, 64, 96, 0.1);
  color: var(--accent-red);
  border-color: rgba(255, 64, 96, 0.3);
}
.tag.medium {
  background: rgba(255, 170, 0, 0.1);
  color: var(--accent-gold);
  border-color: rgba(255, 170, 0, 0.3);
}

.flex-between {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 12px;
  color: var(--text-secondary);
}

.view-all {
  color: var(--cyan);
  cursor: pointer;
}

/* 底部图表 */
.bottom-charts {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}

.chart-item {
  padding: 16px;
}

.chart-title {
  font-size: 14px;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 16px;
  display: flex;
  align-items: center;
  gap: 8px;
}

.line-chart, .bar-chart {
  height: 100px;
  margin-bottom: 12px;
  position: relative;
  background: rgba(255, 255, 255, 0.02);
  border-radius: 8px;
  border: 1px solid rgba(255, 255, 255, 0.05);
}

/* 饼图样式 */
.pie-container {
  display: flex;
  align-items: center;
  justify-content: space-around;
  height: 100px;
  margin-bottom: 12px;
}

.pie {
  width: 80px;
  height: 80px;
  border-radius: 50%;
  border: 2px solid var(--border-light);
}

.pie-labels {
  display: flex;
  flex-direction: column;
  gap: 8px;
  font-size: 12px;
  color: var(--text-primary);
}
.pie-labels div {
  display: flex;
  align-items: center;
  gap: 6px;
}

.dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
}

/* 柱状图样式 */
.bar-chart {
  display: flex;
  align-items: flex-end;
  justify-content: space-around;
  padding: 10px 10px 25px 10px;
}

.bar-group {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  width: 30px;
}

.bar {
  width: 100%;
  background: var(--cyan);
  border-radius: 4px 4px 0 0;
  box-shadow: 0 0 10px rgba(0, 240, 255, 0.2);
}

.bar-label {
  position: absolute;
  bottom: 0;
  font-size: 11px;
  color: var(--text-secondary);
}

.footer-info {
  margin-top: 10px;
  padding-top: 16px;
  border-top: 1px dashed var(--cyan-border);
  display: flex;
  justify-content: space-between;
  font-size: 12px;
  color: var(--text-secondary);
}

/* 调整暗色模式下的样式 */
.glass-card {
  background: rgba(10, 25, 47, 0.6);
  border: 1px solid var(--cyan-border);
  border-radius: 12px;
  backdrop-filter: blur(10px);
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
}

/* 动画 */
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}
</style>
