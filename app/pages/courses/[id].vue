<template>
  <div class="course-detail container fade-in" v-if="course">
    <!-- Back Button -->
    <NuxtLink to="/courses" class="back-link">
      <span>←</span> Retour aux formations
    </NuxtLink>

    <!-- Course Header -->
    <header class="course-header">
      <div class="header-content">
        <div class="course-meta">
          <span class="course-category">{{ course.category }}</span>
          <span class="course-level" :class="levelClass">{{ course.level }}</span>
        </div>
        <h1 class="course-title">{{ course.title }}</h1>
        <p class="course-description">{{ course.description }}</p>
        <div class="course-info">
          <span class="info-item">
            <span class="info-icon">👨‍🏫</span>
            {{ course.instructor }}
          </span>
          <span class="info-item">
            <span class="info-icon">⏱️</span>
            {{ course.duration }}
          </span>
          <span class="info-item">
            <span class="info-icon">📖</span>
            {{ course.lessons.length }} leçons
          </span>
        </div>
      </div>
      <div class="header-thumbnail">
        <span class="thumbnail-emoji">{{ course.thumbnail }}</span>
      </div>
    </header>

    <!-- Progress Section -->
    <section class="progress-section">
      <div class="progress-card">
        <h2 class="progress-title">Votre Progression dans cette Formation</h2>

        <!-- Progress Bar -->
        <div class="main-progress">
          <ProgressBar
            :progress="progress"
            label="Progression globale"
            :color="progress === 100 ? 'green' : 'orange'"
            size="lg"
          />
        </div>

        <!-- Progress Steps/Line -->
        <div class="progress-timeline">
          <div class="timeline-track">
            <div class="timeline-fill" :style="{ width: `${progress}%` }"></div>
          </div>
          <div class="timeline-steps">
            <div
              v-for="(lesson, index) in course.lessons"
              :key="lesson.id"
              class="timeline-step"
              :class="{ completed: lesson.completed, current: isCurrentLesson(index) }"
              :style="{ left: `${(index / (course.lessons.length - 1)) * 100}%` }"
            >
              <div class="step-marker">
                <span v-if="lesson.completed">✓</span>
                <span v-else>{{ index + 1 }}</span>
              </div>
              <span class="step-label">Leçon {{ index + 1 }}</span>
            </div>
          </div>
        </div>

        <!-- Stats -->
        <div class="progress-stats">
          <div class="stat">
            <span class="stat-value">{{ completedCount }}</span>
            <span class="stat-label">Leçons terminées</span>
          </div>
          <div class="stat">
            <span class="stat-value">{{ course.lessons.length - completedCount }}</span>
            <span class="stat-label">Leçons restantes</span>
          </div>
          <div class="stat">
            <span class="stat-value">{{ estimatedTime }}</span>
            <span class="stat-label">Temps estimé restant</span>
          </div>
        </div>
      </div>
    </section>

    <!-- Lessons List -->
    <section class="lessons-section">
      <h2 class="section-title">Contenu de la Formation</h2>
      <div class="lessons-list">
        <div
          v-for="(lesson, index) in course.lessons"
          :key="lesson.id"
          class="lesson-item"
          :class="{ completed: lesson.completed, current: isCurrentLesson(index) }"
        >
          <div class="lesson-status">
            <div class="status-circle" @click="toggleLesson(lesson.id)">
              <span v-if="lesson.completed" class="check-icon">✓</span>
              <span v-else class="lesson-number">{{ index + 1 }}</span>
            </div>
            <div class="status-line" v-if="index < course.lessons.length - 1"></div>
          </div>
          <div class="lesson-content">
            <div class="lesson-header">
              <h3 class="lesson-title">{{ lesson.title }}</h3>
              <span class="lesson-duration">{{ lesson.duration }}</span>
            </div>
            <p class="lesson-description">{{ lesson.content }}</p>
            <button
              class="lesson-action"
              :class="{ 'btn-primary': !lesson.completed, 'btn-secondary': lesson.completed }"
              @click="toggleLesson(lesson.id)"
            >
              {{ lesson.completed ? 'Marquer comme non terminé' : 'Marquer comme terminé' }}
            </button>
          </div>
        </div>
      </div>
    </section>

    <!-- Completion Message -->
    <section v-if="progress === 100" class="completion-section">
      <div class="completion-card">
        <span class="completion-icon">🎉</span>
        <h2>Félicitations !</h2>
        <p>Vous avez terminé cette formation avec succès.</p>
        <NuxtLink to="/courses" class="btn btn-primary">
          Découvrir d'autres formations
        </NuxtLink>
      </div>
    </section>
  </div>

  <!-- Course Not Found -->
  <div v-else class="not-found container">
    <span class="not-found-icon">🔍</span>
    <h1>Formation introuvable</h1>
    <p>La formation que vous recherchez n'existe pas.</p>
    <NuxtLink to="/courses" class="btn btn-primary">
      Retour au catalogue
    </NuxtLink>
  </div>
</template>

<script setup lang="ts">
const route = useRoute()
const { getCourseById, getCourseProgress, toggleLessonComplete } = useDatabase()

const courseId = route.params.id as string
const course = ref(getCourseById(courseId))
const progress = ref(getCourseProgress(courseId))

const completedCount = computed(() => {
  if (!course.value) return 0
  return course.value.lessons.filter(l => l.completed).length
})

const levelClass = computed(() => {
  if (!course.value) return ''
  switch (course.value.level) {
    case 'Débutant': return 'level-beginner'
    case 'Intermédiaire': return 'level-intermediate'
    case 'Avancé': return 'level-advanced'
    default: return ''
  }
})

const estimatedTime = computed(() => {
  if (!course.value) return '0 min'
  const remaining = course.value.lessons.filter(l => !l.completed)
  const totalMinutes = remaining.reduce((acc, lesson) => {
    const match = lesson.duration.match(/(\d+)/)
    return acc + (match ? parseInt(match[1]) : 0)
  }, 0)
  if (totalMinutes >= 60) {
    const hours = Math.floor(totalMinutes / 60)
    const mins = totalMinutes % 60
    return `${hours}h ${mins}min`
  }
  return `${totalMinutes} min`
})

const isCurrentLesson = (index: number) => {
  if (!course.value) return false
  const lesson = course.value.lessons[index]
  if (lesson.completed) return false
  // Check if all previous lessons are completed
  for (let i = 0; i < index; i++) {
    if (!course.value.lessons[i].completed) return false
  }
  return true
}

const toggleLesson = (lessonId: string) => {
  toggleLessonComplete(courseId, lessonId)
  progress.value = getCourseProgress(courseId)
  // Force reactivity
  course.value = { ...getCourseById(courseId)! }
}

useHead({
  title: course.value ? `${course.value.title} - ÉnergieMaroc E-Learning` : 'Formation - ÉnergieMaroc E-Learning'
})
</script>

<style scoped>
.course-detail {
  padding-bottom: 3rem;
}

.back-link {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  color: var(--text-gray);
  font-size: 0.875rem;
  margin-bottom: 1.5rem;
  transition: color 0.2s;
}

.back-link:hover {
  color: var(--primary-green);
}

.course-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 2rem;
  background: white;
  border-radius: var(--radius-xl);
  padding: 2rem;
  box-shadow: var(--shadow-md);
  margin-bottom: 2rem;
}

.header-content {
  flex: 1;
}

.course-meta {
  display: flex;
  gap: 0.5rem;
  margin-bottom: 1rem;
}

.course-category {
  font-size: 0.75rem;
  font-weight: 600;
  color: var(--primary-green);
  background: #D1FAE5;
  padding: 0.25rem 0.75rem;
  border-radius: var(--radius-sm);
}

.course-level {
  font-size: 0.75rem;
  font-weight: 600;
  padding: 0.25rem 0.75rem;
  border-radius: var(--radius-sm);
}

.level-beginner { background: #DBEAFE; color: #1D4ED8; }
.level-intermediate { background: #FEF3C7; color: #D97706; }
.level-advanced { background: #FEE2E2; color: #DC2626; }

.course-title {
  font-size: 1.75rem;
  font-weight: 700;
  color: var(--text-dark);
  margin-bottom: 0.75rem;
  line-height: 1.3;
}

.course-description {
  color: var(--text-gray);
  line-height: 1.6;
  margin-bottom: 1.5rem;
}

.course-info {
  display: flex;
  gap: 1.5rem;
  flex-wrap: wrap;
}

.info-item {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.875rem;
  color: var(--text-gray);
}

.info-icon {
  font-size: 1rem;
}

.header-thumbnail {
  width: 150px;
  height: 150px;
  background: linear-gradient(135deg, #D1FAE5 0%, #A7F3D0 100%);
  border-radius: var(--radius-lg);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.thumbnail-emoji {
  font-size: 4rem;
}

/* Progress Section */
.progress-section {
  margin-bottom: 2rem;
}

.progress-card {
  background: white;
  border-radius: var(--radius-xl);
  padding: 2rem;
  box-shadow: var(--shadow-md);
}

.progress-title {
  font-size: 1.25rem;
  font-weight: 700;
  color: var(--text-dark);
  margin-bottom: 1.5rem;
}

.main-progress {
  margin-bottom: 2rem;
}

/* Progress Timeline */
.progress-timeline {
  position: relative;
  margin-bottom: 2rem;
  padding: 1rem 0;
}

.timeline-track {
  height: 4px;
  background: var(--border-color);
  border-radius: 9999px;
  position: relative;
}

.timeline-fill {
  position: absolute;
  top: 0;
  left: 0;
  height: 100%;
  background: linear-gradient(90deg, var(--primary-green), var(--primary-green-dark));
  border-radius: 9999px;
  transition: width 0.5s ease;
}

.timeline-steps {
  position: relative;
  height: 60px;
  margin-top: -14px;
}

.timeline-step {
  position: absolute;
  display: flex;
  flex-direction: column;
  align-items: center;
  transform: translateX(-50%);
}

.timeline-step:first-child {
  transform: translateX(0);
}

.timeline-step:last-child {
  transform: translateX(-100%);
}

.step-marker {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background: white;
  border: 3px solid var(--border-color);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.75rem;
  font-weight: 700;
  color: var(--text-gray);
  transition: all 0.3s;
}

.timeline-step.completed .step-marker {
  background: var(--primary-green);
  border-color: var(--primary-green);
  color: white;
}

.timeline-step.current .step-marker {
  border-color: var(--primary-orange);
  color: var(--primary-orange);
  animation: pulse 2s infinite;
}

@keyframes pulse {
  0%, 100% { box-shadow: 0 0 0 0 rgba(245, 158, 11, 0.4); }
  50% { box-shadow: 0 0 0 8px rgba(245, 158, 11, 0); }
}

.step-label {
  font-size: 0.7rem;
  color: var(--text-gray);
  margin-top: 0.5rem;
  white-space: nowrap;
}

.progress-stats {
  display: flex;
  gap: 2rem;
  padding-top: 1.5rem;
  border-top: 1px solid var(--border-color);
}

.stat {
  text-align: center;
  flex: 1;
}

.stat-value {
  display: block;
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--primary-green);
}

.stat-label {
  font-size: 0.875rem;
  color: var(--text-gray);
}

/* Lessons Section */
.lessons-section {
  margin-bottom: 2rem;
}

.lessons-list {
  background: white;
  border-radius: var(--radius-xl);
  box-shadow: var(--shadow-md);
  overflow: hidden;
}

.lesson-item {
  display: flex;
  gap: 1rem;
  padding: 1.5rem;
  border-bottom: 1px solid var(--border-color);
  transition: background 0.2s;
}

.lesson-item:last-child {
  border-bottom: none;
}

.lesson-item.current {
  background: #FEF3C7;
}

.lesson-status {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 40px;
  flex-shrink: 0;
}

.status-circle {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: var(--bg-light);
  border: 2px solid var(--border-color);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s;
}

.status-circle:hover {
  border-color: var(--primary-green);
}

.lesson-item.completed .status-circle {
  background: var(--primary-green);
  border-color: var(--primary-green);
}

.check-icon {
  color: white;
  font-weight: 700;
}

.lesson-number {
  color: var(--text-gray);
  font-weight: 600;
  font-size: 0.875rem;
}

.status-line {
  flex: 1;
  width: 2px;
  background: var(--border-color);
  margin-top: 0.5rem;
}

.lesson-item.completed .status-line {
  background: var(--primary-green);
}

.lesson-content {
  flex: 1;
}

.lesson-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 0.5rem;
}

.lesson-title {
  font-size: 1rem;
  font-weight: 600;
  color: var(--text-dark);
}

.lesson-duration {
  font-size: 0.875rem;
  color: var(--text-gray);
  background: var(--bg-light);
  padding: 0.25rem 0.5rem;
  border-radius: var(--radius-sm);
}

.lesson-description {
  font-size: 0.875rem;
  color: var(--text-gray);
  line-height: 1.5;
  margin-bottom: 1rem;
}

.lesson-action {
  padding: 0.5rem 1rem;
  font-size: 0.8rem;
  cursor: pointer;
  border: none;
  border-radius: var(--radius-md);
  font-weight: 600;
  transition: all 0.2s;
}

.lesson-action.btn-primary {
  background: var(--primary-green);
  color: white;
}

.lesson-action.btn-primary:hover {
  background: var(--primary-green-dark);
}

.lesson-action.btn-secondary {
  background: var(--bg-light);
  color: var(--text-gray);
}

.lesson-action.btn-secondary:hover {
  background: var(--border-color);
}

/* Completion Section */
.completion-section {
  margin-top: 2rem;
}

.completion-card {
  background: linear-gradient(135deg, var(--primary-green) 0%, var(--primary-green-dark) 100%);
  border-radius: var(--radius-xl);
  padding: 3rem;
  text-align: center;
  color: white;
}

.completion-icon {
  font-size: 4rem;
  display: block;
  margin-bottom: 1rem;
}

.completion-card h2 {
  font-size: 1.75rem;
  margin-bottom: 0.5rem;
}

.completion-card p {
  opacity: 0.9;
  margin-bottom: 1.5rem;
}

.completion-card .btn-primary {
  background: white;
  color: var(--primary-green-dark);
}

/* Not Found */
.not-found {
  text-align: center;
  padding: 4rem 0;
}

.not-found-icon {
  font-size: 4rem;
  display: block;
  margin-bottom: 1rem;
}

.not-found h1 {
  font-size: 1.5rem;
  color: var(--text-dark);
  margin-bottom: 0.5rem;
}

.not-found p {
  color: var(--text-gray);
  margin-bottom: 1.5rem;
}

@media (max-width: 768px) {
  .course-header {
    flex-direction: column-reverse;
    text-align: center;
  }

  .header-thumbnail {
    width: 100px;
    height: 100px;
    margin: 0 auto;
  }

  .thumbnail-emoji {
    font-size: 3rem;
  }

  .course-info {
    justify-content: center;
  }

  .timeline-steps {
    display: none;
  }

  .progress-stats {
    flex-direction: column;
    gap: 1rem;
  }
}
</style>
