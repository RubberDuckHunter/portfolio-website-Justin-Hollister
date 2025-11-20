<template>
  <div id="app">
    <!-- HEADER -->
    <header>
      <div class="logo">Justin Hollister</div>
      <nav>
        <router-link to="/">Home</router-link>
        <router-link to="/portfolio">Portfolio</router-link>
      </nav>
    </header>

    <!-- ROUTER VIEW -->
    <main>
      <router-view />
    </main>

    <!-- FOOTER -->
    <footer>
      <p>
        © 2025 Justin Hollister |
        <a href="https://github.com/RubberDuckHunter/portfolio-website-Justin-Hollister" target="_blank">GitHub</a>
      </p>
    </footer>
  </div>
</template>

<script>
export default {
  name: "App",
};
</script>

<style>
#app {
  font-family: 'Inter', sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  margin: 0;
  padding: 0;
  background-color: #F9FAFB;
  color: #111827;
}

/* HEADER */
header {
  background-color: #1E3A8A;
  color: white;
  padding: 1rem 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
}

header .logo {
  font-size: 1.5rem;
  font-weight: 600;
}

nav a {
  color: white;
  text-decoration: none;
  margin-left: 1rem;
  font-weight: 500;
}

nav a:hover {
  color: #3B82F6;
}

/* MAIN */
main {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 2rem;
}

/* FOOTER */
footer {
  background-color: #1E3A8A;
  color: white;
  text-align: center;
  padding: 1rem;
}

footer a {
  color: #3B82F6;
  text-decoration: none;
}

footer a:hover {
  text-decoration: underline;
}
</style>
