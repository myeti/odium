<script setup lang="ts">
import { toneClasses, type ToneProps } from '../../utils'

defineOptions({ name: 'OdQuote' })

const props = defineProps<
  ToneProps & {
    author?: string
    // The work quoted (a title), shown in <cite>.
    source?: string
    // URL of the source, for the <blockquote cite> attribute.
    cite?: string
  }
>()
</script>

<template>
  <figure class="quote" :class="toneClasses(props)">
    <blockquote class="quote_text" :cite="cite"><slot /></blockquote>
    <figcaption v-if="author || source" class="quote_caption">
      <span v-if="author" class="quote_author">{{ author }}</span>
      <template v-if="author && source">, </template>
      <cite v-if="source" class="quote_source">{{ source }}</cite>
    </figcaption>
  </figure>
</template>
