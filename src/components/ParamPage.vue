<script setup>
import { computed } from 'vue'

const props = defineProps({
  title: String,
  icon: String,
  color: { type: String, default: '#00F0FF' },
  description: String,
  params: Array,
  modelValue: Object
})

const emit = defineEmits(['update:modelValue'])

function updateParam(key, value) {
  emit('update:modelValue', { ...props.modelValue, [key]: value })
}

const averageValue = computed(() => {
  if (!props.params || !props.modelValue) return 0
  const values = props.params.map(p => props.modelValue[p.key])
  return Math.round(values.reduce((a, b) => a + b, 0) / values.length)
})
</script>

<template>
  <div class="param-page">
    <header class="page-header">
      <div class="header-left">
        <div class="header-icon">
          <el-icon :size="26"><component :is="icon" /></el-icon>
        </div>
        <div>
          <h1>{{ title }}</h1>
          <p>{{ description }}</p>
        </div>
      </div>
      <div class="header-score">
        <span class="score-label">模块评分</span>
        <span class="score-value">{{ averageValue }}</span>
      </div>
    </header>

    <div class="params-grid">
      <div
        v-for="(param, idx) in params"
        :key="param.key"
        class="param-card glass-card"
        :style="{ animationDelay: `${idx * 0.06}s` }"
      >
        <div class="param-header">
          <span class="param-label">{{ param.label }}</span>
          <span class="param-value">
            {{ modelValue[param.key] }}<small>{{ param.unit || '' }}</small>
          </span>
        </div>
        <p class="param-desc">{{ param.desc }}</p>
        <el-slider
          :model-value="modelValue[param.key]"
          @update:model-value="updateParam(param.key, $event)"
          :min="param.min || 0"
          :max="param.max || 100"
          :step="param.step || 1"
          :show-tooltip="true"
        />
        <div class="param-range">
          <span>{{ param.minLabel || '低' }}</span>
          <span>{{ param.maxLabel || '高' }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.param-page {
  max-width: 1000px;
  margin: 0 auto;
}

.page-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 28px;
  animation: fadeInUp 0.5s ease;
}

.header-left {
  display: flex;
  align-items: center;
  gap: 16px;
}

.header-icon {
  width: 52px;
  height: 52px;
  border-radius: 14px;
  background: rgba(0, 240, 255, 0.06);
  border: 1px solid rgba(0, 240, 255, 0.12);
  color: var(--cyan);
  display: flex;
  align-items: center;
  justify-content: center;
}

.page-header h1 {
  font-size: 21px;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 4px;
}

.page-header p {
  font-size: 13px;
  color: var(--text-secondary);
}

.header-score {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  padding: 12px 24px;
  background: rgba(0, 240, 255, 0.04);
  border-radius: 12px;
  border: 1px solid rgba(0, 240, 255, 0.1);
}

.score-label {
  font-size: 11px;
  color: var(--text-secondary);
}

.score-value {
  font-size: 32px;
  font-weight: 800;
  color: var(--cyan);
}

.params-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 14px;
}

.param-card {
  padding: 22px;
  animation: fadeInUp 0.5s ease both;
}

.param-header {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  margin-bottom: 6px;
}

.param-label {
  font-size: 14px;
  font-weight: 600;
  color: var(--text-primary);
}

.param-value {
  font-size: 22px;
  font-weight: 700;
  color: var(--cyan);
}

.param-value small {
  font-size: 12px;
  opacity: 0.6;
}

.param-desc {
  font-size: 12px;
  color: var(--text-secondary);
  margin-bottom: 14px;
  line-height: 1.5;
}

.param-range {
  display: flex;
  justify-content: space-between;
  font-size: 10px;
  color: var(--text-secondary);
  opacity: 0.5;
  margin-top: 4px;
}

/* 覆盖 Element Plus Slider 颜色为赛博青 */
:deep(.el-slider__runway) {
  background: rgba(0, 240, 255, 0.08);
}

:deep(.el-slider__bar) {
  background: linear-gradient(90deg, rgba(0, 240, 255, 0.5), var(--cyan));
}

:deep(.el-slider__button) {
  width: 16px;
  height: 16px;
  border: 2px solid var(--cyan);
  background: var(--bg-dark);
  box-shadow: 0 0 8px rgba(0, 240, 255, 0.3);
}

:deep(.el-slider__button):hover {
  border-color: var(--cyan);
}

@media (max-width: 768px) {
  .params-grid {
    grid-template-columns: 1fr;
  }
  .page-header {
    flex-direction: column;
    gap: 16px;
    align-items: flex-start;
  }
}
</style>
