<script setup lang="ts">
// Setup: how to use Odium UI in an app, from the install to a first page. Built
// with the library only, like every page of the demo.
import { BookOpen, ExternalLink, LogIn } from '@lucide/vue'
import { Button, CodeBlock, DescriptionItem, DescriptionList, Heading, Tab, Tabs } from '@odium-ui/vue'

const repo = 'https://github.com/myeti/odium-ui'
const docs = `${repo}/blob/main/docs`

const install = {
  vue: 'npm install @odium-ui/vue',
  react: 'npm install @odium-ui/react',
  css: 'npm install @odium-ui/sass',
}

const scss = `// styles.scss — the whole library, configured
@use '@odium-ui/sass' with (
  $preset: synth,
  $default-theme: auto
);`

const css = `// main.ts — or the precompiled stylesheet, default options
import '@odium-ui/sass/css'`

const fonts = `<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link
  rel="stylesheet"
  href="https://fonts.googleapis.com/css2?family=Geist:wght@400..700&family=Geist+Mono:wght@400..600&family=Space+Grotesk:wght@500..700&display=swap"
/>`

// A closing script tag can't appear as is inside this <script> block.
const scriptEnd = '</' + 'script>'

const vueApp = `<script setup lang="ts">
import { Brand, MainMenu, Nav, NavItem, Page, PageHeader, Panel, StatCard } from '@odium-ui/vue'
${scriptEnd}

<template>
  <MainMenu>
    <template #header><Brand title="Acme" /></template>
    <Nav>
      <NavItem title="Overview" to="/" />
      <NavItem title="Customers" to="/customers" />
    </Nav>
  </MainMenu>

  <Page>
    <template #header><PageHeader title="Overview" subtitle="Your business at a glance" /></template>
    <Panel title="This month">
      <StatCard label="Revenue" value="€184,210" :delta="12.4" caption="vs last month" />
    </Panel>
  </Page>
</template>`

const reactApp = `import { Brand, MainMenu, Nav, NavItem, Page, PageHeader, Panel, StatCard } from '@odium-ui/react'

export function App() {
  return (
    <>
      <MainMenu header={<Brand title="Acme" />}>
        <Nav>
          <NavItem title="Overview" to="/" />
          <NavItem title="Customers" to="/customers" />
        </Nav>
      </MainMenu>

      <Page header={<PageHeader title="Overview" subtitle="Your business at a glance" />}>
        <Panel title="This month">
          <StatCard label="Revenue" value="€184,210" delta={12.4} caption="vs last month" />
        </Panel>
      </Page>
    </>
  )
}`

const html = `<!-- No framework: the same classes, the same look -->
<section class="panel">
  <div class="heading panel_header">…</div>
  <div class="panel_body">
    <button type="button" class="button main plain">
      <span class="button_label">Save</span>
    </button>
  </div>
</section>`

const tools = `// Your own styles, with Odium UI's tools
@use '@odium-ui/sass/tools' as od;

.my-widget {
  @include od.glass;

  @include od.up(desktop) {
    padding: var(--od-space-l);
  }
}`
</script>

<template>
  <div class="stack large">
    <p class="text">
      Odium UI is a dark-first UI library for data-heavy apps. This whole site — the dashboard, the charts, the tables,
      the forms, even the sign-in — is built with it alone, without a line of CSS of its own. It comes as three
      packages: <code>@odium-ui/sass</code>, the styles, and <code>@odium-ui/vue</code> or <code>@odium-ui/react</code>,
      the components, which render the same markup. Here is how to set it up.
    </p>

    <section class="stack">
      <Heading flush title="Install" subtitle="Vue 3.5+, React 19+, or the styles alone for plain HTML." />
      <Tabs label="Package">
        <Tab name="vue" title="Vue"><CodeBlock :code="install.vue" language="bash" /></Tab>
        <Tab name="react" title="React"><CodeBlock :code="install.react" language="bash" /></Tab>
        <Tab name="css" title="HTML / CSS only"><CodeBlock :code="install.css" language="bash" /></Tab>
      </Tabs>
      <p class="text muted small">
        The Vue and React packages bring <code>@odium-ui/sass</code> as a peer dependency: npm installs it for you.
      </p>
    </section>

    <section class="stack">
      <Heading
        flush
        title="Load the styles"
        subtitle="Once, at your app's entry point. The components never import CSS."
      />
      <p class="text">
        The SCSS lets you configure Odium UI at compile time — the accent gradient, the brand color, the themes, the
        densities. The precompiled CSS uses the defaults. Either way, everything lives in the <code>odium</code> cascade
        layer: your own CSS always wins, whatever its specificity.
      </p>
      <CodeBlock :code="scss" title="styles.scss" language="scss" />
      <CodeBlock :code="css" title="main.ts" language="ts" />
    </section>

    <section class="stack">
      <Heading
        flush
        title="Load the fonts"
        subtitle="Geist for text, Space Grotesk for titles, Geist Mono for labels."
      />
      <p class="text">
        Odium UI doesn't ship font files: load them as you like — Google Fonts, Fontsource, self-hosted — or system
        fonts take over.
      </p>
      <CodeBlock :code="fonts" title="index.html" language="html" />
    </section>

    <section class="stack">
      <Heading flush title="Build a page" subtitle="An app shell: the menu, a page, a panel, a key figure." />
      <Tabs label="Framework">
        <Tab name="vue" title="Vue"><CodeBlock :code="vueApp" title="App.vue" language="vue" /></Tab>
        <Tab name="react" title="React"><CodeBlock :code="reactApp" title="App.tsx" language="tsx" /></Tab>
        <Tab name="html" title="HTML"><CodeBlock :code="html" title="index.html" language="html" /></Tab>
      </Tabs>
      <p class="text muted small">
        Every component also imports alone: <code>@odium-ui/vue/button</code>, <code>@odium-ui/react/button</code>. The
        React components are client components, ready for React Server Components frameworks.
      </p>
    </section>

    <section class="stack">
      <Heading flush title="Make it yours" subtitle="Options at compile time, tokens at runtime." />
      <DescriptionList inline divided>
        <DescriptionItem label="Presets & accent">
          <code>$preset</code> (<code>synth</code>, <code>ember</code>, <code>cobalt</code>, <code>aurora</code>,
          <code>flare</code>, <code>orchid</code>, <code>mono</code>) or <code>data-preset</code> on
          <code>&lt;html&gt;</code>; customize with <code>$gradient</code> and <code>$brand</code> (or
          <code>--od-gradient-from</code> / <code>--od-gradient-to</code> and <code>--od-color-brand</code>).
        </DescriptionItem>
        <DescriptionItem label="Themes">
          Dark by default, light, or <code>auto</code> to follow the system; <code>data-theme</code> on
          <code>&lt;html&gt;</code> switches it.
        </DescriptionItem>
        <DescriptionItem label="Density">
          <code>data-density="compact"</code> or <code>"comfortable"</code> on <code>&lt;html&gt;</code>: everything
          scales with it.
        </DescriptionItem>
        <DescriptionItem label="Direction">
          <code>dir="rtl"</code>: every component mirrors, nothing to add.
        </DescriptionItem>
        <DescriptionItem label="Tokens">
          Colors, spacing, radii, type, motion and shadows are <code>--od-*</code> custom properties: override any of
          them.
        </DescriptionItem>
      </DescriptionList>
      <CodeBlock :code="tools" title="widget.scss" language="scss" />
    </section>

    <section class="stack">
      <Heading flush title="Go further" subtitle="Every component, its props, classes and accessibility notes." />
      <div class="stack row">
        <Button soft :icon-left="BookOpen" to="/styleguide/foundations">Browse the styleguide</Button>
        <Button soft :icon-left="LogIn" to="/sign-in">See the sign-in pages</Button>
        <!-- External: plain links, with the Button's classes. -->
        <a class="button soft" :href="docs" target="_blank" rel="noopener">
          <span class="button_icon"><ExternalLink /></span>
          <span class="button_label">Documentation</span>
        </a>
        <a class="button soft" :href="repo" target="_blank" rel="noopener">
          <span class="button_icon"><ExternalLink /></span>
          <span class="button_label">Source on GitHub</span>
        </a>
      </div>
    </section>
  </div>
</template>
