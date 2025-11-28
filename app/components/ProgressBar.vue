<template>
  <div class="progress-container">
    <div class="progress-header" v-if="showLabel">
      <span class="progress-label">{{ label }}</span>
      <span class="progress-value">{{ progress }}%</span>
    </div>
    <div class="progress-track" :class="[size]">
      <div
        class="progress-fill"
        :style="{ width: `${progress}%` }"
        :class="[colorClass, { animated: animated }]"
      ></div>
    </div>
    <div class="progress-steps" v-if="showSteps && steps > 0">
      <div
        v-for="step in steps"
        :key="step"
        class="step-marker"
        :class="{ completed: (step / steps) * 100 <= progress }"
        :style="{ left: `${(step / steps) * 100}%` }"
      ></div>
    </div>
  </div>
</template>

<script setup lang="ts">
interface Props {
  progress: number
  label?: string
  showLabel?: boolean
  color?: 'green' | 'orange' | 'blue'
  size?: 'sm' | 'md' | 'lg'
  animated?: boolean
  showSteps?: boolean
  steps?: number
}

const props = withDefaults(defineProps<Props>(), {
  progress: 0,
  label: 'Progression',
  showLabel: true,
  color: 'green',
  size: 'md',
  animated: true,
  showSteps: false,
  steps: 0
})

const colorClass = computed(() => `progress-${props.color}`)
</script>

<style scoped>
.progress-container {
  width: 100%;
  position: relative;
}

.progress-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 0.5rem;
}

.progress-label {
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--text-gray);
}

.progress-value {
  font-size: 0.875rem;
  font-weight: 700;
  color: var(--text-dark);
}

.progress-track {
  width: 100%;
  background: var(--border-color);
  border-radius: 9999px;
  overflow: hidden;
}

.progress-track.sm {
  height: 4px;
}

.progress-track.md {
  height: 8px;
}

.progress-track.lg {
  height: 12px;
}

.progress-fill {
  height: 100%;
  border-radius: 9999px;
  transition: width 0.5s ease-out;
}

.progress-fill.animated {
  background-size: 30px 30px;
  animation: progressAnimation 1s linear infinite;
}

.progress-green {
  background: linear-gradient(90deg, #10B981, #059669);
}

.progress-green.animated {
  background: linear-gradient(
    90deg,
    #10B981 0%,
    #059669 50%,
    #10B981 100%
  );
  background-size: 200% 100%;
}

.progress-orange {
  background: linear-gradient(90deg, #F59E0B, #D97706);
}

.progress-orange.animated {
  background: linear-gradient(
    90deg,
    #F59E0B 0%,
    #D97706 50%,
    #F59E0B 100%
  );
  background-size: 200% 100%;
}

.progress-blue {
  background: linear-gradient(90deg, #3B82F6, #2563EB);
}

.progress-blue.animated {
  background: linear-gradient(
    90deg,
    #3B82F6 0%,
    #2563EB 50%,
    #3B82F6 100%
  );
  background-size: 200% 100%;
}

@keyframes progressAnimation {
  0% {
    background-position: 0% 0%;
  }
  100% {
    background-position: 200% 0%;
  }
}

.progress-steps {
  position: relative;
  height: 20px;
  margin-top: 0.5rem;
}

.step-marker {
  position: absolute;
  width: 12px;
  height: 12px;
  background: var(--border-color);
  border: 2px solid white;
  border-radius: 50%;
  transform: translateX(-50%);
  transition: all 0.3s;
}

.step-marker.completed {
  background: var(--primary-green);
}
</style>
