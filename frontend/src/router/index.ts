import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '../stores/auth'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/login', name: 'login', component: () => import('../views/LoginView.vue'), meta: { public: true } },
    { path: '/register', name: 'register', component: () => import('../views/RegisterView.vue'), meta: { public: true } },
    { path: '/', name: 'courses', component: () => import('../views/CourseListView.vue') },
    { path: '/curso/:id', name: 'course', component: () => import('../views/CourseLandingView.vue'), props: true },
    {
      path: '/curso/:courseId/aula/:lessonId',
      name: 'lesson',
      component: () => import('../views/LessonPlayerView.vue'),
      props: true,
    },
    {
      path: '/admin',
      name: 'admin',
      component: () => import('../views/AdminView.vue'),
      meta: { requiresAdmin: true },
    },
  ],
})

router.beforeEach((to) => {
  const auth = useAuthStore()

  if (!to.meta.public && !auth.token) {
    return { name: 'login' }
  }

  if (to.meta.requiresAdmin && auth.user?.role !== 'admin') {
    return { name: 'courses' }
  }

  if (to.meta.public && auth.token) {
    return { name: 'courses' }
  }

  return true
})

export default router
