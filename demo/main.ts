import { createApp } from 'vue'
import { createRouter, createWebHashHistory } from 'vue-router'
import App from './App.vue'
import CategoryPage from './CategoryPage.vue'
import ComponentPage from './ComponentPage.vue'
import Setup from './Setup.vue'
import MagicLink from './auth/MagicLink.vue'
import SignIn from './auth/SignIn.vue'
import SignUp from './auth/SignUp.vue'
import { dashboard } from './dashboard'
import { categories, styleguide } from './styleguide'
import './settings'
import './styles.scss'

const router = createRouter({
  // Hash history: the demo works from any static host.
  history: createWebHashHistory(),
  routes: [
    { path: '/', redirect: `/${dashboard[0].name}` },
    // Before the app: the sign-in pages, without the app's shell.
    { path: '/sign-in', component: SignIn, meta: { auth: true } },
    { path: '/sign-up', component: SignUp, meta: { auth: true } },
    { path: '/magic-link', component: MagicLink, meta: { auth: true } },
    // How to use the library.
    {
      path: '/setup',
      component: Setup,
      meta: {
        title: 'Setup',
        description: 'Install Odium UI, load its styles and build a first page.',
        layout: 'paper',
        quickMenu: 'h2',
      },
    },
    // The simulated dashboard.
    ...dashboard.map((page) => ({
      path: `/${page.name}`,
      component: page.component,
      meta: { title: page.title, description: page.description, quickMenu: page.quickMenu, layout: page.layout },
    })),
    // The styleguide: a page per category (its components), a page per
    // component (its examples).
    ...categories.map((category) => ({
      path: `/styleguide/${category.name}`,
      component: CategoryPage,
      props: { category },
      meta: { title: category.title, description: category.description },
    })),
    ...styleguide.map((page) => ({
      path: page.path,
      component: ComponentPage,
      props: { page },
      // The examples, labelled by ComponentPage.
      meta: {
        title: page.title,
        description: page.description,
        quickMenu: '[data-quick-menu-label]',
        layout: page.layout,
      },
    })),
    // Former styleguide URLs.
    ...categories.map((category) => ({ path: `/${category.name}`, redirect: `/styleguide/${category.name}` })),
    { path: '/:pathMatch(.*)*', redirect: `/${dashboard[0].name}` },
  ],
  // Below the sticky page header.
  scrollBehavior: (to) => (to.hash ? { el: to.hash, top: 100, behavior: 'smooth' } : { top: 0 }),
})

createApp(App).use(router).mount('#app')
