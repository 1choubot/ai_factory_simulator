<script setup>
import { Setting, DataLine, Warning, Document, CircleCheck, Search, Bell, Position, Refresh, PieChart, TrendCharts, List } from '@element-plus/icons-vue'

const kpiData = [
  { label: '工艺总数', value: '86', unit: '项', icon: List, trend: '', trendVal: '' },
  { label: '审核通过率', value: '92', unit: '%', icon: CircleCheck, trend: 'up', trendVal: '↑2%' },
  { label: '偏差数', value: '7', unit: '次', icon: Warning, trend: 'down', trendVal: '↑2' },
  { label: '合理率', value: '88', unit: '%', icon: DataLine, trend: 'up', trendVal: '↑1%' },
  { label: '执行偏差', value: '12', unit: '次/周', icon: Position, trend: '', trendVal: '' },
  { label: '版本更新', value: '5', unit: '次/月', icon: Refresh, trend: '', trendVal: '' }
]

const radarData = [
  { title: '工艺覆盖', score: 95, desc: '有工艺方法占比95% · 缺失4项', percent: 95 },
  { title: '审核状态', score: 92, desc: '已审核79项 · 未审核7项', percent: 92 },
  { title: '工艺合理性', score: 88, desc: '合理率88% · 待优化10项', percent: 88 },
  { title: '过程符合性', score: 84, desc: '执行偏差12次 · 不符合率6%', percent: 84 },
  { title: '文档完整率', score: 91, desc: '文档完整率91% · 缺失8项', percent: 91 }
]

const tableData = [
  { name: '装配流程A', version: 'v2.1', status: '已审核', score: 92, err: 0, date: '2026-03-10', doc: '完整' },
  { name: '热处理工艺B', version: 'v1.5', status: '待审核', score: 76, err: 3, date: '-', doc: '缺参数表', warn: true },
  { name: '焊接规范C', version: 'v3.0', status: '已审核', score: 95, err: 1, date: '2026-03-12', doc: '完整' },
  { name: '质检流程D', version: 'v2.0', status: '未审核', score: 62, err: 8, date: '-', doc: '缺失', crit: true },
  { name: '包装工艺E', version: 'v1.2', status: '已审核', score: 81, err: 2, date: '2026-03-05', doc: '完整' },
  { name: '机加工艺F', version: 'v4.0', status: '已审核', score: 89, err: 0, date: '2026-03-08', doc: '完整' },
]

const suggestions = [
  { title: '审核缺失 · 热处理工艺B', desc: '热处理工艺B版本v1.5未审核，建议本周内完成审核', type: 'high', tags: ['高优先级', '审核'] },
  { title: '执行偏差 · 质检流程D', desc: '质检流程D偏差次数8次/周，建议复核工艺合理性或加强培训', type: 'high', tags: ['高优先级', '偏差'] },
  { title: '文档补全 · 热处理工艺B', desc: '缺少参数表，建议补充完整并更新版本', type: 'medium', tags: ['中优先级', '文档'] }
]
</script>

<template>
  <div class="dashboard-page">
    <!-- Header -->
    <div class="page-header">
      <div class="title-area">
        <el-icon :size="28" color="var(--cyan)"><Setting /></el-icon>
        <span class="page-title">工艺智能分析中心</span>
        <div class="title-badge">法 · 全维度分析</div>
      </div>
      <div class="time-meta">数据更新时间：2026-03-17 23:00</div>
    </div>

    <!-- KPI Row -->
    <div class="kpi-grid">
      <div v-for="(item, idx) in kpiData" :key="idx" class="glass-card kpi-card">
        <div class="kpi-top">
          <span class="kpi-label">{{ item.label }}</span>
          <el-icon :size="16" class="kpi-icon"><component :is="item.icon" /></el-icon>
        </div>
        <div class="kpi-value">
          <span class="num">{{ item.value }}</span>
          <span class="unit">{{ item.unit }}</span>
          <span v-if="item.trendVal" class="trend-badge" :class="item.trend">{{ item.trendVal }}</span>
        </div>
      </div>
    </div>

    <!-- 5 Dimensions Data -->
    <div class="five-dim-grid">
      <div v-for="(item, idx) in radarData" :key="idx" class="glass-card dim-card">
        <div class="dim-header">
          <span class="dim-title">{{ item.title }}</span>
          <span class="dim-score">{{ item.score }}</span>
        </div>
        <div class="dim-desc">{{ item.desc }}</div>
        <div class="progress-bg">
          <div class="progress-fill" :style="{ width: item.percent + '%' }"></div>
        </div>
      </div>
    </div>

    <!-- Main Content Grid: Table + Suggestions -->
    <div class="content-grid">
      <!-- Data Table -->
      <div class="glass-card table-panel">
        <div class="panel-header">
          <div class="panel-title">
            <el-icon><List /></el-icon>工艺数据表 · 多维度分析
          </div>
        </div>
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>工艺名称</th>
                <th>版本</th>
                <th>审核状态</th>
                <th>合理性评分</th>
                <th>执行偏差(次)</th>
                <th>最后审核</th>
                <th>文档状态</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="(row, idx) in tableData" :key="idx" :class="{ 'tr-warn': row.warn, 'tr-crit': row.crit }">
                <td>{{ row.name }}</td>
                <td>{{ row.version }}</td>
                <td>
                  <span class="status-badge" :class="{
                    'badge-default': row.status === '已审核',
                    'badge-warn': row.status === '待审核',
                    'badge-crit': row.status === '未审核'
                  }">{{ row.status }}</span>
                </td>
                <td class="score-td">{{ row.score }}</td>
                <td>{{ row.err }}</td>
                <td class="text-subtle">{{ row.date }}</td>
                <td>{{ row.doc }}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div class="table-footer">
          <span>🔍 共86项工艺，当前显示6项</span>
          <span>⚠️ 待审核7项，偏差高3项</span>
        </div>
      </div>

      <!-- Suggestions -->
      <div class="glass-card suggestion-panel">
        <div class="panel-header">
          <div class="panel-title">
            <el-icon><Bell /></el-icon>工艺优化建议
          </div>
        </div>
        <div class="suggestion-list">
          <div v-for="(sg, idx) in suggestions" :key="idx" class="sg-item">
            <div class="sg-title">{{ sg.title }}</div>
            <div class="sg-desc">{{ sg.desc }}</div>
            <div class="sg-tags">
              <span v-for="tag in sg.tags" :key="tag" class="sg-tag" :class="sg.type">{{ tag }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Charts Row (Mock static UI) -->
    <div class="charts-grid">
      <div class="glass-card chart-card">
        <div class="panel-header">
          <div class="panel-title"><el-icon><TrendCharts /></el-icon>工艺偏差趋势</div>
        </div>
        <div class="mock-chart-container">
          <svg width="100%" height="100%" viewBox="0 0 200 80" preserveAspectRatio="none">
            <defs>
              <linearGradient id="cyanGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="var(--cyan)" stop-opacity="0.4" />
                <stop offset="100%" stop-color="var(--cyan)" stop-opacity="0" />
              </linearGradient>
            </defs>
            <polygon points="0,80 10,60 30,50 50,45 70,30 90,40 110,55 130,50 150,65 170,60 190,40 200,80" fill="url(#cyanGrad)" />
            <polyline points="0,80 10,60 30,50 50,45 70,30 90,40 110,55 130,50 150,65 170,60 190,40 200,80" stroke="var(--cyan)" stroke-width="2" fill="none" class="animated-line" />
          </svg>
        </div>
        <div class="chart-footer"><span>周偏差次数 ↑8%</span><span class="trend-badge warn">需关注</span></div>
      </div>

      <div class="glass-card chart-card">
        <div class="panel-header">
          <div class="panel-title"><el-icon><PieChart /></el-icon>工艺类型分布</div>
        </div>
        <div class="mock-pie-container">
          <div class="mock-pie"></div>
          <div class="mock-legend">
            <div><span class="dot d1"></span>装配 35%</div>
            <div><span class="dot d2"></span>检验 25%</div>
            <div><span class="dot d3"></span>机加 20%</div>
            <div><span class="dot d4"></span>热处理 20%</div>
          </div>
        </div>
      </div>

      <div class="glass-card chart-card">
        <div class="panel-header">
          <div class="panel-title"><el-icon><DataLine /></el-icon>审核状态分布</div>
        </div>
        <div class="mock-bar-container">
          <div class="bar-col"><div class="bar b1" style="height: 80%"></div><span class="blbl">已审核</span></div>
          <div class="bar-col"><div class="bar b2" style="height: 30%"></div><span class="blbl">待审核</span></div>
          <div class="bar-col"><div class="bar b3" style="height: 15%"></div><span class="blbl">未提交</span></div>
          <div class="bar-col"><div class="bar b4" style="height: 8%"></div><span class="blbl">退回</span></div>
        </div>
        <div class="chart-footer"><span>待审核7项</span><span class="trend-badge warn">需跟进</span></div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.dashboard-page {
  padding: 24px 32px;
  display: flex;
  flex-direction: column;
  gap: 20px;
  height: 100vh;
  overflow-y: auto;
}

/* Header */
.page-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  margin-bottom: 8px;
}
.title-area {
  display: flex;
  align-items: center;
  gap: 12px;
}
.page-title {
  font-size: 24px;
  font-weight: 600;
  color: var(--text-primary);
  text-shadow: 0 0 10px var(--cyan-glow);
}
.title-badge {
  background: var(--cyan-subtle);
  border: 1px solid var(--cyan-border);
  padding: 4px 12px;
  border-radius: 20px;
  color: var(--cyan);
  font-size: 14px;
}
.time-meta {
  color: var(--text-secondary);
  font-size: 13px;
}

/* KPIs */
.kpi-grid {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: 16px;
}
.kpi-card {
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.kpi-top {
  display: flex;
  justify-content: space-between;
  color: var(--text-secondary);
  font-size: 14px;
}
.kpi-icon {
  color: var(--cyan-dim);
}
.kpi-value {
  display: flex;
  align-items: baseline;
  gap: 6px;
  flex-wrap: wrap;
}
.kpi-value .num {
  font-size: 28px;
  font-weight: 700;
  color: var(--text-primary);
  text-shadow: 0 0 8px rgba(255, 255, 255, 0.2);
}
.kpi-value .unit {
  font-size: 14px;
  color: var(--text-secondary);
}

.trend-badge {
  font-size: 12px;
  padding: 2px 6px;
  border-radius: 4px;
  background: rgba(0, 255, 163, 0.1);
  color: var(--accent-green);
  border: 1px solid rgba(0, 255, 163, 0.2);
}
.trend-badge.down {
  background: rgba(255, 64, 96, 0.1);
  color: var(--accent-red);
  border-color: rgba(255, 64, 96, 0.2);
}
.trend-badge.warn {
  background: rgba(255, 187, 0, 0.1);
  color: var(--accent-gold);
  border-color: rgba(255, 187, 0, 0.2);
}

/* 5 Dims */
.five-dim-grid {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 16px;
}
.dim-card {
  padding: 18px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.dim-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.dim-title {
  font-size: 15px;
  color: var(--text-primary);
}
.dim-score {
  font-size: 24px;
  font-weight: bold;
  color: var(--cyan);
}
.dim-desc {
  font-size: 13px;
  color: var(--text-secondary);
}
.progress-bg {
  height: 6px;
  background: var(--bg-deeper);
  border-radius: 3px;
  overflow: hidden;
}
.progress-fill {
  height: 100%;
  background: linear-gradient(90deg, var(--cyan-dim), var(--cyan));
  border-radius: 3px;
  box-shadow: 0 0 8px var(--cyan-glow);
}

/* Table + Suggestions Grid */
.content-grid {
  display: grid;
  grid-template-columns: 2fr 1.2fr;
  gap: 20px;
}
.panel-header {
  margin-bottom: 16px;
  border-bottom: 1px solid var(--cyan-subtle);
  padding-bottom: 12px;
}
.panel-title {
  font-size: 16px;
  font-weight: 600;
  color: var(--text-primary);
  display: flex;
  align-items: center;
  gap: 8px;
}
.panel-title .el-icon {
  color: var(--cyan);
}

.table-panel { padding: 20px; }
.data-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 14px;
  text-align: left;
}
.data-table th {
  padding: 12px 8px;
  color: var(--text-secondary);
  font-weight: 500;
  border-bottom: 1px solid var(--cyan-border);
}
.data-table td {
  padding: 12px 8px;
  border-bottom: 1px dashed var(--cyan-subtle);
  color: var(--text-primary);
}
.tr-warn td { background: rgba(255, 187, 0, 0.04); }
.tr-crit td { background: rgba(255, 64, 96, 0.04); }

.status-badge {
  padding: 2px 8px;
  border-radius: 12px;
  font-size: 12px;
  border: 1px solid transparent;
}
.badge-default { background: var(--cyan-subtle); color: var(--cyan); border-color: var(--cyan-border); }
.badge-warn { background: rgba(255, 187, 0, 0.1); color: var(--accent-gold); border-color: rgba(255, 187, 0, 0.3); }
.badge-crit { background: rgba(255, 64, 96, 0.1); color: var(--accent-red); border-color: rgba(255, 64, 96, 0.3); }

.score-td { font-family: monospace; font-size: 16px; color: var(--cyan); }
.text-subtle { color: var(--text-secondary); }

.table-footer {
  display: flex;
  justify-content: space-between;
  margin-top: 16px;
  font-size: 13px;
  color: var(--text-secondary);
}

.suggestion-panel { padding: 20px; }
.sg-list { display: flex; flex-direction: column; gap: 16px; }
.sg-item {
  padding-bottom: 16px;
  border-bottom: 1px dashed var(--cyan-subtle);
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.sg-item:last-child { border: none; padding-bottom: 0; }
.sg-title { font-size: 15px; color: var(--text-primary); font-weight: 500; }
.sg-desc { font-size: 13px; color: var(--text-secondary); line-height: 1.5; }
.sg-tags { display: flex; gap: 8px; }
.sg-tag {
  font-size: 12px;
  padding: 2px 8px;
  border-radius: 4px;
  border: 1px solid var(--cyan-border);
  background: var(--cyan-subtle);
  color: var(--cyan);
}
.sg-tag.high {
  border-color: rgba(255, 64, 96, 0.3);
  background: rgba(255, 64, 96, 0.1);
  color: var(--accent-red);
}
.sg-tag.medium {
  border-color: rgba(255, 187, 0, 0.3);
  background: rgba(255, 187, 0, 0.1);
  color: var(--accent-gold);
}

/* Charts */
.charts-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}
.chart-card { padding: 16px 20px; }
.chart-footer {
  display: flex;
  justify-content: space-between;
  margin-top: 12px;
  font-size: 13px;
  color: var(--text-secondary);
}

/* Mock UI for charts */
.mock-chart-container {
  height: 100px;
  position: relative;
  background: linear-gradient(180deg, var(--cyan-subtle) 0%, transparent 100%);
  border-radius: 8px;
  overflow: hidden;
  margin-top: 10px;
}
.animated-line {
  stroke-dasharray: 400;
  stroke-dashoffset: 400;
  animation: drawLine 2s ease-out forwards;
}
@keyframes drawLine {
  to { stroke-dashoffset: 0; }
}

.mock-pie-container {
  display: flex;
  align-items: center;
  gap: 24px;
  height: 100px;
  margin-top: 10px;
}
.mock-pie {
  width: 80px;
  height: 80px;
  border-radius: 50%;
  background: conic-gradient(var(--cyan) 0% 35%, rgba(0,240,255,0.4) 35% 60%, var(--accent-gold) 60% 80%, var(--accent-red) 80% 100%);
  box-shadow: 0 0 15px var(--cyan-glow);
  border: 1px solid var(--cyan-border);
}
.mock-legend { display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: var(--text-secondary); }
.dot { display: inline-block; width: 10px; height: 10px; border-radius: 50%; margin-right: 6px; }
.d1 { background: var(--cyan); }
.d2 { background: rgba(0,240,255,0.4); }
.d3 { background: var(--accent-gold); }
.d4 { background: var(--accent-red); }

.mock-bar-container {
  display: flex;
  align-items: flex-end;
  justify-content: space-around;
  height: 100px;
  margin-top: 10px;
  border-bottom: 1px solid var(--cyan-subtle);
  padding-bottom: 5px;
}
.bar-col { display: flex; flex-direction: column; align-items: center; gap: 6px; width: 30px; height: 100%; justify-content: flex-end; }
.bar { width: 14px; border-radius: 4px 4px 0 0; background: var(--cyan-dim); box-shadow: 0 0 8px var(--cyan-glow); }
.b2 { background: var(--accent-gold); box-shadow: 0 0 8px rgba(255,187,0,0.3); }
.b4 { background: var(--accent-red); box-shadow: 0 0 8px rgba(255,64,96,0.3); }
.blbl { font-size: 11px; color: var(--text-secondary); }
</style>
