<template>
  <header class="header">
    <div class="header-container">
      <NuxtLink to="/" class="logo-link">
        <img src="/logo.svg" alt="ÉnergieMaroc" class="logo" />
      </NuxtLink>

      <nav class="nav">
        <NuxtLink to="/" class="nav-link" :class="{ active: route.path === '/' }">
          <span class="nav-icon">📊</span>
          Tableau de bord
        </NuxtLink>
        <NuxtLink to="/courses" class="nav-link" :class="{ active: route.path.startsWith('/courses') }">
          <span class="nav-icon">📚</span>
          Formations
        </NuxtLink>
      </nav>

      <div class="user-section">
        <div class="user-info">
          <span class="user-avatar">{{ user.avatar }}</span>
          <div class="user-details">
            <span class="user-name">{{ user.name }}</span>
            <span class="user-role">{{ user.role }}</span>
          </div>
        </div>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
const route = useRoute()
const { getCurrentUser } = useDatabase()
const user = getCurrentUser()
</script>

<style scoped>
.header {
  background: white;
  border-bottom: 1px solid var(--border-color);
  position: sticky;
  top: 0;
  z-index: 100;
}

.header-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1.5rem;
  height: 70px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.logo-link {
  display: flex;
  align-items: center;
}

.logo {
  height: 40px;
  width: auto;
}

.nav {
  display: flex;
  gap: 0.5rem;
}

.nav-link {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 1rem;
  border-radius: var(--radius-md);
  font-weight: 500;
  color: var(--text-gray);
  transition: all 0.2s;
}

.nav-link:hover {
  background: var(--bg-light);
  color: var(--text-dark);
}

.nav-link.active {
  background: #D1FAE5;
  color: var(--primary-green-dark);
}

.nav-icon {
  font-size: 1.1rem;
}

.user-section {
  display: flex;
  align-items: center;
}

.user-info {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.user-avatar {
  font-size: 1.75rem;
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--bg-light);
  border-radius: 50%;
}

.user-details {
  display: flex;
  flex-direction: column;
}

.user-name {
  font-weight: 600;
  font-size: 0.875rem;
  color: var(--text-dark);
}

.user-role {
  font-size: 0.75rem;
  color: var(--text-gray);
}

@media (max-width: 768px) {
  .user-details {
    display: none;
  }

  .nav-link span:not(.nav-icon) {
    display: none;
  }
}
</style>
