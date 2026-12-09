<script setup lang="ts">
import { computed } from 'vue'
import Button from '../button/Button.vue'
import Icon from '../_internal/Icon.vue'

defineOptions({ name: 'OdPricingCard' })

const props = withDefaults(
  defineProps<{
    name: string
    price: string | number
    // E.g. "/ month".
    period?: string
    description?: string
    // A plain string is an included feature.
    features?: (string | { label: string; included?: boolean })[]
    // Call to action (a Button): its text, and its route if any (otherwise
    // it emits `select`).
    cta?: string
    to?: string | object
    // Highlighted plan, with an optional badge ("Most popular").
    featured?: boolean
    badge?: string
    // Hidden prefix of the excluded features, for assistive technology.
    excludedLabel?: string
  }>(),
  { excludedLabel: 'Not included:' },
)

defineEmits<{ select: [] }>()

const items = computed(() =>
  (props.features ?? []).map((f) => (typeof f === 'string' ? { label: f, included: true } : { included: true, ...f })),
)
</script>

<template>
  <article class="pricing-card" :class="{ featured }">
    <div class="pricing-card_header">
      <h3 class="pricing-card_name">{{ name }}</h3>
      <span v-if="badge" class="pricing-card_badge">{{ badge }}</span>
    </div>
    <p v-if="description" class="pricing-card_description">{{ description }}</p>
    <p class="pricing-card_price">
      <span class="pricing-card_amount">{{ price }}</span>
      <span v-if="period" class="pricing-card_period">{{ period }}</span>
    </p>
    <ul v-if="items.length" class="pricing-card_features" role="list">
      <li v-for="item in items" :key="item.label" class="pricing-card_feature" :class="{ excluded: !item.included }">
        <span class="pricing-card_icon"><Icon :name="item.included ? 'check' : 'minus'" /></span>
        <span>
          <span v-if="!item.included" class="pricing-card_hidden">{{ excludedLabel }} </span>{{ item.label }}
        </span>
      </li>
    </ul>
    <div v-if="cta || $slots.footer" class="pricing-card_footer">
      <slot name="footer">
        <Button class="pricing-card_cta" :to="to" :main="featured" :plain="featured" @click="$emit('select')">{{
          cta
        }}</Button>
      </slot>
    </div>
  </article>
</template>
