<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { User, Warning, Select, InfoFilled, TrendCharts, CircleCheck, Opportunity, Bell, DataAnalysis, List } from '@element-plus/icons-vue'

function getRandomFloat(min, max, step) {
  const randomValue = Math.random() * (max - min) + min;
  let decimals = 0;
  if (step.toString().includes('.')) {
    decimals = step.toString().split('.')[1].length;
  }
  return parseFloat(randomValue.toFixed(decimals));
}

const kpis = ref([
  { label: '总人数', value: '248', trendVal: '', trend: '' },
  { label: '当前在岗', value: '215', trendVal: '86.7%', trend: 'up' },
  { label: '技能覆盖率', value: '94%', trendVal: '↑2%', trend: 'up' },
  { label: '疲劳指数', value: '27', trendVal: '↑5%', trend: 'down' },
  { label: '平均工作时长', value: '7.2h', trendVal: '', trend: '' }
])

const dimData = ref([
  { name: '技能培训', score: '92', desc: '培训覆盖率 96% · 人均12h/月', percent: 92 },
  { name: '工作经验', score: '7.8', unit: '年', desc: '平均经验 · 3年以上占81%', percent: 78 },
  { name: '工作时长', score: '7.2', unit: 'h', desc: '日均 · 超标人数 12', percent: 72 },
  { name: '工作节拍', score: '98%', desc: '标准节拍达成率', percent: 98 },
  { name: '精神状态', score: '86', unit: '/100', desc: '疲劳预警3人 · 情绪指数良好', percent: 86 }
])

let timer = null
onMounted(() => {
  timer = setInterval(() => {
    // 疲劳指数：27~30，0.5；百分比随着数值联动
    const fatigue = getRandomFloat(27, 30, 0.5);
    kpis.value[3].value = fatigue.toString();
    kpis.value[3].trendVal = '↑' + ((fatigue - 20) * 0.5).toFixed(1) + '%';
    
    // 工作时长：7.2~8.0，0.1
    const hours = getRandomFloat(7.2, 8.0, 0.1);
    kpis.value[4].value = hours.toString() + 'h';
    dimData.value[2].score = hours.toString();
    dimData.value[2].percent = Math.floor((hours / 10) * 100);

    // 工作节拍：95~98，0.3
    const tempo = getRandomFloat(95, 98, 0.3);
    dimData.value[3].score = tempo.toString() + '%';
    dimData.value[3].percent = Math.floor(tempo);

    // 精神状态：86~90，1
    const mental = getRandomFloat(86, 90, 1);
    dimData.value[4].score = mental.toString();
    dimData.value[4].percent = mental;
  }, 1000)
})

onUnmounted(() => {
  if (timer) clearInterval(timer)
})


const personnelData = [
  { name: '张伟', role: '装配A线', skill: 96, exp: 5.2, hours: '6.2h', tempo: '100%', mental: 92, status: 'normal', statusText: '正常', suggestion: '-', suggestionType: 'normal' },
  { name: '李娜', role: '质检B', skill: 88, exp: 3.0, hours: '8.5h', tempo: '87%', mental: 68, status: 'warning', statusText: '疲劳预警', suggestion: '建议休息', suggestionType: 'warning' },
  { name: '王强', role: '热处理', skill: 94, exp: 8.1, hours: '5.8h', tempo: '105%', mental: 95, status: 'normal', statusText: '正常', suggestion: '高效', suggestionType: 'normal' },
  { name: '陈敏', role: '包装C', skill: 76, exp: 1.2, hours: '9.2h', tempo: '76%', mental: 54, status: 'critical', statusText: '严重疲劳', suggestion: '强制休息', suggestionType: 'critical' },
  { name: '赵岩', role: '维修', skill: 91, exp: 6.5, hours: '4.2h', tempo: '-', mental: 88, status: 'normal', statusText: '正常', suggestion: '待命', suggestionType: 'normal' },
  { name: '刘芳', role: '装配B线', skill: 82, exp: 2.3, hours: '8.8h', tempo: '92%', mental: 71, status: 'warning', statusText: '疲劳预警', suggestion: '缩短加班', suggestionType: 'warning' }
]

const suggestions = [
  { title: '排班调整 · 包装C线', desc: '李娜、陈敏连续加班，建议调换至轻负荷岗位或安排休息，预计效率回升12%', tag: '疲劳管理', priority: '高', time: '5分钟前', icon: 'Select' },
  { title: '技能培训计划', desc: '3名新员工节拍低于80%，建议开展装配技能强化培训', tag: '培训', priority: '中', time: '2小时前', icon: 'DataAnalysis' },
  { title: '岗位匹配优化', desc: '热处理岗王强技能过盛，可调配至更复杂岗位发挥经验', tag: '人岗匹配', priority: '低', time: '1天前', icon: 'List' }
]

const skills = ['装配', '质检', '维修', '热处理', '包装', '管理']
</script>

<template>
  <div class="personnel-dashboard animate-fade-in">
    <!-- Header -->
    <header class="page-header">
      <div class="title-wrapper">
        <el-icon class="title-icon"><User /></el-icon>
        <h1 class="page-title">人员智能分析中心</h1>
        <div class="cyber-badge">人因数据全景 · 表格分析</div>
      </div>
    </header>

    <!-- KPIs -->
    <section class="kpi-grid">
      <div v-for="(kpi, idx) in kpis" :key="idx" class="glass-card kpi-card">
        <div class="kpi-label">{{ kpi.label }}</div>
        <div class="kpi-value-row">
          <span class="kpi-value">{{ kpi.value }}</span>
          <span v-if="kpi.trendVal" class="kpi-trend" :class="kpi.trend">{{ kpi.trendVal }}</span>
        </div>
      </div>
    </section>

    <!-- 5 Dimensions -->
    <section class="dim-grid">
      <div v-for="(dim, idx) in dimData" :key="idx" class="glass-card dim-card">
        <div class="dim-header">
          <el-icon class="dim-icon"><Opportunity /></el-icon>
          <span>{{ dim.name }}</span>
        </div>
        <div class="dim-score">
          {{ dim.score }}<span v-if="dim.unit" class="dim-unit">{{ dim.unit }}</span>
        </div>
        <div class="dim-desc">{{ dim.desc }}</div>
        <div class="dim-bar-track">
          <div class="dim-bar-fill" :style="{ width: dim.percent + '%' }"></div>
        </div>
      </div>
    </section>

    <!-- Tables & Suggestions -->
    <section class="two-col-layout">
      <!-- Data Table -->
      <div class="glass-card panel">
        <div class="panel-header">
          <el-icon class="panel-icon"><List /></el-icon>
          <h2>人员数据表 · 多维度分析</h2>
        </div>
        <div class="table-container">
          <table class="data-table">
            <thead>
              <tr>
                <th>姓名</th>
                <th>岗位</th>
                <th>技能培训<br>(分)</th>
                <th>工作经验<br>(年)</th>
                <th>今日工时</th>
                <th>节拍率</th>
                <th>精神状态</th>
                <th>疲劳预警</th>
                <th>建议</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="(row, idx) in personnelData" :key="idx" :class="'row-' + row.status">
                <td>{{ row.name }}</td>
                <td>{{ row.role }}</td>
                <td class="num">{{ row.skill }}</td>
                <td class="num">{{ row.exp }}</td>
                <td class="num">{{ row.hours }}</td>
                <td class="num">{{ row.tempo }}</td>
                <td class="num">{{ row.mental }}</td>
                <td><span class="status-badge" :class="row.status">{{ row.statusText }}</span></td>
                <td><span class="status-badge" :class="row.suggestionType">{{ row.suggestion }}</span></td>
              </tr>
            </tbody>
          </table>
        </div>
        <div class="table-footer">
          <span><el-icon><List /></el-icon> 共248人，当前显示6条关键样本</span>
          <span class="warning-text"><el-icon><Warning /></el-icon> 疲劳预警3人，严重疲劳1人</span>
          <span class="info-text"><el-icon><InfoFilled /></el-icon> 平均精神状态86.2</span>
        </div>
      </div>

      <!-- Suggestions -->
      <div class="glass-card panel">
        <div class="panel-header">
          <el-icon class="panel-icon"><Bell /></el-icon>
          <h2>人员优化建议</h2>
        </div>
        <div class="suggestions-list">
          <div v-for="(sug, idx) in suggestions" :key="idx" class="suggestion-item">
            <div class="suggestion-title">
              <el-icon><component :is="sug.icon" /></el-icon>
              {{ sug.title }}
            </div>
            <div class="suggestion-desc">{{ sug.desc }}</div>
            <div class="suggestion-meta">
              <span class="meta-tag">{{ sug.tag }}</span>
              <span class="meta-priority" :class="{'high': sug.priority === '高', 'medium': sug.priority === '中'}">优先级 {{ sug.priority }}</span>
              <span class="meta-time">{{ sug.time }}</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Bottom Charts/Trends -->
    <section class="trends-layout">
      <!-- Trends -->
      <div class="glass-card panel">
        <div class="panel-header">
          <el-icon class="panel-icon"><TrendCharts /></el-icon>
          <h2>人员效率 & 疲劳趋势 (周)</h2>
        </div>
        <div class="chart-wrapper">
          <div class="y-axis">
            <span>100</span>
            <span>75</span>
            <span>50</span>
            <span>25</span>
            <span>0</span>
          </div>
          <div class="mock-chart-container">
            <div class="mock-chart-area">
              <div class="bars-inner" v-for="(day, i) in 7" :key="i">
                <div class="bar eff" :title="'效率: ' + [85, 90, 60, 50, 70, 85, 95][i]" :style="{ height: [85, 90, 60, 50, 70, 85, 95][i] + '%' }"></div>
                <div class="bar fat" :title="'疲劳: ' + [30, 45, 95, 75, 50, 30, 20][i]" :style="{ height: [30, 45, 95, 75, 50, 30, 20][i] + '%' }"></div>
              </div>
            </div>
            <div class="x-axis-labels">
              <span v-for="day in ['周一','周二','周三','周四','周五','周六','周日']" :key="day">{{ day }}</span>
            </div>
          </div>
        </div>
        <div class="chart-legend">
          <span class="leg-item eff"><span class="dot"></span> 效率指数</span>
          <span class="leg-item fat"><span class="dot"></span> 疲劳指数</span>
          <span class="leg-item time">周一 ～ 周日</span>
        </div>
        <div class="chart-insight">
          <el-icon><Warning /></el-icon> 📉 周三疲劳峰值后效率下降，建议周三增加轮休。
        </div>
      </div>

      <!-- Skills Matrix -->
      <div class="glass-card panel">
        <div class="panel-header">
          <el-icon class="panel-icon"><DataAnalysis /></el-icon>
          <h2>技能矩阵 (关键岗位)</h2>
        </div>
        <div class="skills-grid">
          <div class="skill-box" v-for="skill in skills" :key="skill">{{ skill }}</div>
        </div>
        <div class="skills-footer">
          技能培训完成率：装配92% 质检88% 维修95%
        </div>
      </div>
    </section>

    <footer class="dashboard-footer">
      <span>数据更新时间：2026-03-17 16:10</span>
      <span class="highlight">模型建议采纳率 82% · 本周人员优化效益：效率↑3.2% 疲劳↓6%</span>
    </footer>
  </div>
</template>

<style scoped>
.personnel-dashboard {
  display: flex;
  flex-direction: column;
  gap: 20px;
  max-width: 1400px;
  margin: 0 auto;
  padding-bottom: 40px;
}

/* Header */
.page-header {
  margin-bottom: 5px;
}
.title-wrapper {
  display: flex;
  align-items: center;
  gap: 12px;
}
.title-icon {
  font-size: 28px;
  color: var(--cyan);
  filter: drop-shadow(0 0 8px var(--cyan-glow));
}
.page-title {
  font-size: 28px;
  font-weight: 700;
  color: var(--text-primary);
  margin: 0;
  letter-spacing: 1px;
}
.cyber-badge {
  background: var(--cyan-subtle);
  border: 1px solid var(--cyan-border);
  color: var(--cyan);
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 14px;
  font-weight: 600;
  box-shadow: 0 0 10px var(--cyan-glow) inset;
}

/* KPIs */
.kpi-grid {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 16px;
}
.kpi-card {
  padding: 16px;
}
.kpi-label {
  font-size: 14px;
  color: var(--text-secondary);
  margin-bottom: 8px;
}
.kpi-value-row {
  display: flex;
  align-items: baseline;
  gap: 10px;
}
.kpi-value {
  font-size: 28px;
  font-weight: 700;
  color: var(--text-primary);
  text-shadow: 0 0 10px var(--cyan-glow);
}
.kpi-trend {
  font-size: 13px;
  padding: 2px 8px;
  border-radius: 12px;
  font-weight: 600;
  background: rgba(0, 255, 163, 0.1);
  color: var(--accent-green);
  border: 1px solid rgba(0, 255, 163, 0.3);
}
.kpi-trend.down {
  background: rgba(255, 64, 96, 0.1);
  color: var(--accent-red);
  border-color: rgba(255, 64, 96, 0.3);
}

/* Dimensions */
.dim-grid {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 16px;
}
.dim-card {
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 10px;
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
  font-size: 20px;
  color: var(--cyan);
  background: var(--cyan-subtle);
  padding: 4px;
  border-radius: 6px;
  border: 1px solid var(--cyan-border);
}
.dim-score {
  font-size: 32px;
  font-weight: 700;
  color: var(--cyan);
  line-height: 1;
  text-shadow: 0 0 8px var(--cyan-glow);
}
.dim-unit {
  font-size: 16px;
  color: var(--text-secondary);
  margin-left: 2px;
}
.dim-desc {
  font-size: 12px;
  color: var(--text-secondary);
}
.dim-bar-track {
  height: 6px;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 4px;
  overflow: hidden;
  margin-top: auto;
}
.dim-bar-fill {
  height: 100%;
  background: var(--cyan);
  box-shadow: 0 0 10px var(--cyan);
  border-radius: 4px;
}

/* Panels */
.two-col-layout {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 20px;
}
@media (max-width: 1200px) {
  .two-col-layout {
    grid-template-columns: 1fr;
  }
  .glass-card.panel[style] {
    grid-column: span 1 !important;
  }
}
.panel {
  padding: 20px;
  display: flex;
  flex-direction: column;
}
.panel-header {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 20px;
}
.panel-icon {
  font-size: 20px;
  color: var(--cyan);
  background: var(--cyan-subtle);
  padding: 6px;
  border-radius: 8px;
  border: 1px solid var(--cyan-border);
}
.panel-header h2 {
  font-size: 18px;
  font-weight: 600;
  color: var(--text-primary);
  margin: 0;
}

/* Table */
.table-container {
  overflow-x: auto;
}
.data-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 14px;
  text-align: left;
}
.data-table th {
  padding: 12px 8px;
  color: var(--text-secondary);
  font-weight: 600;
  border-bottom: 1px solid var(--cyan-border);
  white-space: nowrap;
}
.data-table td {
  padding: 12px 8px;
  color: var(--text-primary);
  border-bottom: 1px dashed rgba(255,255,255,0.05);
}
.data-table tr:last-child td {
  border-bottom: none;
}
.data-table td.num {
  font-family: monospace;
  font-size: 15px;
}
.row-warning td {
  background: rgba(255, 187, 0, 0.05);
}
.row-critical td {
  background: rgba(255, 64, 96, 0.05);
}
.status-badge {
  display: inline-block;
  padding: 3px 10px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 600;
  background: rgba(255,255,255,0.1);
  color: var(--text-primary);
  border: 1px solid rgba(255,255,255,0.2);
  white-space: nowrap;
}
.status-badge.warning {
  background: rgba(255, 187, 0, 0.15);
  color: var(--accent-gold);
  border-color: rgba(255, 187, 0, 0.4);
}
.status-badge.critical {
  background: rgba(255, 64, 96, 0.15);
  color: var(--accent-red);
  border-color: rgba(255, 64, 96, 0.4);
}
.table-footer {
  margin-top: 16px;
  padding-top: 16px;
  border-top: 1px dashed rgba(255,255,255,0.1);
  display: flex;
  gap: 20px;
  font-size: 13px;
  color: var(--text-secondary);
  flex-wrap: wrap;
}
.table-footer .warning-text { color: var(--accent-gold); display: flex; align-items: center; gap: 4px; }
.table-footer .info-text { color: var(--cyan); display: flex; align-items: center; gap: 4px; }

/* Suggestions */
.suggestions-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.suggestion-item {
  padding-bottom: 16px;
  border-bottom: 1px dashed rgba(255,255,255,0.1);
}
.suggestion-item:last-child {
  border-bottom: none;
  padding-bottom: 0;
}
.suggestion-title {
  font-size: 15px;
  font-weight: 600;
  color: var(--cyan);
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 8px;
}
.suggestion-desc {
  font-size: 13px;
  color: var(--text-primary);
  line-height: 1.5;
  margin-bottom: 10px;
}
.suggestion-meta {
  display: flex;
  gap: 12px;
  font-size: 12px;
}
.meta-tag {
  color: var(--text-secondary);
  background: rgba(255,255,255,0.05);
  padding: 2px 8px;
  border-radius: 4px; 
  border: 1px solid rgba(255,255,255,0.1);
}
.meta-priority {
  color: var(--text-secondary);
  display: flex; align-items: center;
}
.meta-priority.high { color: var(--accent-red); }
.meta-priority.medium { color: var(--accent-gold); }
.meta-time {
  color: rgba(255,255,255,0.3);
  margin-left: auto;
}

/* Trends */
.trends-layout {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 20px;
}
@media (max-width: 1200px) {
  .trends-layout { grid-template-columns: 1fr; }
}
.chart-wrapper {
  display: flex;
  height: 180px;
  margin-top: 16px;
  gap: 12px;
}
.y-axis {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding-bottom: 24px; /* account for x-axis space */
  color: var(--text-secondary);
  font-size: 11px;
  text-align: right;
  min-width: 24px;
}
.mock-chart-container {
  flex: 1;
  display: flex;
  flex-direction: column;
}
.mock-chart-area {
  flex: 1;
  border-left: 1px solid var(--cyan-border);
  border-bottom: 1px solid var(--cyan-border);
  background: linear-gradient(to top, rgba(0,0,0,0.2), transparent);
  display: flex;
  align-items: flex-end;
  justify-content: space-around;
  padding: 0 10px;
}
.bars-inner {
  display: flex;
  align-items: flex-end;
  gap: 4px;
  height: 100%;
}
.x-axis-labels {
  display: flex;
  justify-content: space-around;
  padding: 0 10px;
  margin-top: 8px;
  color: var(--text-secondary);
  font-size: 12px;
}
.x-axis-labels span {
  width: 32px;
  text-align: center;
}
.bar {
  width: 12px;
  border-radius: 4px 4px 0 0;
  transition: height 0.3s;
}
.bar.eff {
  background: linear-gradient(to top, rgba(0, 240, 255, 0.2), var(--cyan));
  box-shadow: 0 0 10px var(--cyan-glow);
}
.bar.fat {
  background: linear-gradient(to top, rgba(255, 64, 96, 0.2), var(--accent-red));
}
.chart-legend {
  display: flex;
  gap: 20px;
  font-size: 13px;
  color: var(--text-secondary);
  margin-top: 16px;
  justify-content: center;
}
.leg-item { display: flex; align-items: center; gap: 6px; }
.dot { width: 10px; height: 10px; border-radius: 50%; }
.leg-item.eff .dot { background: var(--cyan); box-shadow: 0 0 5px var(--cyan); }
.leg-item.fat .dot { background: var(--accent-red); box-shadow: 0 0 5px var(--accent-red); }
.chart-insight {
  margin-top: 16px;
  padding-top: 16px;
  border-top: 1px dashed rgba(255,255,255,0.1);
  font-size: 14px;
  color: var(--text-primary);
  display: flex;
  align-items: center;
  gap: 8px;
}
.chart-insight .el-icon { color: var(--accent-gold); }

/* Skills Grid */
.skills-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
  margin-top: 10px;
  flex: 1;
}
.skill-box {
  background: rgba(0, 240, 255, 0.05);
  border: 1px solid var(--cyan-border);
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--text-primary);
  font-weight: 600;
  font-size: 14px;
  transition: all 0.3s;
  height: 50px;
}
.skill-box:hover {
  background: rgba(0, 240, 255, 0.15);
  box-shadow: 0 0 15px var(--cyan-glow) inset;
  color: var(--cyan);
}
.skills-footer {
  margin-top: 16px;
  font-size: 13px;
  color: var(--cyan);
  text-align: center;
}

/* Footer */
.dashboard-footer {
  display: flex;
  justify-content: space-between;
  padding: 20px 0;
  font-size: 13px;
  color: var(--text-secondary);
  border-top: 1px dashed rgba(255,255,255,0.1);
}
.dashboard-footer .highlight {
  color: var(--accent-green);
}

/* Animations */
.animate-fade-in {
  animation: fadeIn 0.6s cubic-bezier(0.4, 0, 0.2, 1);
}
@keyframes fadeIn {
  0% { opacity: 0; transform: translateY(10px); }
  100% { opacity: 1; transform: translateY(0); }
}
</style>
