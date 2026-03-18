<script setup>
import { computed } from 'vue'

const summaryData = [
  { name: '人', value: 4, icon: 'User' },
  { name: '机', value: 5, icon: 'Monitor' },
  { name: '料', value: 3, icon: 'Box' },
  { name: '法', value: 3, icon: 'Setting' },
  { name: '环', value: 2, icon: 'Odometer' },
  { name: '系统', value: 3, icon: 'Cpu' },
  { name: '总计', value: 20, icon: 'Document' }
]

const suggestions = [
  {
    title: '人',
    icon: 'User',
    stats: ['疲劳预警 3', '技能待提升 5'],
    items: [
      { text: '调整排班 · 包装C线', detail: '李娜、陈敏连续加班，建议调换至轻负荷岗位，预计效率回升12%', level: 'high', levelText: '高优先级', tags: ['疲劳管理'] },
      { text: '技能培训计划', detail: '3名新员工节拍低于80%，建议开展装配技能强化培训', level: 'medium', levelText: '中优先级', tags: ['培训'] },
      { text: '岗位匹配优化', detail: '热处理岗王强技能过盛，可调配至更复杂岗位发挥经验', level: 'low', levelText: '低优先级', tags: ['人岗匹配'] },
      { text: '工作时长监控', detail: '装配B线刘芳连续5天超8.5小时，建议增加轮换', level: 'high', levelText: '高优先级', tags: ['工时'] }
    ]
  },
  {
    title: '机',
    icon: 'Monitor',
    stats: ['异常设备 5', 'OEE 82%'],
    items: [
      { text: '热处理炉能耗异常', detail: '5号炉能耗偏高12%，建议调整升温曲线或清理换热器', level: 'high', levelText: '高优先级', tags: ['能耗'] },
      { text: '保养逾期提醒', detail: '2号、8号、11号设备超过保养周期，建议本周安排检修', level: 'high', levelText: '高优先级', tags: ['保养'] },
      { text: '超期服役评估', detail: '7号空压机已超设计寿命，建议大修或更换规划', level: 'medium', levelText: '中优先级', tags: ['寿命'] },
      { text: '操作合规检查', detail: '3号装配机器人近期操作偏差增加，建议复核程序', level: 'low', levelText: '低优先级', tags: ['操作'] },
      { text: '备件库存预警', detail: '热处理炉备件库存低于安全线，建议补充', level: 'medium', levelText: '中优先级', tags: ['备件'] }
    ]
  },
  {
    title: '料',
    icon: 'Box',
    stats: ['库存预警 2', '过期风险 1'],
    items: [
      { text: 'B类材料低于安全库存', detail: '建议启动紧急采购，避免生产线停工', level: 'high', levelText: '高优先级', tags: ['库存'] },
      { text: '原材料C临近保质期', detail: '剩余15天过期，建议优先使用或折价处理', level: 'high', levelText: '高优先级', tags: ['保质期'] },
      { text: '供应商切换评估', detail: '原材料B供应商可降本5%，需验证质量稳定性', level: 'medium', levelText: '中优先级', tags: ['供应链'] }
    ]
  },
  {
    title: '法',
    icon: 'Setting',
    stats: ['工艺偏差 3', '文档更新 2'],
    items: [
      { text: '装配工艺执行偏差', detail: '3号产线未按标准扭矩操作，需加强培训或增加防错', level: 'high', levelText: '高优先级', tags: ['工艺'] },
      { text: '工艺文档未及时更新', detail: '热处理工艺参数变更未同步到现场文档', level: 'medium', levelText: '中优先级', tags: ['文档'] },
      { text: '新工艺验证建议', detail: '引入机器人焊接工艺可提升效率8%，建议小批量测试', level: 'low', levelText: '低优先级', tags: ['创新'] }
    ]
  },
  {
    title: '环',
    icon: 'Odometer',
    stats: ['噪音超标 1', '温湿度正常'],
    items: [
      { text: '包装区噪音超标', detail: '建议加装隔音罩或调整设备布局', level: 'medium', levelText: '中优先级', tags: ['环境'] },
      { text: '场地布局优化', detail: '物料搬运路径过长，建议重新规划AGV路线', level: 'low', levelText: '低优先级', tags: ['布局'] }
    ]
  },
  {
    title: '系统自身',
    icon: 'Cpu',
    isSystem: true,
    stats: ['采纳率 82%', '迭代 2次/周'],
    items: [
      { text: '算法优化 · 疲劳预测模型', detail: '增加工时、节拍特征后准确率可提升至91%，建议本周末更新', level: 'high', levelText: '高优先级', tags: ['模型'] },
      { text: '知识库增强', detail: '已解析1.2万页文档，建议增加设备说明书及工艺文档OCR', level: 'medium', levelText: '中优先级', tags: ['知识库'] },
      { text: '可视化功能扩展', detail: '开发车间能耗热力图，提升异常定位效率', level: 'low', levelText: '低优先级', tags: ['功能'] }
    ]
  }
]

// 生成当前时间 2026-03-17 19:30 用以模拟静态显示，或可用动态
const suggestionTime = "2026-03-17 19:30"
</script>

<template>
  <div class="suggestion-page">
    <!-- 页面标题 -->
    <header class="page-title-row">
      <div class="title-left">
        <el-icon :size="28" class="title-icon"><Lightning /></el-icon>
        <h2>优化建议中心</h2>
        <span class="title-badge">人机料法环 + 系统提升</span>
      </div>
    </header>

    <!-- 顶部关键指标卡片（各类建议数） -->
    <div class="top-indicators">
      <div v-for="(ind, index) in summaryData" :key="index" class="indicator-card glass-card">
        <div class="ind-icon-name">
          <el-icon :size="18"><component :is="ind.icon" /></el-icon>
          <span class="ind-name">{{ ind.name }}</span>
        </div>
        <div class="ind-value">
          {{ ind.value }}
        </div>
      </div>
    </div>

    <!-- 3x2 分析网格 -->
    <div class="suggestions-grid">
      <div v-for="(card, i) in suggestions" :key="i" class="suggestion-card glass-card" :class="{ 'system-card': card.isSystem }">
        <div class="card-header">
          <div class="card-icon"><el-icon><component :is="card.icon" /></el-icon></div>
          <span class="card-title">{{ card.title }}</span>
        </div>
        <div class="card-stats">
          <span v-for="(stat, idx) in card.stats" :key="idx">{{ stat }}</span>
        </div>

        <div class="suggestion-list">
          <div v-for="(item, idx) in card.items" :key="idx" class="suggestion-entry">
            <div class="suggestion-text">{{ item.text }}</div>
            <div class="suggestion-detail">{{ item.detail }}</div>
            <div class="meta-tags">
              <span class="tag" :class="item.level">{{ item.levelText }}</span>
              <span class="tag" v-for="tag in item.tags" :key="tag">{{ tag }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 底部信息 -->
    <div class="suggestion-footer">
      <span>建议生成时间：{{ suggestionTime }}</span>
      <span class="highlight-text">采纳后可降低综合成本 <span class="accent">4.2%</span> · 效率提升 <span class="accent">5.8%</span></span>
    </div>
  </div>
</template>

<style scoped>
.suggestion-page {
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
  background: rgba(0, 240, 255, 0.1);
  border: 1px solid rgba(0, 240, 255, 0.3);
  padding: 4px 10px;
  border-radius: 4px;
  font-size: 13px;
  color: #00f0ff;
}

/* 顶部各类数概览 */
.top-indicators {
  display: flex;
  gap: 16px;
  justify-content: space-between;
}

.indicator-card {
  flex: 1;
  padding: 16px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 10px;
  justify-content: center;
}

.ind-icon-name {
  display: flex;
  align-items: center;
  gap: 8px;
  color: var(--text-secondary, #94a3b8);
  font-size: 14px;
}

.ind-value {
  font-size: 28px;
  font-weight: 700;
  color: var(--cyan, #00f0ff);
  font-family: 'SF Pro Display', sans-serif;
  line-height: 1;
}

/* 网格区 */
.suggestions-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}

.suggestion-card {
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.suggestion-card.system-card {
  border-color: rgba(79, 172, 254, 0.4);
  background: rgba(79, 172, 254, 0.05);
}

.card-header {
  display: flex;
  align-items: center;
  gap: 10px;
  border-bottom: 1px dashed rgba(255, 255, 255, 0.15);
  padding-bottom: 12px;
}

.card-icon {
  background: rgba(255, 255, 255, 0.1);
  padding: 8px;
  border-radius: 10px;
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
}

.system-card .card-icon {
  background: rgba(79, 172, 254, 0.2);
  color: #4facfe;
}

.card-title {
  font-size: 18px;
  font-weight: 600;
  color: #fff;
}

.card-stats {
  display: flex;
  justify-content: space-between;
  font-size: 13px;
  color: #cbd5e1;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 6px;
  padding: 8px 12px;
}

.suggestion-list {
  display: flex;
  flex-direction: column;
  gap: 14px;
  max-height: 380px;
  overflow-y: auto;
  padding-right: 4px;
}

.suggestion-list::-webkit-scrollbar {
  width: 4px;
}
.suggestion-list::-webkit-scrollbar-thumb {
  background: rgba(255, 255, 255, 0.2);
  border-radius: 4px;
}

.suggestion-entry {
  border-bottom: 1px dashed rgba(255, 255, 255, 0.1);
  padding-bottom: 12px;
}

.suggestion-entry:last-child {
  border-bottom: none;
  padding-bottom: 0;
}

.suggestion-text {
  font-weight: 600;
  font-size: 15px;
  color: #fff;
  margin-bottom: 4px;
}

.suggestion-detail {
  font-size: 13px;
  color: var(--text-secondary, #94a3b8);
  line-height: 1.5;
  margin-bottom: 10px;
}

.meta-tags {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.tag {
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 12px;
  padding: 2px 8px;
  font-size: 12px;
  color: #cbd5e1;
}

.tag.high {
  background: rgba(239, 68, 68, 0.15);
  border-color: rgba(239, 68, 68, 0.3);
  color: #fca5a5;
}

.tag.medium {
  background: rgba(245, 158, 11, 0.15);
  border-color: rgba(245, 158, 11, 0.3);
  color: #fcd34d;
}

.tag.low {
  background: rgba(56, 189, 248, 0.15);
  border-color: rgba(56, 189, 248, 0.3);
  color: #7dd3fc;
}

/* 底部信息 */
.suggestion-footer {
  margin-top: 10px;
  border-top: 1px dashed rgba(255, 255, 255, 0.2);
  padding-top: 16px;
  display: flex;
  justify-content: space-between;
  font-size: 14px;
  color: var(--text-secondary, #94a3b8);
}

.highlight-text {
  color: #e2e8f0;
}

.accent {
  color: #43e97b;
  font-weight: 600;
  font-size: 15px;
}
</style>