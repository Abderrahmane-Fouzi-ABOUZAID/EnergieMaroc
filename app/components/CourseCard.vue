<template>
  <NuxtLink :to="`/courses/${course.id}`" class="course-card">
    <div class="course-thumbnail">
      <span class="thumbnail-emoji">{{ course.thumbnail }}</span>
    </div>
    <div class="course-content">
      <div class="course-meta">
        <span class="course-category">{{ course.category }}</span>
        <span class="course-level" :class="levelClass">{{ course.level }}</span>
      </div>
      <h3 class="course-title">{{ course.title }}</h3>
      <p class="course-description">{{ truncatedDescription }}</p>
      <div class="course-footer">
        <div class="course-info">
          <span class="info-item">
            <span class="info-icon">⏱️</span>
            {{ course.duration }}
          </span>
          <span class="info-item">
            <span class="info-icon">📖</span>
            {{ course.lessons.length }} leçons
          </span>
        </div>
        <div class="course-progress" v-if="showProgress">
          <ProgressBar
            :progress="progress"
            :show-label="false"
            size="sm"
            :color="progress === 100 ? 'green' : 'orange'"
          />
          <span class="progress-text">{{ progress }}% complété</span>
        </div>
      </div>
    </div>
  </NuxtLink>
</template>

<script setup lang="ts">
import type { Course } from '~/composables/useDatabase'

interface Props {
  course: Course
  showProgress?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  showProgress: false
})

const { getCourseProgress } = useDatabase()

const progress = computed(() => getCourseProgress(props.course.id))

const truncatedDescription = computed(() => {
  if (props.course.description.length > 120) {
    return props.course.description.substring(0, 120) + '...'
  }
  return props.course.description
})

const levelClass = computed(() => {
  switch (props.course.level) {
    case 'Débutant':
      return 'level-beginner'
    case 'Intermédiaire':
      return 'level-intermediate'
    case 'Avancé':
      return 'level-advanced'
    default:
      return ''
  }
})
</script>

<style scoped>
.course-card {
  display: flex;
  flex-direction: column;
  background: white;
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-md);
  overflow: hidden;
  transition: transform 0.2s, box-shadow 0.2s;
}

.course-card:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-lg);
}

.course-thumbnail {
  height: 120px;
  background: linear-gradient(135deg, #D1FAE5 0%, #A7F3D0 100%);
  display: flex;
  align-items: center;
  justify-content: center;
}

.thumbnail-emoji {
  font-size: 3.5rem;
}

.course-content {
  padding: 1.25rem;
  display: flex;
  flex-direction: column;
  flex: 1;
}

.course-meta {
  display: flex;
  gap: 0.5rem;
  margin-bottom: 0.75rem;
}

.course-category {
  font-size: 0.75rem;
  font-weight: 600;
  color: var(--primary-green);
  background: #D1FAE5;
  padding: 0.25rem 0.5rem;
  border-radius: var(--radius-sm);
}

.course-level {
  font-size: 0.75rem;
  font-weight: 600;
  padding: 0.25rem 0.5rem;
  border-radius: var(--radius-sm);
}

.level-beginner {
  background: #DBEAFE;
  color: #1D4ED8;
}

.level-intermediate {
  background: #FEF3C7;
  color: #D97706;
}

.level-advanced {
  background: #FEE2E2;
  color: #DC2626;
}

.course-title {
  font-size: 1.1rem;
  font-weight: 700;
  color: var(--text-dark);
  margin-bottom: 0.5rem;
  line-height: 1.3;
}

.course-description {
  font-size: 0.875rem;
  color: var(--text-gray);
  line-height: 1.5;
  margin-bottom: 1rem;
  flex: 1;
}

.course-footer {
  margin-top: auto;
}

.course-info {
  display: flex;
  gap: 1rem;
  margin-bottom: 0.75rem;
}

.info-item {
  display: flex;
  align-items: center;
  gap: 0.25rem;
  font-size: 0.8rem;
  color: var(--text-gray);
}

.info-icon {
  font-size: 0.9rem;
}

.course-progress {
  margin-top: 0.5rem;
}

.progress-text {
  font-size: 0.75rem;
  color: var(--text-gray);
  margin-top: 0.25rem;
  display: block;
}
</style>
