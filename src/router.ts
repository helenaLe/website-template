import type { RouteRecordRaw } from 'vue-router'
import { DEFAULT_LOCALE, SUPPORTED_LOCALES } from './i18n'

const localePattern = `(${SUPPORTED_LOCALES.join('|')})`

export const routes: RouteRecordRaw[] = [
  {
    path: '/',
    redirect: `/${DEFAULT_LOCALE}`,
  },
  {
    path: `/:locale${localePattern}`,
    children: [
      { path: '', name: 'home', component: () => import('./pages/Home.vue') },
      { path: 'about', name: 'about', component: () => import('./pages/About.vue') },
      { path: 'services', name: 'services', component: () => import('./pages/Services.vue') },
      { path: 'blog', name: 'blog', component: () => import('./pages/Blog.vue') },
      {
        path: 'blog/:slug',
        name: 'blog-detail',
        component: () => import('./pages/BlogDetail.vue'),
      },
      { path: 'events', name: 'events', component: () => import('./pages/Events.vue') },
      {
        path: 'events/:slug',
        name: 'event-detail',
        component: () => import('./pages/EventDetail.vue'),
      },
      { path: 'contact', name: 'contact', component: () => import('./pages/Contact.vue') },
      { path: 'imprint', name: 'imprint', component: () => import('./pages/Imprint.vue') },
      { path: 'privacy', name: 'privacy', component: () => import('./pages/Privacy.vue') },
    ],
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: () => import('./pages/NotFound.vue'),
  },
]
