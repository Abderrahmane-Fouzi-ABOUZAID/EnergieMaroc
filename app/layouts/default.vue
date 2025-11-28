<template>
  <div class="app-layout">
    <AppHeader />
    <main class="main-content">
      <slot />
    </main>
    <footer class="footer">
      <div class="footer-container">
        <div class="footer-brand">
          <img src="/logo.svg" alt="ÉnergieMaroc" class="footer-logo" />
          <p class="footer-tagline">Plateforme E-Learning - Formation IA pour les Énergies Renouvelables</p>
        </div>
        <div class="footer-info">
          <p>Produit par <strong>ÉnergieMaroc</strong></p>
          <p class="footer-copyright">© {{ currentYear }} ÉnergieMaroc. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
const currentYear = new Date().getFullYear()
</script>

<style scoped>
.app-layout {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.main-content {
  flex: 1;
  padding: 2rem 0;
}

.footer {
  background: white;
  border-top: 1px solid var(--border-color);
  padding: 2rem 0;
  margin-top: auto;
}

.footer-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1.5rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 1rem;
}

.footer-brand {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.footer-logo {
  height: 32px;
  width: auto;
}

.footer-tagline {
  font-size: 0.875rem;
  color: var(--text-gray);
}

.footer-info {
  text-align: right;
}

.footer-info p {
  font-size: 0.875rem;
  color: var(--text-gray);
}

.footer-info strong {
  color: var(--primary-green);
}

.footer-copyright {
  font-size: 0.75rem;
  margin-top: 0.25rem;
}

@media (max-width: 768px) {
  .footer-container {
    flex-direction: column;
    text-align: center;
  }

  .footer-info {
    text-align: center;
  }
}
</style>
