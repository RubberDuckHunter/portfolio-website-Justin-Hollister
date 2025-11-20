<template>
  <section class="home">
    <img src="../assets/profile.jpg" alt="Justin Hollister" class="hero-img" />
    <div class="intro">
      <h2>Hello, I am Justin Hollister</h2>
      <p>
        I am an aspiring web developer focused on creating clean designs for websites and applications.
      </p>
    </div>
  </section>
</template>

<script>
export default {
  name: "Home",
};
</script>

<style scoped>
.home {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 3rem 2rem;
}

.hero-img {
  border-radius: 50%;
  width: 200px;
  height: 200px;
  object-fit: cover;
  margin: 1rem;
  box-shadow: 0 4px 10px rgba(0,0,0,0.2);
}

.intro {
  max-width: 600px;
  margin: 1rem;
}

.intro h2 {
  font-size: 2rem;
  color: #1E3A8A;
  margin-bottom: 1rem;
}

.intro p {
  font-size: 1.1rem;
  color: #374151;
}
</style>
