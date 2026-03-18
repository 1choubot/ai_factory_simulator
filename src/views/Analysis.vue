<script setup>
import { useFactoryStore } from '../stores/factory'
import { ref, onMounted, onUnmounted, computed } from 'vue'

const store = useFactoryStore()

function getRandomFloat(min, max, step) {
  const randomValue = Math.random() * (max - min) + min;
  let decimals = 0;
  if (step.toString().includes('.')) {
    decimals = step.toString().split('.')[1].length;
  }
  return parseFloat(randomValue.toFixed(decimals));
}

// 顶部六大关键指标 (严格匹配线框图)
const topIndicators = ref([
  { name: '人·疲劳指数', value: '27', unit: '', trend: '↑5%', trendClass: 'up' },
  { name: '机·OEE', value: '82', unit: '%', trend: '↑1.2%', trendClass: 'up' },
  { name: '料·库存周转', value: '4.5', unit: 'd', trend: '↓0.3d', trendClass: 'down' },
  { name: '法·工艺偏差', value: '3', unit: '', trend: '+1', trendClass: 'down' },
  { name: '环·环境指数', value: '92', unit: '', trend: '正常', trendClass: 'normal' },
  { name: '系统·数据量', value: '1.2', unit: 'TB', trend: '+0.3TB', trendClass: 'up' },
])

const oeeValue = ref(82);

let timer = null;
onMounted(() => {
  timer = setInterval(() => {
    // 1. 人-疲劳指数：27~30，0.5；百分比随着数值联动
    const fatigue = getRandomFloat(27, 30, 0.5);
    topIndicators.value[0].value = fatigue.toString();
    topIndicators.value[0].trend = '↑' + ((fatigue - 20) * 0.5).toFixed(1) + '%';
    
    // 2. 机-OEE：82~84，0.2；百分比随着数值联动
    const oee = getRandomFloat(82, 84, 0.2);
    oeeValue.value = oee;
    topIndicators.value[1].value = oee.toString();
    topIndicators.value[1].trend = '↑' + ((oee - 80) / 2).toFixed(1) + '%';

    // 3. 料- 周转天数：4.5~5.1，0.2；百分比随着数值联动
    const days = getRandomFloat(4.5, 5.1, 0.2);
    topIndicators.value[2].value = days.toString();
    topIndicators.value[2].trend = '↓' + ((5.2 - days) * 5).toFixed(1) + '%';

    // 4. 环-环境综合指数：90~94，1；百分比随着数值联动
    const env = getRandomFloat(90, 94, 1);
    topIndicators.value[4].value = env.toString();
    topIndicators.value[4].trend = '↑' + ((env - 85)).toFixed(0) + '%';
  }, 1000);
});

onUnmounted(() => {
  if (timer) clearInterval(timer);
});

</script>

<template>
  <div class="analysis-page">
    <!-- 页面标题 -->
    <header class="page-title-row">
      <div class="title-left">
        <el-icon :size="28" class="title-icon"><DataAnalysis /></el-icon>
        <h2>智能分析中心</h2>
        <span class="title-badge">多维度数据洞察</span>
      </div>
      <div class="overall-badge glass-card">
        综合评分：<span>{{ store.overallScore }}</span>
      </div>
    </header>

    <!-- 顶部关键指标卡片（全维度概览）: 6个指标 -->
    <div class="top-indicators">
      <div v-for="(ind, index) in topIndicators" :key="index" class="indicator-card glass-card">
        <div class="ind-name">{{ ind.name }}</div>
        <div class="ind-value">
          {{ ind.value }}<span class="unit">{{ ind.unit }}</span>
        </div>
        <span class="badge" :class="ind.trendClass">{{ ind.trend }}</span>
      </div>
    </div>

    <!-- 3x2 分析网格：五维度 + 系统告警 -->
    <div class="analysis-grid">
      <!-- 1. 人 -->
      <div class="analysis-card glass-card">
        <div class="card-header">
          <div class="card-icon"><el-icon><User /></el-icon></div>
          <span class="card-title">人 · 分析</span>
        </div>
        <div class="card-stats">
          <span>疲劳预警 3</span>
          <span>平均经验 7.8年</span>
        </div>
        <div class="chart-container">
          <div class="flex-row">
            <div class="mini-chart-box" style="flex: 1">
              <div class="mini-chart" style="height:60px; display:flex; align-items:center; justify-content:center; width:100%;">
                <svg width="100%" height="40" viewBox="0 0 100 40" preserveAspectRatio="none">
                  <polyline points="0,30 10,20 20,25 30,15 40,20 50,10 60,20 70,15 80,25 90,20 100,30" stroke="#4facfe" stroke-width="2" fill="none"/>
                </svg>
              </div>
              <div class="mini-label">疲劳趋势 (周)</div>
            </div>
            <div class="mini-pie-box" style="width: 80px;">
              <div class="css-pie" style="background: conic-gradient(#f0ad4e 0% 70%, rgba(255,255,255,0.1) 70% 100%); width: 50px; height: 50px;"></div>
              <div class="mini-label">技能分布</div>
            </div>
          </div>
          <div class="progress-box" style="margin-top: 12px;">
            <div class="indicator"><span>培训覆盖率</span><span>96%</span></div>
            <el-progress :percentage="96" :show-text="false" color="#4facfe" />
          </div>
        </div>
      </div>

      <!-- 2. 机 -->
      <div class="analysis-card glass-card">
        <div class="card-header">
          <div class="card-icon"><el-icon><Monitor /></el-icon></div>
          <span class="card-title">机 · 分析</span>
        </div>
        <div class="card-stats">
          <span>OEE {{ oeeValue }}%</span>
          <span>故障率 1.2%</span>
        </div>
        <div class="chart-container">
          <div class="flex-row" style="flex-direction: column; align-items: stretch; gap: 8px;">
             <div class="mini-chart-box" style="flex: 1">
               <div class="css-bar-chart" style="height: 60px;">
                 <div class="bar" style="height: 40%; background: #43e97b"></div>
                 <div class="bar" style="height: 60%; background: #43e97b"></div>
                 <div class="bar" style="height: 90%; background: #43e97b"></div>
                 <div class="bar" style="height: 50%; background: #43e97b"></div>
                 <div class="bar" style="height: 30%; background: #43e97b"></div>
                 <div class="bar" style="height: 100%; background: #43e97b"></div>
               </div>
               <div class="mini-label">能耗TOP5 (kW)</div>
             </div>
             <div class="flex-row" style="justify-content: center; gap: 16px;">
               <span class="badge outline">MTBF 328h</span>
               <span class="badge outline">MTTR 2.4h</span>
             </div>
          </div>
          <div class="progress-box" style="margin-top: 8px;">
            <div class="indicator"><span>运行中 142/156</span><span>91%</span></div>
            <el-progress :percentage="91" :show-text="false" color="#43e97b" />
          </div>
        </div>
      </div>

      <!-- 3. 料 -->
      <div class="analysis-card glass-card">
        <div class="card-header">
          <div class="card-icon"><el-icon><Box /></el-icon></div>
          <span class="card-title">料 · 分析</span>
        </div>
        <div class="card-stats">
          <span>库存预警 2</span>
          <span>周转 4.5d</span>
        </div>
        <div class="chart-container">
          <div class="flex-row">
            <div class="mini-chart-box" style="flex: 1">
               <div class="css-bar-chart" style="height: 60px; gap: 4px; align-items: flex-end;">
                 <div class="bar wide" style="height: 60%; width: 30%; background: #f0ad4e"></div>
                 <div class="bar wide" style="height: 40%; width: 30%; background: #f0ad4e"></div>
                 <div class="bar wide" style="height: 70%; width: 30%; background: #f0ad4e"></div>
               </div>
               <div class="mini-label">库存水平 (A/B/C)</div>
            </div>
            <div class="mini-pie-box" style="width: 80px;">
              <div class="css-pie" style="background: conic-gradient(#f0ad4e 0% 60%, rgba(255,255,255,0.1) 60% 100%); width: 50px; height: 50px;"></div>
              <div class="mini-label">过期风险</div>
            </div>
          </div>
          <div class="progress-box" style="margin-top: 15px;">
            <div class="indicator"><span>合格率 98.7%</span><span style="color:#43e97b;">↑0.3%</span></div>
            <el-progress :percentage="98.7" :show-text="false" color="#f0ad4e" />
          </div>
        </div>
      </div>

      <!-- 4. 法 -->
      <div class="analysis-card glass-card">
        <div class="card-header">
          <div class="card-icon"><el-icon><Setting /></el-icon></div>
          <span class="card-title">法 · 分析</span>
        </div>
        <div class="card-stats">
          <span>偏差 3项</span>
          <span>审核率 92%</span>
        </div>
        <div class="chart-container">
          <div class="flex-row">
            <div class="mini-chart-box" style="flex: 1">
              <div class="mini-chart" style="height: 60px; display: flex; align-items: center; width: 100%; border: none;">
                 <svg width="100%" height="40" viewBox="0 0 100 20" preserveAspectRatio="none">
                    <line x1="0" y1="10" x2="100" y2="10" stroke="#a18cd1" stroke-width="2" stroke-dasharray="4 2"/>
                    <circle cx="20" cy="8" r="3" fill="#a18cd1" stroke="#222" stroke-width="1"/>
                    <circle cx="50" cy="12" r="3" fill="#a18cd1" stroke="#222" stroke-width="1"/>
                    <circle cx="80" cy="6" r="3" fill="#a18cd1" stroke="#222" stroke-width="1"/>
                 </svg>
              </div>
              <div class="mini-label">偏差点分布</div>
            </div>
            <div class="mini-value-box" style="width: 80px;">
               <div class="val">3</div>
               <div class="lbl">偏差数</div>
            </div>
          </div>
          <div class="progress-box" style="margin-top: 15px;">
            <div class="indicator"><span>工艺文档完整率</span><span>95%</span></div>
            <el-progress :percentage="95" :show-text="false" color="#a18cd1" />
          </div>
        </div>
      </div>

      <!-- 5. 环 -->
      <div class="analysis-card glass-card">
        <div class="card-header">
          <div class="card-icon"><el-icon><Odometer /></el-icon></div>
          <span class="card-title">环 · 分析</span>
        </div>
        <div class="card-stats">
          <span>温湿度 正常</span>
          <span>噪音 超标1</span>
        </div>
        <div class="chart-container">
          <div class="flex-row">
            <div class="mini-chart-box" style="flex: 1">
               <div class="mini-chart" style="height: 60px; display: flex; align-items: center; justify-content: center; width: 100%;">
                 <svg width="100%" height="40" viewBox="0 0 100 40" preserveAspectRatio="none">
                   <polyline points="0,20 10,18 20,22 30,19 40,24 50,21 60,27 70,25 80,30 90,28 100,32" stroke="#00f2fe" stroke-width="2" fill="none"/>
                 </svg>
               </div>
               <div class="mini-label">温度趋势</div>
            </div>
            <div class="mini-pie-box" style="width: 80px;">
              <div class="css-pie" style="background: conic-gradient(#00f2fe 0% 85%, rgba(255,255,255,0.1) 85% 100%); width: 50px; height: 50px;"></div>
              <div class="mini-label">合规率</div>
            </div>
          </div>
          <div class="progress-box" style="margin-top: 15px;">
            <div class="indicator"><span>防爆达标</span><span>100%</span></div>
            <el-progress :percentage="100" :show-text="false" color="#00f2fe" />
          </div>
        </div>
      </div>

      <!-- 6. 系统自分析 -->
      <div class="analysis-card glass-card">
        <div class="card-header">
          <div class="card-icon"><el-icon><Cpu /></el-icon></div>
          <span class="card-title">系统 · 自分析</span>
        </div>
        <div class="card-stats">
          <span>数据量 1.2TB</span>
          <span>采纳率 82%</span>
        </div>
        <div class="chart-container">
          <div class="flex-row">
            <div class="mini-chart-box" style="flex: 1">
               <div class="mini-chart" style="height: 60px; display: flex; align-items: center; justify-content: center; width: 100%;">
                 <svg width="100%" height="40" viewBox="0 0 100 40" preserveAspectRatio="none">
                   <polyline points="0,35 20,30 40,20 60,25 80,10 100,5" stroke="#4facfe" stroke-width="2" fill="none"/>
                 </svg>
               </div>
               <div class="mini-label">模型误差下降</div>
            </div>
            <div class="mini-value-box" style="width: 80px;">
               <div class="val" style="font-size: 18px;">V2.3</div>
               <div class="lbl">模型版本</div>
            </div>
          </div>
          <div class="progress-box" style="margin-top: 15px;">
            <div class="indicator"><span>系统稳定性</span><span>99.9%</span></div>
            <el-progress :percentage="99.9" :show-text="false" color="#4facfe" />
          </div>
        </div>
      </div>
    </div>

    <!-- 底部综合趋势对比（纯CSS柱状图） -->
    <div class="full-width-chart glass-card">
      <div class="card-header full-header">
        <div class="card-title">综合趋势对比</div>
      </div>
      <div class="css-trend-comparison">
         <div class="trend-col">
            <div class="trend-bar-wrapper">
               <div class="trend-bar" style="height: 75%; background: #4facfe;"></div>
            </div>
            <span class="trend-label">人效</span>
         </div>
         <div class="trend-col">
            <div class="trend-bar-wrapper">
               <div class="trend-bar" style="height: 82%; background: #43e97b;"></div>
            </div>
            <span class="trend-label">OEE</span>
         </div>
         <div class="trend-col">
            <div class="trend-bar-wrapper">
               <div class="trend-bar" style="height: 88%; background: #f0ad4e;"></div>
            </div>
            <span class="trend-label">良率</span>
         </div>
         <div class="trend-col">
            <div class="trend-bar-wrapper">
               <div class="trend-bar" style="height: 60%; background: #a18cd1;"></div>
            </div>
            <span class="trend-label">能耗</span>
         </div>
         <div class="trend-col">
            <div class="trend-bar-wrapper">
               <div class="trend-bar" style="height: 40%; background: #00f2fe;"></div>
            </div>
            <span class="trend-label">偏差</span>
         </div>
      </div>
    </div>

  </div>
</template>

<style scoped>
.analysis-page {
  display: flex;
  flex-direction: column;
  gap: 20px;
  animation: fadeInUp 0.5s ease both;
}

/* 标题区 */
.page-title-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.title-left {
  display: flex;
  align-items: center;
  gap: 12px;
}

.title-icon {
  background: rgba(79, 172, 254, 0.15);
  color: #4facfe;
  padding: 8px;
  border-radius: 12px;
}

.title-left h2 {
  font-size: 24px;
  font-weight: 700;
  color: #fff;
  margin: 0;
}

.title-badge {
  background: rgba(79, 172, 254, 0.2);
  border: 1px solid rgba(79, 172, 254, 0.4);
  color: #4facfe;
  border-radius: 40px;
  padding: 4px 12px;
  font-size: 13px;
}

.overall-badge {
  padding: 10px 20px;
  border-radius: 30px;
  font-size: 14px;
  display: flex;
  align-items: center;
  gap: 8px;
}
.overall-badge span {
  font-size: 24px;
  font-weight: bold;
  color: #4facfe;
}

/* 顶部指标 (6个) */
.top-indicators {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: 16px;
}

.indicator-card {
  padding: 16px;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  position: relative;
  overflow: hidden;
}

.ind-name {
  font-size: 13px;
  color: var(--text-secondary);
  margin-bottom: 8px;
}

.ind-value {
  font-size: 26px;
  font-weight: 700;
  color: #fff;
}

.ind-value .unit {
  font-size: 12px;
  color: var(--text-secondary);
  margin-left: 4px;
}

.badge {
  margin-top: 8px;
  font-size: 12px;
  padding: 2px 8px;
  border-radius: 20px;
  background: rgba(255,255,255,0.1);
}

.badge.outline {
  background: transparent;
  border: 1px solid rgba(255,255,255,0.3);
  color: #fff;
}

.badge.up { color: #43e97b; background: rgba(67, 233, 123, 0.15); }
.badge.down { color: #ff453a; background: rgba(255, 69, 58, 0.15); }
.badge.normal { color: #4facfe; background: rgba(79, 172, 254, 0.15); }

/* 分析网格 3x2 */
.analysis-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}

.analysis-card {
  padding: 18px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.card-header {
  display: flex;
  align-items: center;
  gap: 10px;
  border-bottom: 1px dashed rgba(255,255,255,0.1);
  padding-bottom: 10px;
}

.card-icon {
  width: 32px;
  height: 32px;
  background: rgba(79, 172, 254, 0.1);
  color: #4facfe;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.warning-icon {
  color: #f0ad4e;
  background: rgba(240, 173, 78, 0.1);
}

.card-title {
  font-size: 16px;
  font-weight: 600;
  color: #fff;
}

.card-stats {
  display: flex;
  justify-content: space-between;
  font-size: 12px;
  color: var(--text-secondary);
  background: rgba(0,0,0,0.2);
  padding: 6px 12px;
  border-radius: 20px;
}

/* 伪迷你图表系统 */
.chart-container {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.flex-row {
  display: flex;
  gap: 16px;
  align-items: center;
  height: 80px;
}

.mini-chart-box {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.mini-label {
  font-size: 12px;
  color: var(--text-secondary);
  margin-top: 6px;
}

.mini-pie-box {
  width: 80px;
  display: flex;
  flex-direction: column;
  align-items: center;
}
.css-pie {
  width: 50px;
  height: 50px;
  border-radius: 50%;
  /* 镂空变成更优雅的环形圆状 */
  -webkit-mask: radial-gradient(transparent 55%, black 56%);
  mask: radial-gradient(transparent 55%, black 56%);
}

/* CSS 柱状图 */
.css-bar-chart {
  width: 100%;
  height: 50px;
  display: flex;
  align-items: flex-end;
  justify-content: space-around;
  background: rgba(255,255,255,0.05);
  border-radius: 8px;
  padding: 4px;
}
.css-bar-chart .bar {
  width: 12px;
  background: #4facfe;
  border-radius: 4px 4px 0 0;
}
.css-bar-chart .bar.wide {
  width: 20px;
}

/* CSS 折线缩略图 */
.css-line-chart {
  width: 100%;
  height: 50px;
  position: relative;
  background: rgba(255,255,255,0.05);
  border-radius: 8px;
}
.line-point {
  position: absolute;
  width: 6px;
  height: 6px;
  background: #4facfe;
  border-radius: 50%;
}
.css-line-chart .line-point:nth-child(1) { left: 10%; }
.css-line-chart .line-point:nth-child(2) { left: 35%; }
.css-line-chart .line-point:nth-child(3) { left: 60%; }
.css-line-chart .line-point:nth-child(4) { left: 85%; }

/* CSS 散点缩略图 */
.css-scatter-chart {
  width: 100%;
  height: 50px;
  position: relative;
  background: rgba(255,255,255,0.05);
  border-radius: 8px;
  border-bottom: 1px dashed rgba(255,255,255,0.2);
}
.scatter-point {
  position: absolute;
  width: 8px;
  height: 8px;
  background: #f0ad4e;
  border-radius: 50%;
}

/* 纯数值 Box */
.mini-value-box {
  width: 80px;
  background: rgba(255,255,255,0.05);
  border-radius: 8px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  height: 60px;
}
.mini-value-box .val {
  font-size: 20px;
  font-weight: bold;
  color: #ff453a;
}
.mini-value-box .lbl {
  font-size: 11px;
  color: var(--text-secondary);
}

.progress-box {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.indicator {
  display: flex;
  justify-content: space-between;
  font-size: 12px;
  color: #fff;
}

/* 建议列表 */
.suggestion-panel {
  justify-content: flex-start;
}
.suggestions-list-mini {
  display: flex;
  flex-direction: column;
  gap: 8px;
  flex: 1;
}
.sug-item {
  font-size: 12px;
  padding: 6px 10px;
  background: rgba(0,0,0,0.2);
  border-radius: 6px;
  display: flex;
  gap: 6px;
  border-left: 2px solid transparent;
}
.sug-danger { border-left-color: #ff453a; }
.sug-warning { border-left-color: #f0ad4e; }
.sug-info { border-left-color: #4facfe; }

.sug-mod {
  font-weight: bold;
  opacity: 0.8;
}
.sug-text {
  flex: 1;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  color: #eee;
}
.empty-sug {
  font-size: 13px;
  color: var(--text-secondary);
  text-align: center;
  margin-top: 20px;
}
.more-sug {
  font-size: 12px;
  color: #4facfe;
  text-align: center;
  cursor: pointer;
  margin-top: auto;
}

/* 全宽大图 */
.full-width-chart {
  padding: 20px;
  display: flex;
  flex-direction: column;
}

.full-header {
  border-bottom: none;
  padding-bottom: 0;
  margin-bottom: 20px;
}

.css-trend-comparison {
  display: flex;
  justify-content: space-around;
  align-items: flex-end;
  height: 200px;
  padding: 20px 0 10px 0;
}

.trend-col {
  display: flex;
  flex-direction: column;
  align-items: center;
  height: 100%;
  width: 100px;
}

.trend-bar-wrapper {
  flex: 1;
  width: 60px;
  background: rgba(255,255,255,0.05);
  border-radius: 8px 8px 0 0;
  display: flex;
  align-items: flex-end;
  margin-bottom: 12px;
  overflow: hidden;
}

.trend-bar {
  width: 100%;
  border-radius: 8px 8px 0 0;
  transition: height 0.3s ease;
}

.trend-label {
  font-size: 14px;
  color: #fff;
}

@media (max-width: 1200px) {
  .top-indicators { grid-template-columns: repeat(3, 1fr); }
  .analysis-grid { grid-template-columns: repeat(2, 1fr); }
}
@media (max-width: 768px) {
  .top-indicators { grid-template-columns: repeat(2, 1fr); }
  .analysis-grid { grid-template-columns: 1fr; }
}
</style>
