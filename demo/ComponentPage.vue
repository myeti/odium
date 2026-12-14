<script setup lang="ts">
// A styleguide page: one component, one panel per example, its code under it.
import { computed } from 'vue'
import { Breadcrumb, EmptyState, Heading, Panel } from '@odium-ui/vue'
import ShowcaseCode from './ShowcaseCode.vue'
import { examples, type StyleguidePage } from './styleguide'

const props = defineProps<{ page: StyleguidePage }>()

const items = computed(() => examples(props.page.name))

// Each example's rendered element, for its HTML code.
const previews: Record<string, Element | null> = {}
const keep = (path: string) => (el: unknown) => (previews[path] = el as Element | null)
</script>

<template>
  <div class="stack large">
    <Breadcrumb
      :items="[
        { label: 'Styleguide' },
        { label: page.category.title, to: `/styleguide/${page.category.name}` },
        { label: page.title },
      ]"
    />
    <template v-for="item in items" :key="item.path">
      <!-- An example that is itself a surface (a panel, a card): no panel around it. -->
      <section v-if="item.bare" :id="item.name" class="stack" :data-quick-menu-label="item.title">
        <!-- Sized like the panels' titles, spaced by the section's stack. -->
        <Heading :level="3" :title="item.title" :subtitle="item.description" flush />
        <div :ref="keep(item.path)" class="stack"><component :is="item.component" /></div>
        <ShowcaseCode
          :source="item.source"
          :react="item.react"
          :path="item.path"
          :preview="() => previews[item.path]"
        />
      </section>
      <Panel
        v-else
        :id="item.name"
        :title="item.title"
        :subtitle="item.description"
        :data-quick-menu-label="item.title"
      >
        <div class="stack large">
          <div :ref="keep(item.path)" class="stack"><component :is="item.component" /></div>
          <ShowcaseCode
            :source="item.source"
            :react="item.react"
            :path="item.path"
            :preview="() => previews[item.path]"
          />
        </div>
      </Panel>
    </template>

    <Panel v-if="!items.length">
      <EmptyState :icon="page.category.icon" :title="`No ${page.title} examples yet`" />
    </Panel>
  </div>
</template>
