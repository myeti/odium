<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRoute } from 'vue-router'
import {
  Brand,
  Button,
  CommandPalette,
  ConfirmHost,
  MainMenu,
  Nav,
  NavGroup,
  NavItem,
  Page,
  PageHeader,
  QuickMenu,
  Toaster,
  UserCard,
  type CommandItem,
} from '@odium-ui/vue'
import { Languages, LogOut, Moon, Palette, PanelLeft, Rocket, Search, Settings, Sun } from '@lucide/vue'
import NotificationsMenu from './NotificationsMenu.vue'
import SettingsModal from './SettingsModal.vue'
import { dashboard } from './dashboard'
import { categories, styleguide } from './styleguide'
import { version } from '../packages/vue/package.json'
import { presets, settings } from './settings'

const route = useRoute()
const title = computed(() => route.meta.title as string | undefined)
const description = computed(() => route.meta.description as string | undefined)
const quickMenu = computed(() => route.meta.quickMenu as string | undefined)
const layout = computed(() => route.meta.layout as 'paper' | 'screen' | undefined)
// The sign-in pages come before the app: no menu, no page header.
const auth = computed(() => route.meta.auth === true)

const retracted = ref(false)
const settingsOpen = ref(false)
const paletteOpen = ref(false)

// ⌘K / Ctrl+K: every page, and the display settings.
const commands = computed<CommandItem[]>(() => [
  {
    id: 'setup',
    label: 'Setup',
    group: 'Get started',
    description: 'Install Odium UI, load its styles and build a first page.',
    icon: Rocket,
    to: '/setup',
  },
  ...dashboard.map((page) => ({
    id: page.name,
    label: page.title,
    group: 'Dashboard',
    icon: page.icon,
    to: `/${page.name}`,
  })),
  ...styleguide.map((page) => ({
    id: `styleguide-${page.name}`,
    label: page.title,
    group: 'Styleguide',
    description: page.description,
    keywords: [page.category.title],
    icon: page.category.icon,
    to: page.path,
  })),
  {
    id: 'theme',
    label: settings.theme === 'dark' ? 'Switch to the light theme' : 'Switch to the dark theme',
    group: 'Display',
    icon: settings.theme === 'dark' ? Sun : Moon,
    keywords: ['theme', 'dark', 'light'],
    action: () => (settings.theme = settings.theme === 'dark' ? 'light' : 'dark'),
  },
  ...presets
    .filter((p) => p.id !== settings.preset)
    .map((p) => ({
      id: `preset-${p.id}`,
      label: `${p.label} preset`,
      description: p.description,
      group: 'Display',
      icon: Palette,
      keywords: ['preset', 'theme', 'gradient', 'color', 'brand', 'accent', p.id],
      action: () => (settings.preset = p.id),
    })),
  {
    id: 'direction',
    label: settings.dir === 'ltr' ? 'Right-to-left layout' : 'Left-to-right layout',
    group: 'Display',
    icon: Languages,
    keywords: ['rtl', 'ltr', 'direction'],
    action: () => (settings.dir = settings.dir === 'ltr' ? 'rtl' : 'ltr'),
  },
  {
    id: 'attached',
    label: settings.attached ? 'Float the menu' : 'Attach the menu to the edge',
    group: 'Display',
    icon: PanelLeft,
    action: () => (settings.attached = !settings.attached),
  },
  { id: 'settings', label: 'Settings', group: 'Display', icon: Settings, action: () => (settingsOpen.value = true) },
])
</script>

<template>
  <RouterView v-if="auth" />
  <template v-else>
    <MainMenu v-model:retracted="retracted" :attached="settings.attached">
      <template #header>
        <Brand title="Odium UI" subtitle="Dashboard UI library" logo="./favicon.svg" />
      </template>

      <Nav>
        <NavGroup label="Get started">
          <NavItem title="Setup" to="/setup" :icon="Rocket" />
        </NavGroup>
        <NavGroup label="Dashboard">
          <NavItem
            v-for="page in dashboard"
            :key="page.name"
            :title="page.title"
            :to="`/${page.name}`"
            :icon="page.icon"
          />
        </NavGroup>
        <!-- A category per entry, opening on its components' pages. -->
        <NavGroup label="Styleguide">
          <NavItem
            v-for="category in categories"
            :key="category.name"
            :title="category.title"
            :icon="category.icon"
            :active="route.path === `/styleguide/${category.name}`"
          >
            <NavItem
              v-for="component in category.components"
              :key="component.name"
              :title="component.title"
              :to="`/styleguide/${category.name}/${component.name}`"
            />
          </NavItem>
        </NavGroup>
      </Nav>

      <template #footer>
        <Nav label="Account">
          <NavItem title="Settings" :icon="Settings" @click="settingsOpen = true" />
          <NavItem title="Sign out" :icon="LogOut" to="/sign-in" />
        </Nav>
        <UserCard username="Magalon" email="hello@odium.dev" to="/profile" />
      </template>
    </MainMenu>

    <Page :layout="layout">
      <template #header>
        <PageHeader :title="title" :subtitle="description">
          <!-- Pages teleport their own actions here. -->
          <template #right>
            <div id="page-actions" class="stack row" />
          </template>
          <!-- The app's tools: on the title's row, even on phones. -->
          <template #end>
            <Button
              soft
              aria-label="Search"
              aria-keyshortcuts="Meta+K Control+K"
              :icon-left="Search"
              @click="paletteOpen = true"
            />
            <NotificationsMenu />
          </template>
        </PageHeader>
      </template>

      <RouterView />

      <template #footer>Odium UI v{{ version }} · Made by Magalon</template>

      <template v-if="quickMenu" #aside>
        <QuickMenu :key="route.path" :selector="quickMenu" />
      </template>
    </Page>

    <SettingsModal v-model:open="settingsOpen" />
    <CommandPalette v-model:open="paletteOpen" :items="commands" />
  </template>
  <!-- One of each per app: every page's toasts and confirms. -->
  <Toaster :placement="settings.toastPlacement" />
  <ConfirmHost />
</template>
