<template>
  <div class="courses-page container fade-in">
    <header class="page-header">
      <h1 class="page-title">Catalogue des Formations</h1>
      <p class="page-subtitle">
        Découvrez nos formations sur l'intégration de l'IA dans les énergies renouvelables
      </p>
    </header>

    <!-- Filters -->
    <div class="filters-section">
      <div class="filter-group">
        <label class="filter-label">Catégorie</label>
        <select v-model="selectedCategory" class="filter-select">
          <option value="">Toutes les catégories</option>
          <option v-for="cat in categories" :key="cat" :value="cat">
            {{ cat }}
          </option>
        </select>
      </div>
      <div class="filter-group">
        <label class="filter-label">Niveau</label>
        <select v-model="selectedLevel" class="filter-select">
          <option value="">Tous les niveaux</option>
          <option value="Débutant">Débutant</option>
          <option value="Intermédiaire">Intermédiaire</option>
          <option value="Avancé">Avancé</option>
        </select>
      </div>
      <div class="filter-group search-group">
        <label class="filter-label">Recherche</label>
        <input
          v-model="searchQuery"
          type="text"
          placeholder="Rechercher une formation..."
          class="filter-input"
        />
      </div>
    </div>

    <!-- Results Info -->
    <div class="results-info">
      <span>{{ filteredCourses.length }} formation(s) trouvée(s)</span>
    </div>

    <!-- Courses Grid -->
    <div class="courses-grid">
      <CourseCard
        v-for="course in filteredCourses"
        :key="course.id"
        :course="course"
        :show-progress="isEnrolled(course.id)"
      />
    </div>

    <!-- Empty State -->
    <div v-if="filteredCourses.length === 0" class="empty-state">
      <span class="empty-icon">📭</span>
      <h3>Aucune formation trouvée</h3>
      <p>Essayez de modifier vos filtres de recherche</p>
    </div>
  </div>
</template>

<script setup lang="ts">
const { getCourses, getCurrentUser } = useDatabase()

const courses = getCourses()
const user = getCurrentUser()

const selectedCategory = ref('')
const selectedLevel = ref('')
const searchQuery = ref('')

const categories = computed(() => {
  const cats = new Set(courses.map(c => c.category))
  return Array.from(cats)
})

const filteredCourses = computed(() => {
  return courses.filter(course => {
    const matchesCategory = !selectedCategory.value || course.category === selectedCategory.value
    const matchesLevel = !selectedLevel.value || course.level === selectedLevel.value
    const matchesSearch = !searchQuery.value ||
      course.title.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
      course.description.toLowerCase().includes(searchQuery.value.toLowerCase())
    return matchesCategory && matchesLevel && matchesSearch
  })
})

const isEnrolled = (courseId: string) => {
  return user.enrolledCourses.includes(courseId)
}

useHead({
  title: 'Catalogue des Formations - ÉnergieMaroc E-Learning'
})
</script>

<style scoped>
.courses-page {
  padding-bottom: 2rem;
}

.page-header {
  margin-bottom: 2rem;
}

.page-title {
  font-size: 2rem;
  font-weight: 700;
  color: var(--text-dark);
  margin-bottom: 0.5rem;
}

.page-subtitle {
  color: var(--text-gray);
  font-size: 1.1rem;
}

.filters-section {
  display: flex;
  gap: 1rem;
  margin-bottom: 1.5rem;
  flex-wrap: wrap;
  background: white;
  padding: 1.25rem;
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-sm);
}

.filter-group {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  min-width: 180px;
}

.search-group {
  flex: 1;
  min-width: 250px;
}

.filter-label {
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--text-gray);
}

.filter-select,
.filter-input {
  padding: 0.625rem 0.875rem;
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  font-size: 0.875rem;
  color: var(--text-dark);
  background: white;
  transition: border-color 0.2s, box-shadow 0.2s;
}

.filter-select:focus,
.filter-input:focus {
  outline: none;
  border-color: var(--primary-green);
  box-shadow: 0 0 0 3px rgba(16, 185, 129, 0.1);
}

.results-info {
  margin-bottom: 1rem;
  font-size: 0.875rem;
  color: var(--text-gray);
}

.courses-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 1.5rem;
}

.empty-state {
  text-align: center;
  padding: 3rem;
  background: white;
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-sm);
}

.empty-icon {
  font-size: 3rem;
  display: block;
  margin-bottom: 1rem;
}

.empty-state h3 {
  font-size: 1.25rem;
  color: var(--text-dark);
  margin-bottom: 0.5rem;
}

.empty-state p {
  color: var(--text-gray);
}

@media (max-width: 768px) {
  .filters-section {
    flex-direction: column;
  }

  .filter-group {
    width: 100%;
  }
}
</style>
