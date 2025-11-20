// src/router/index.js
import { createRouter, createWebHistory } from 'vue-router';
import Home from '../components/Home.vue'; // your main page
import Portfolio from '../components/portfolio.vue';

const routes = [
  { path: '/', name: 'Home', component: Home },
  { path: '/portfolio', name: 'Portfolio', component: Portfolio },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router
