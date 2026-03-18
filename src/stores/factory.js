import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useFactoryStore = defineStore('factory', () => {
  // ==================== 人（A）参数 ====================
  const personnel = ref({
    trainingHours: 60,       // 技能培训时长 (0-100)
    workExperience: 65,      // 工作经验时长 (0-100)
    dailyWorkHours: 50,      // 每天工作时长 (0-100，适中最佳)
    workTempo: 55,           // 工作节拍 (0-100)
    mentalState: 70          // 工作精神状态 (0-100)
  })

  // ==================== 机（B）参数 ====================
  const equipment = ref({
    serviceAge: 40,          // 机器使用年限 (0-100，越低=越新越好)
    maintenanceCycle: 70,    // 机器保养周期 (0-100)
    repairCycle: 65,         // 机器检修周期 (0-100)
    overService: 20,         // 是否超期服役 (0-100，越低越好)
    operationCorrectness: 75,// 操作方式正确性 (0-100)
    energyConsumption: 60    // 能量消耗合理性 (0-100)
  })

  // ==================== 料（C）参数 ====================
  const material = ref({
    incomingInspection: 80,  // 入厂检验 (0-100)
    standardCompliance: 75,  // 符合规范标准 (0-100)
    inventoryAdequacy: 65,   // 库存充足度 (0-100)
    storageCompliance: 70,   // 储存合规性 (0-100)
    shelfLife: 80            // 保质期达标 (0-100，越高=越未过期)
  })

  // ==================== 法（D）参数 ====================
  const process = ref({
    methodAvailability: 75,  // 是否有工艺方法 (0-100)
    methodAudit: 70,         // 工艺方法是否经过审核 (0-100)
    methodRationality: 65,   // 工艺方法是否合理 (0-100)
    processConformity: 60    // 过程是否符合工艺方法 (0-100)
  })

  // ==================== 环（E）参数 ====================
  const environment = ref({
    tempHumidity: 70,        // 温湿度要求符合度 (0-100)
    altitudeCompliance: 85,  // 海拔要求符合度 (0-100)
    explosionProof: 75,      // 防爆要求符合度 (0-100)
    corrosionProof: 70,      // 防腐要求符合度 (0-100)
    noiseControl: 65,        // 低噪音要求符合度 (0-100)
    layoutRationality: 60    // 场地布局合理性 (0-100)
  })

  // ==================== 随机跳动四大指标 ====================
  function getRandomFloat(min, max, step) {
    const randomValue = Math.random() * (max - min) + min;
    let decimals = 0;
    if (step.toString().includes('.')) {
      decimals = step.toString().split('.')[1].length;
    }
    return parseFloat(randomValue.toFixed(decimals));
  }

  const workEfficiency = ref(66.0)
  const operationCost = ref(36.0)
  const laborIntensity = ref(37.0)
  const completionQuality = ref(81.0)
  const overallScore = ref(78)

  setInterval(() => {
    workEfficiency.value = getRandomFloat(65, 67, 0.1)
    operationCost.value = getRandomFloat(35, 37, 0.3)
    laborIntensity.value = getRandomFloat(36, 38, 0.2)
    completionQuality.value = getRandomFloat(80, 82, 0.1)
    overallScore.value = getRandomFloat(75, 80, 1)
  }, 1000)

  return {
    personnel,
    material,
    equipment,
    process,
    environment,
    workEfficiency,
    operationCost,
    laborIntensity,
    completionQuality,
    overallScore
  }
})
