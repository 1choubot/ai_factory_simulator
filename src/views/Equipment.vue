<script setup>
import { Monitor, Setting, Warning, Check, Aim, Connection, Sunny, Opportunity, TopRight } from '@element-plus/icons-vue'
import { ref, onMounted, onUnmounted } from 'vue'

const kpis = ref({
  running: 142,
  runningPct: 91,
  oee: 82,
  oeeTrend: 2.2,
  mtbf: 328,
  mttr: 2.4,
  energyIndex: 0.92,
  energyTrend: -5
})

const dims = ref({
  runState: 96,
  energyEff: 79
})

function getRandomFloat(min, max, step) {
  const randomValue = Math.random() * (max - min) + min;
  let decimals = 0;
  if (step.toString().includes('.')) {
    decimals = step.toString().split('.')[1].length;
  }
  return parseFloat(randomValue.toFixed(decimals));
}

let timer = null;
onMounted(() => {
  timer = setInterval(() => {
    // 运行中：142~145，1；百分比随着数值联动
    const run = getRandomFloat(142, 145, 1);
    kpis.value.running = run;
    kpis.value.runningPct = Math.floor((run / 156) * 100);

    // OEE：82~84，0.2；百分比随着数值联动
    const oeeVal = getRandomFloat(82, 84, 0.2);
    kpis.value.oee = oeeVal;
    kpis.value.oeeTrend = parseFloat(((oeeVal - 80) / 2).toFixed(1));

    // MTBF：327~331，1
    kpis.value.mtbf = getRandomFloat(327, 331, 1);

    // MTTR：2.3~3.2，0.1
    kpis.value.mttr = getRandomFloat(2.3, 3.2, 0.1);

    // 能耗指数：0.92~0.95，0.01；百分比随着数值联动
    const energy = getRandomFloat(0.92, 0.95, 0.01);
    kpis.value.energyIndex = energy;
    kpis.value.energyTrend = parseFloat(((energy - 0.9) * 100).toFixed(0));

    // 运行状态：96~97，0.2
    dims.value.runState = getRandomFloat(96, 97, 0.2);

    // 能耗效率：79~83，0.5
    dims.value.energyEff = getRandomFloat(79, 83, 0.5);
  }, 1000);
})

onUnmounted(() => {
  if (timer) clearInterval(timer)
})
</script>

<template>
  <div class="equipment-dashboard">
    <!-- 页面标题 -->
    <div class="page-title fade-in-up" style="animation-delay: 0.1s">
      <el-icon class="title-icon-main"><Monitor /></el-icon>
      设备智能分析中心
      <span class="title-badge">表格+建议+核心图表</span>
    </div>

    <!-- 关键指标卡片 -->
    <div class="kpi-row fade-in-up" style="animation-delay: 0.2s">
      <div class="kpi-card glass-card">
        <div class="kpi-label">设备总数</div>
        <div class="kpi-value">156</div>
      </div>
      <div class="kpi-card glass-card">
        <div class="kpi-label">运行中</div>
        <div class="kpi-value">{{ kpis.running }} <span class="trend">{{ kpis.runningPct }}%</span></div>
      </div>
      <div class="kpi-card glass-card">
        <div class="kpi-label">OEE</div>
        <div class="kpi-value">{{ kpis.oee }}% <span class="trend">↑{{ kpis.oeeTrend }}%</span></div>
      </div>
      <div class="kpi-card glass-card">
        <div class="kpi-label">MTBF</div>
        <div class="kpi-value">{{ kpis.mtbf }}h</div>
      </div>
      <div class="kpi-card glass-card">
        <div class="kpi-label">MTTR</div>
        <div class="kpi-value">{{ kpis.mttr }}h <span class="trend down">↑0.3h</span></div>
      </div>
      <div class="kpi-card glass-card">
        <div class="kpi-label">能耗指数</div>
        <div class="kpi-value">{{ kpis.energyIndex }} <span class="trend">{{ kpis.energyTrend }}%</span></div>
      </div>
    </div>

    <!-- 设备五维健康卡片 -->
    <div class="five-dim-row fade-in-up" style="animation-delay: 0.3s">
      <div class="dim-card glass-card">
        <div class="dim-header"><el-icon><Setting /></el-icon>设备寿命</div>
        <div class="dim-score-large">74</div>
        <div class="dim-desc">平均机龄5.2年 · 超期3台</div>
        <div class="dim-bar-bg"><div class="dim-bar-fill" style="width:74%; background: var(--accent-purple)"></div></div>
      </div>
      <div class="dim-card glass-card">
        <div class="dim-header"><el-icon><Warning /></el-icon>保养维护</div>
        <div class="dim-score-large">88</div>
        <div class="dim-desc">保养完成率92% · 逾期2台</div>
        <div class="dim-bar-bg"><div class="dim-bar-fill" style="width:88%; background: var(--cyan)"></div></div>
      </div>
      <div class="dim-card glass-card">
        <div class="dim-header"><el-icon><Check /></el-icon>运行状态</div>
        <div class="dim-score-large">{{ dims.runState }}</div>
        <div class="dim-desc">运行率96% · 故障1台</div>
        <div class="dim-bar-bg"><div class="dim-bar-fill" :style="{width: dims.runState + '%', background: 'var(--accent-green)'}"></div></div>
      </div>
      <div class="dim-card glass-card">
        <div class="dim-header"><el-icon><Aim /></el-icon>操作合规</div>
        <div class="dim-score-large">98</div>
        <div class="dim-desc">违规记录0次/周</div>
        <div class="dim-bar-bg"><div class="dim-bar-fill" style="width:98%; background: var(--cyan)"></div></div>
      </div>
      <div class="dim-card glass-card">
        <div class="dim-header"><el-icon><Sunny /></el-icon>能耗效率</div>
        <div class="dim-score-large">{{ dims.energyEff }}</div>
        <div class="dim-desc">异常设备5台 · 节能潜力8%</div>
        <div class="dim-bar-bg"><div class="dim-bar-fill" :style="{width: dims.energyEff + '%', background: 'var(--accent-gold)'}"></div></div>
      </div>
    </div>

    <!-- 核心：左侧表格 + 右侧建议模块 -->
    <div class="two-col fade-in-up" style="animation-delay: 0.4s">
      <!-- 左侧设备数据表格 -->
      <div class="panel glass-card">
        <div class="section-title">
          <el-icon class="title-icon"><Connection /></el-icon>
          设备数据表 · 多维度分析
        </div>
        <div class="table-wrapper">
          <table class="data-table">
            <thead>
              <tr>
                <th>设备名称</th><th>状态</th><th>使用年限</th><th>保养状态</th><th>能耗(kW)</th><th>MTBF(h)</th><th>故障预测</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>3号装配机器人</td><td><span class="badge">运行</span></td><td>3.2</td><td><span class="badge">正常</span></td><td>45</td><td>420</td><td>正常</td></tr>
              <tr class="warning-row"><td>5号热处理炉</td><td><span class="badge warning">能耗异常</span></td><td>6.8</td><td><span class="badge warning">逾期7天</span></td><td class="text-warn">142</td><td>210</td><td><span class="badge warning">30天内</span></td></tr>
              <tr><td>2号加工中心</td><td><span class="badge">待机</span></td><td>4.5</td><td><span class="badge warning">保养到期</span></td><td>12</td><td>580</td><td>正常</td></tr>
              <tr class="critical-row"><td>7号空压机</td><td><span class="badge critical">故障</span></td><td>8.2</td><td><span class="badge critical">超期服役</span></td><td>98</td><td>85</td><td><span class="badge critical">立即</span></td></tr>
              <tr><td>12号冷却塔</td><td><span class="badge">运行</span></td><td>2.1</td><td><span class="badge">正常</span></td><td>34</td><td>720</td><td>正常</td></tr>
              <tr class="warning-row"><td>8号焊接机</td><td><span class="badge warning">能耗偏高</span></td><td>5.4</td><td><span class="badge">正常</span></td><td class="text-warn">76</td><td>310</td><td>正常</td></tr>
            </tbody>
          </table>
        </div>
        <div class="flex-between footer-info">
          <span>🔍 共156台，当前显示6台关键设备</span>
          <span><span class="text-warn">⚠️ 异常设备5台</span>，<span class="text-crit">故障1台</span></span>
          <span>📊 平均能耗 67.8kW</span>
        </div>
      </div>

      <!-- 右侧建议模块 -->
      <div class="suggestions-card glass-card">
        <div class="section-title" style="margin-bottom: 0;">
          <el-icon class="title-icon"><Opportunity /></el-icon>
          设备优化建议
        </div>
        <div class="suggestion-item">
          <div class="suggestion-title text-warn">⚡ 热处理炉能耗异常</div>
          <div class="suggestion-desc">5号炉能耗偏高12%，建议调整升温曲线或清理换热器</div>
          <div class="meta-tags"><span class="tag high">高优先级</span><span class="tag">能耗</span></div>
        </div>
        <div class="suggestion-item">
          <div class="suggestion-title text-crit">🔧 保养逾期提醒</div>
          <div class="suggestion-desc">2号、8号设备超过保养周期，建议本周安排检修</div>
          <div class="meta-tags"><span class="tag high">高优先级</span><span class="tag">保养</span></div>
        </div>
        <div class="suggestion-item">
          <div class="suggestion-title">🔄 超期服役评估</div>
          <div class="suggestion-desc">7号空压机已超设计寿命，建议大修或更换规划</div>
          <div class="meta-tags"><span class="tag medium">中优先级</span><span class="tag">寿命</span></div>
        </div>
        <div class="flex-between" style="margin-top: auto; padding-top: 10px;">
          <span>📋 共5条待处理</span>
          <span class="view-all">查看全部 <el-icon><TopRight /></el-icon></span>
        </div>
      </div>
    </div>

    <!-- 底部：三个核心图表 -->
    <div class="bottom-charts fade-in-up" style="animation-delay: 0.5s">
      <!-- 设备类型分布饼图 -->
      <div class="chart-item glass-card">
        <div class="chart-title"><div class="title-icon-small"></div> 设备类型分布</div>
        <div class="pie-container">
          <div class="pie-chart"></div>
          <div class="pie-labels">
            <div><span class="dot" style="background: var(--cyan)"></span> 装配 40%</div>
            <div><span class="dot" style="background: var(--accent-purple)"></span> 加工 25%</div>
            <div><span class="dot" style="background: var(--accent-red)"></span> 热处理 15%</div>
            <div><span class="dot" style="background: var(--accent-gold)"></span> 其他 20%</div>
          </div>
        </div>
      </div>
      <!-- 能耗TOP5柱状图 -->
      <div class="chart-item glass-card">
        <div class="chart-title"><div class="title-icon-small"></div> 能耗TOP5设备 (kW)</div>
        <div class="bar-chart">
          <div class="bar-group"><div class="bar" style="height:90%; background: var(--accent-red)"></div><span class="bar-label">热处理</span></div>
          <div class="bar-group"><div class="bar" style="height:70%; background: var(--accent-gold)"></div><span class="bar-label">空压机</span></div>
          <div class="bar-group"><div class="bar" style="height:60%;"></div><span class="bar-label">焊接机</span></div>
          <div class="bar-group"><div class="bar" style="height:50%;"></div><span class="bar-label">加工中心</span></div>
          <div class="bar-group"><div class="bar" style="height:40%;"></div><span class="bar-label">冷却塔</span></div>
        </div>
        <div class="flex-between" style="margin-top: 8px;"><span>热处理炉 142kW</span><span class="badge warning">异常</span></div>
      </div>
      <!-- OEE趋势折线图 -->
      <div class="chart-item glass-card">
        <div class="chart-title"><div class="title-icon-small"></div> OEE趋势 (本周)</div>
        <div class="line-chart">
          <svg width="100%" height="100%" viewBox="0 0 200 80" preserveAspectRatio="none">
            <polyline points="10,60 30,50 50,45 70,30 90,40 110,35 130,50 150,55 170,40 190,50" stroke="var(--cyan)" stroke-width="3" fill="none" stroke-linejoin="round" stroke-linecap="round"/>
            <!-- 渐变阴影 -->
            <polygon points="10,80 10,60 30,50 50,45 70,30 90,40 110,35 130,50 150,55 170,40 190,50 190,80" fill="url(#blue-grad)" opacity="0.3"/>
            <defs>
              <linearGradient id="blue-grad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="var(--cyan)" stop-opacity="0.8"/>
                <stop offset="100%" stop-color="var(--cyan)" stop-opacity="0"/>
              </linearGradient>
            </defs>
          </svg>
        </div>
        <div class="flex-between"><span>周一 至 周日</span><span>平均82%</span></div>
      </div>
    </div>

    <!-- 底部信息栏 -->
    <div class="dashboard-footer fade-in-up" style="animation-delay: 0.6s">
      <span>数据更新时间：2026-03-17 21:00</span>
      <span>模型建议采纳率 <span style="color:var(--cyan)">81%</span> · 本周设备优化效益：OEE<span style="color:var(--accent-green)">↑1.2%</span> 能耗<span style="color:var(--accent-green)">↓3.5%</span></span>
    </div>

  </div>
</template>

<style scoped>
.equipment-dashboard {
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 24px;
  height: 100%;
  overflow-y: auto;
}

.page-title {
  font-size: 28px;
  font-weight: 700;
  color: var(--text-primary);
  display: flex;
  align-items: center;
  gap: 12px;
  text-shadow: 0 0 10px var(--cyan-glow);
}
.title-icon-main {
  color: var(--cyan);
  font-size: 1.2em;
}
.title-badge {
  background: rgba(0, 240, 255, 0.1);
  border: 1px solid var(--cyan-border);
  border-radius: 40px;
  padding: 6px 18px;
  font-size: 16px;
  font-weight: 500;
  color: var(--cyan);
  box-shadow: 0 0 15px var(--cyan-glow);
}

/* 关键指标卡片 */
.kpi-row {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: 16px;
}
.kpi-card {
  padding: 16px 20px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.kpi-label {
  font-size: 14px;
  color: var(--text-secondary);
  font-weight: 500;
}
.kpi-value {
  font-size: 28px;
  font-weight: 700;
  color: var(--text-primary);
  display: flex;
  align-items: baseline;
  gap: 8px;
  flex-wrap: nowrap;
  white-space: nowrap;
}
.trend {
  font-size: 14px;
  font-weight: 600;
  padding: 2px 8px;
  background: rgba(0, 255, 163, 0.1);
  border: 1px solid rgba(0, 255, 163, 0.3);
  border-radius: 40px;
  color: var(--accent-green);
}
.trend.down {
  background: rgba(255, 64, 96, 0.1);
  border-color: rgba(255, 64, 96, 0.3);
  color: var(--accent-red);
}

/* 设备五维健康卡片 */
.five-dim-row {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 16px;
}
.dim-card {
  padding: 20px 16px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.dim-header {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 18px;
  font-weight: 600;
  color: var(--cyan);
}
.dim-score-large {
  font-size: 36px;
  font-weight: 700;
  color: var(--text-primary);
  line-height: 1;
  text-shadow: 0 0 15px rgba(255, 255, 255, 0.2);
}
.dim-desc {
  font-size: 13px;
  color: var(--text-secondary);
}
.dim-bar-bg {
  height: 6px;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 10px;
  overflow: hidden;
  margin-top: auto;
}
.dim-bar-fill {
  height: 100%;
  border-radius: 10px;
  box-shadow: 0 0 10px currentColor;
}

/* 两列布局：表格 + 建议模块 */
.two-col {
  display: grid;
  grid-template-columns: 1.8fr 1.2fr;
  gap: 24px;
}
.panel {
  padding: 20px;
  display: flex;
  flex-direction: column;
}
.section-title {
  font-size: 18px;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 20px;
  display: flex;
  align-items: center;
  gap: 10px;
}
.title-icon {
  color: var(--cyan);
  font-size: 1.2em;
  filter: drop-shadow(0 0 5px var(--cyan));
}

/* 设备数据表格 */
.table-wrapper {
  overflow-x: auto;
}
.data-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 14px;
}
.data-table th {
  text-align: left;
  padding: 12px;
  background: rgba(0, 240, 255, 0.05);
  border-bottom: 1px solid var(--cyan-border);
  color: var(--cyan);
  font-weight: 600;
  white-space: nowrap;
}
.data-table td {
  padding: 12px;
  border-bottom: 1px solid rgba(255,255,255,0.05);
  color: var(--text-primary);
}
.data-table tr:hover td {
  background: rgba(0, 240, 255, 0.03);
}
.data-table .warning-row td {
  background: rgba(255, 187, 0, 0.05);
}
.data-table .critical-row td {
  background: rgba(255, 64, 96, 0.05);
}
.badge {
  background: rgba(255,255,255,0.1);
  border: 1px solid rgba(255,255,255,0.2);
  border-radius: 30px;
  padding: 4px 12px;
  font-size: 12px;
  white-space: nowrap;
  color: var(--text-primary);
}
.badge.warning {
  background: rgba(255, 187, 0, 0.15);
  border-color: rgba(255, 187, 0, 0.4);
  color: var(--accent-gold);
}
.badge.critical {
  background: rgba(255, 64, 96, 0.15);
  border-color: rgba(255, 64, 96, 0.4);
  color: var(--accent-red);
}
.text-warn { color: var(--accent-gold); }
.text-crit { color: var(--accent-red); }

.footer-info {
  margin-top: 16px;
  padding-top: 16px;
  border-top: 1px dashed rgba(255,255,255,0.1);
  color: var(--text-secondary);
  font-size: 13px;
}

/* 建议模块样式 */
.suggestions-card {
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.suggestion-item {
  border-bottom: 1px dashed rgba(255,255,255,0.1);
  padding-bottom: 16px;
}
.suggestion-item:last-of-type {
  border-bottom: none;
}
.suggestion-title {
  font-weight: 600;
  font-size: 15px;
  display: flex;
  align-items: center;
  gap: 8px;
}
.suggestion-desc {
  font-size: 13px;
  color: var(--text-secondary);
  margin: 8px 0;
  line-height: 1.5;
}
.meta-tags {
  display: flex;
  gap: 10px;
  font-size: 12px;
}
.tag {
  background: rgba(255,255,255,0.05);
  border: 1px solid rgba(255,255,255,0.1);
  border-radius: 4px;
  padding: 2px 8px;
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
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 13px;
  transition: text-shadow 0.3s;
}
.view-all:hover {
  text-shadow: 0 0 8px var(--cyan);
}

/* 底部图表行 (三个核心图表) */
.bottom-charts {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
}
.chart-item {
  padding: 20px;
  display: flex;
  flex-direction: column;
}
.chart-title {
  font-weight: 600;
  font-size: 16px;
  color: var(--text-primary);
  margin-bottom: 16px;
  display: flex;
  align-items: center;
  gap: 8px;
}
.title-icon-small {
  width: 4px;
  height: 16px;
  background: var(--cyan);
  border-radius: 2px;
  box-shadow: 0 0 8px var(--cyan);
}

/* 纯CSS饼图替代 */
.pie-container {
  display: flex;
  align-items: center;
  gap: 24px;
  flex: 1;
}
.pie-chart {
  width: 90px;
  height: 90px;
  border-radius: 50%;
  background: conic-gradient(
    var(--cyan) 0% 40%, 
    var(--accent-purple) 40% 65%, 
    var(--accent-red) 65% 80%, 
    var(--accent-gold) 80% 100%
  );
  box-shadow: 0 0 20px rgba(0, 0, 0, 0.5), inset 0 0 20px rgba(0,0,0,0.5);
  border: 2px solid rgba(255,255,255,0.05);
  position: relative;
}
.pie-chart::after {
  content: '';
  position: absolute;
  inset: 15px;
  background: var(--bg-dark);
  border-radius: 50%;
  box-shadow: inset 0 0 10px rgba(0,0,0,0.8);
}
.pie-labels {
  display: flex;
  flex-direction: column;
  gap: 8px;
  font-size: 13px;
  color: var(--text-secondary);
}
.pie-labels div {
  display: flex;
  align-items: center;
  gap: 8px;
}
.dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  box-shadow: 0 0 5px currentColor;
}

/* 简单柱状图柱子 */
.bar-chart {
  display: flex;
  align-items: flex-end;
  gap: 16px;
  height: 100px;
  padding-bottom: 10px;
  border-bottom: 1px solid rgba(255,255,255,0.1);
  flex: 1;
}
.bar-group {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  height: 100%;
  justify-content: flex-end;
}
.bar {
  width: 100%;
  max-width: 24px;
  background: var(--cyan);
  border-radius: 4px 4px 0 0;
  box-shadow: 0 0 10px currentColor;
  opacity: 0.8;
  transition: all 0.3s;
}
.bar:hover {
  opacity: 1;
  transform: scaleY(1.05);
  transform-origin: bottom;
}
.bar-label {
  font-size: 12px;
  color: var(--text-secondary);
  white-space: nowrap;
}

/* 简单折线图区域 */
.line-chart {
  flex: 1;
  background: rgba(0, 0, 0, 0.2);
  border-radius: 8px;
  margin-bottom: 12px;
  position: relative;
  overflow: hidden;
}

.flex-between {
  display: flex;
  justify-content: space-between;
  align-items: center;
  color: var(--text-secondary);
  font-size: 13px;
}

/* 底部横幅 */
.dashboard-footer {
  margin-top: auto;
  font-size: 13px;
  color: var(--text-secondary);
  border-top: 1px dashed rgba(255,255,255,0.1);
  padding-top: 16px;
  display: flex;
  justify-content: space-between;
}
</style>
