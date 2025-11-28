<template>
  <div class="dashboard container fade-in">
    <!-- Welcome Section -->
    <section class="welcome-section">
      <div class="welcome-content">
        <h1 class="welcome-title">
          Bienvenue, {{ user.name }} {{ user.avatar }}
        </h1>
        <p class="welcome-subtitle">
          Continuez votre parcours de formation en Intelligence Artificielle appliquée aux énergies renouvelables.
        </p>
      </div>
    </section>

    <!-- Overall Progress Section -->
    <section class="progress-section">
      <div class="progress-card">
        <div class="progress-header">
          <h2 class="section-title">Votre Progression Globale</h2>
          <span class="progress-badge" :class="progressBadgeClass">
            {{ progressStatus }}
          </span>
        </div>
        <div class="progress-main">
          <div class="progress-circle-container">
            <svg class="progress-circle" viewBox="0 0 100 100">
              <circle
                class="progress-bg"
                cx="50"
                cy="50"
                r="45"
                fill="none"
                stroke-width="8"
              />
              <circle
                class="progress-fill"
                cx="50"
                cy="50"
                r="45"
                fill="none"
                stroke-width="8"
                :stroke-dasharray="circumference"
                :stroke-dashoffset="strokeDashoffset"
              />
            </svg>
            <div class="progress-text">
              <span class="progress-value">{{ overallProgress }}%</span>
              <span class="progress-label">Complété</span>
            </div>
          </div>
          <div class="progress-stats">
            <div class="stat-item">
              <span class="stat-value">{{ enrolledCourses.length }}</span>
              <span class="stat-label">Formations inscrites</span>
            </div>
            <div class="stat-item">
              <span class="stat-value">{{ completedLessons }}</span>
              <span class="stat-label">Leçons terminées</span>
            </div>
            <div class="stat-item">
              <span class="stat-value">{{ totalLessons }}</span>
              <span class="stat-label">Leçons au total</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- My Courses Section -->
    <section class="my-courses-section">
      <div class="section-header">
        <h2 class="section-title">Mes Formations en Cours</h2>
        <NuxtLink to="/courses" class="btn btn-secondary">
          Voir toutes les formations
        </NuxtLink>
      </div>
      <div class="courses-grid">
        <CourseCard
          v-for="course in enrolledCourses"
          :key="course.id"
          :course="course"
          :show-progress="true"
        />
      </div>
    </section>

    <!-- Continue Learning Section -->
    <section class="continue-section" v-if="nextLesson">
      <div class="continue-card">
        <div class="continue-icon">▶️</div>
        <div class="continue-content">
          <span class="continue-label">Reprendre où vous étiez</span>
          <h3 class="continue-title">{{ nextLesson.courseTitle }}</h3>
          <p class="continue-lesson">{{ nextLesson.lessonTitle }}</p>
        </div>
        <NuxtLink :to="`/courses/${nextLesson.courseId}`" class="btn btn-primary">
          Continuer
        </NuxtLink>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
const { getCurrentUser, getEnrolledCourses, getOverallProgress, getCourseProgress } = useDatabase()

const user = getCurrentUser()
const enrolledCourses = getEnrolledCourses()
const overallProgress = ref(getOverallProgress())

const completedLessons = computed(() => {
  return enrolledCourses.reduce((acc, course) => {
    return acc + course.lessons.filter(l => l.completed).length
  }, 0)
})

const totalLessons = computed(() => {
  return enrolledCourses.reduce((acc, course) => {
    return acc + course.lessons.length
  }, 0)
})

const circumference = 2 * Math.PI * 45
const strokeDashoffset = computed(() => {
  return circumference - (overallProgress.value / 100) * circumference
})

const progressStatus = computed(() => {
  if (overallProgress.value === 100) return 'Terminé'
  if (overallProgress.value >= 75) return 'Presque terminé'
  if (overallProgress.value >= 50) return 'Bonne progression'
  if (overallProgress.value >= 25) return 'En cours'
  return 'Débutant'
})

const progressBadgeClass = computed(() => {
  if (overallProgress.value === 100) return 'badge-green'
  if (overallProgress.value >= 50) return 'badge-orange'
  return 'badge-gray'
})

const nextLesson = computed(() => {
  for (const course of enrolledCourses) {
    const uncompletedLesson = course.lessons.find(l => !l.completed)
    if (uncompletedLesson) {
      return {
        courseId: course.id,
        courseTitle: course.title,
        lessonTitle: uncompletedLesson.title
      }
    }
  }
  return null
})

useHead({
  title: 'Tableau de bord - ÉnergieMaroc E-Learning'
})
</script>

<style scoped>
.dashboard {
  padding-bottom: 2rem;
}

.welcome-section {
  margin-bottom: 2rem;
}

.welcome-title {
  font-size: 1.75rem;
  font-weight: 700;
  color: var(--text-dark);
  margin-bottom: 0.5rem;
}

.welcome-subtitle {
  color: var(--text-gray);
  font-size: 1rem;
}

.progress-section {
  margin-bottom: 2rem;
}

.progress-card {
  background: white;
  border-radius: var(--radius-xl);
  padding: 1.5rem;
  box-shadow: var(--shadow-md);
}

.progress-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.5rem;
}

.progress-badge {
  padding: 0.5rem 1rem;
  border-radius: 9999px;
  font-size: 0.875rem;
  font-weight: 600;
}

.progress-main {
  display: flex;
  align-items: center;
  gap: 3rem;
  flex-wrap: wrap;
}

.progress-circle-container {
  position: relative;
  width: 150px;
  height: 150px;
}

.progress-circle {
  transform: rotate(-90deg);
  width: 100%;
  height: 100%;
}

.progress-bg {
  stroke: var(--border-color);
}

.progress-fill {
  stroke: var(--primary-green);
  transition: stroke-dashoffset 0.5s ease;
}

.progress-text {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  text-align: center;
}

.progress-value {
  display: block;
  font-size: 2rem;
  font-weight: 700;
  color: var(--text-dark);
}

.progress-label {
  font-size: 0.875rem;
  color: var(--text-gray);
}

.progress-stats {
  display: flex;
  gap: 2rem;
  flex: 1;
}

.stat-item {
  text-align: center;
}

.stat-value {
  display: block;
  font-size: 2rem;
  font-weight: 700;
  color: var(--primary-green);
}

.stat-label {
  font-size: 0.875rem;
  color: var(--text-gray);
}

.my-courses-section {
  margin-bottom: 2rem;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.5rem;
  flex-wrap: wrap;
  gap: 1rem;
}

.courses-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 1.5rem;
}

.continue-section {
  margin-bottom: 2rem;
}

.continue-card {
  background: linear-gradient(135deg, var(--primary-green) 0%, var(--primary-green-dark) 100%);
  border-radius: var(--radius-xl);
  padding: 1.5rem 2rem;
  display: flex;
  align-items: center;
  gap: 1.5rem;
  color: white;
}

.continue-icon {
  font-size: 2.5rem;
  background: rgba(255, 255, 255, 0.2);
  width: 60px;
  height: 60px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.continue-content {
  flex: 1;
}

.continue-label {
  font-size: 0.875rem;
  opacity: 0.9;
}

.continue-title {
  font-size: 1.25rem;
  font-weight: 700;
  margin: 0.25rem 0;
}

.continue-lesson {
  opacity: 0.9;
}

.continue-card .btn-primary {
  background: white;
  color: var(--primary-green-dark);
}

.continue-card .btn-primary:hover {
  background: rgba(255, 255, 255, 0.9);
}

@media (max-width: 768px) {
  .progress-main {
    flex-direction: column;
    gap: 1.5rem;
  }

  .progress-stats {
    width: 100%;
    justify-content: space-around;
  }

  .continue-card {
    flex-direction: column;
    text-align: center;
  }
}
</style>
