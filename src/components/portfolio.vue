<template>
  <section class="portfolio">
    <h1>My GitHub Portfolio</h1>

    <!-- Loading Message -->
    <p v-if="loading">Loading repositories...</p>

    <!-- Error Display -->
    <p v-if="error" class="error">{{ error }}</p>

    <!-- Repo List -->
    <ul v-if="repos.length && !loading">
      <li v-for="repo in repos" :key="repo.id" class="repo-card">
        <a :href="repo.html_url" target="_blank" class="repo-title">
          {{ repo.name }}
        </a>

        <p class="repo-desc">
          {{ repo.description || "No description available." }}
        </p>

        <div class="repo-meta">
          <span><strong>Language:</strong> {{ repo.language || "N/A" }}</span>
          <span><strong>Updated:</strong> {{ formatDate(repo.updated_at) }}</span>
        </div>
      </li>
    </ul>
  </section>
</template>

<script>
export default {
  name: "Portfolio",
  data() {
    return {
      repos: [],
      loading: true,
      error: null,
    };
  },
  async created() {
    try {
      const response = await fetch(
        "https://api.github.com/users/RubberDuckHunter/repos"
      );

      if (!response.ok) throw new Error("Failed to fetch repositories.");

      this.repos = await response.json();
    } catch (err) {
      this.error = err.message;
    } finally {
      this.loading = false;
    }
  },
  methods: {
    formatDate(dateString) {
      return new Date(dateString).toLocaleDateString();
    },
  },
};
</script>

<style scoped>
.portfolio {
  max-width: 900px;
  margin: 2rem auto;
  padding: 1.5rem;
}

h1 {
  color: #1e3a8a;
  margin-bottom: 1.5rem;
  text-align: center;
}

.error {
  color: red;
  font-weight: bold;
}

ul {
  list-style: none;
  padding: 0;
}

.repo-card {
  background: white;
  border-radius: 8px;
  padding: 1rem 1.25rem;
  margin-bottom: 1rem;
  border: 1px solid #e5e7eb;
  box-shadow: 0 2px 6px rgba(0,0,0,0.04);
}

.repo-title {
  color: #1e3a8a;
  font-size: 1.2rem;
  text-decoration: none;
  font-weight: 600;
}

.repo-title:hover {
  color: #3b82f6;
}

.repo-desc {
  margin-top: 0.5rem;
  color: #4b5563;
}

.repo-meta {
  margin-top: 0.5rem;
  font-size: 0.9rem;
  color: #374151;
  display: flex;
  gap: 2rem;
  flex-wrap: wrap;
}
</style>
