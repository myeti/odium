<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { z } from 'zod'
import { Ban, Download, Ellipsis, Mail, Pencil, Search, Trash2, UserPlus } from '@lucide/vue'
import {
  Avatar,
  Badge,
  Button,
  Dropdown,
  DropdownItem,
  DropdownSeparator,
  EmptyState,
  Field,
  Grid,
  GridItem,
  Modal,
  NumberInput,
  Pagination,
  Panel,
  SelectInput,
  StringInput,
  Table,
  TagsInput,
  ToggleInput,
  Toolbar,
  useConfirm,
  useToast,
} from '@odium-ui/vue'
import type { TableColumn, TableSort } from '@odium-ui/vue/table'
import { customers as initial, day, euros, type Customer, type Plan } from './data'

const toast = useToast()
const confirm = useConfirm()

const rows = ref<Customer[]>([...initial])
const search = ref('')
const status = ref('all')
const sort = ref<TableSort | null>({ key: 'mrr', direction: 'desc' })
const selected = ref<number[]>([])
const page = ref(1)
const perPage = 12

const filtered = computed(() => {
  const q = search.value.trim().toLowerCase()
  return rows.value.filter(
    (c) =>
      (status.value === 'all' || c.status.toLowerCase() === status.value) &&
      (!q || `${c.name} ${c.email} ${c.company}`.toLowerCase().includes(q)),
  )
})
const sorted = computed(() => {
  const s = sort.value
  if (!s) return filtered.value
  const key = s.key as keyof Customer
  const factor = s.direction === 'asc' ? 1 : -1
  return [...filtered.value].sort((a, b) => (a[key] < b[key] ? -factor : a[key] > b[key] ? factor : 0))
})
const pages = computed(() => Math.max(1, Math.ceil(sorted.value.length / perPage)))
const pageRows = computed(() => sorted.value.slice((page.value - 1) * perPage, page.value * perPage))
watch([search, status], () => (page.value = 1))

const columns: TableColumn<Customer>[] = [
  { key: 'name', label: 'Customer', sortable: true },
  { key: 'plan', label: 'Plan', sortable: true },
  { key: 'status', label: 'Status', sortable: true },
  { key: 'seats', label: 'Seats', numeric: true, sortable: true },
  { key: 'mrr', label: 'MRR', numeric: true, sortable: true, format: (v) => euros.format(v as number) },
  { key: 'since', label: 'Since', sortable: true, format: (v) => day.format(new Date(v as string)) },
  { key: 'actions', label: 'Actions', align: 'end', width: '4rem' },
]
const statusTone = { Active: 'success', Trial: 'main', Churned: 'danger' } as const

async function remove(ids: number[]) {
  const names = rows.value.filter((c) => ids.includes(c.id)).map((c) => c.name)
  const ok = await confirm({
    title: ids.length > 1 ? `Delete ${ids.length} customers?` : `Delete ${names[0]}?`,
    message: 'Their data and invoices will be removed. This cannot be undone.',
    confirmLabel: 'Delete',
    danger: true,
  })
  if (!ok) return
  rows.value = rows.value.filter((c) => !ids.includes(c.id))
  selected.value = selected.value.filter((id) => !ids.includes(id))
  toast.success({
    title: 'Deleted',
    message: ids.length > 1 ? `${ids.length} customers were deleted.` : `${names[0]} was deleted.`,
  })
}

// Add customer
const adding = ref(false)
const draft = ref({
  name: '',
  email: '',
  company: '',
  plan: 'Team' as Plan,
  seats: 5 as number | null,
  tags: [] as string[],
})
const plans: Plan[] = ['Starter', 'Team', 'Enterprise']

function add() {
  const d = draft.value
  rows.value = [
    {
      id: Math.max(...rows.value.map((c) => c.id), 0) + 1,
      name: d.name,
      email: d.email,
      company: d.company || '—',
      plan: d.plan,
      status: 'Trial',
      seats: d.seats ?? 1,
      mrr: 0,
      since: new Date().toISOString(),
    },
    ...rows.value,
  ]
  adding.value = false
  toast.success({ title: 'Customer added', message: `${d.name} starts a ${d.plan} trial.` })
  draft.value = { name: '', email: '', company: '', plan: 'Team', seats: 5, tags: [] }
}
</script>

<template>
  <Teleport to="#page-actions" defer>
    <Button soft :icon-left="Download" @click="toast('Export started: customers.csv')">Export</Button>
    <Button main plain :icon-left="UserPlus" @click="adding = true">Add customer</Button>
  </Teleport>

  <!-- A screen page: the panel fills it, the table scrolls inside. -->
  <Panel fill>
    <Toolbar label="Filters">
      <StringInput
        v-model="search"
        type="search"
        :icon="Search"
        placeholder="Search name, email, company"
        aria-label="Search customers"
      />
      <ToggleInput
        v-model="status"
        aria-label="Status"
        :options="[
          { label: 'All', value: 'all' },
          { label: 'Active', value: 'active' },
          { label: 'Trial', value: 'trial' },
          { label: 'Churned', value: 'churned' },
        ]"
      />
      <template v-if="selected.length" #end>
        <Button danger soft :icon-left="Trash2" @click="remove(selected)">Delete {{ selected.length }}</Button>
      </template>
    </Toolbar>

    <Table
      v-model:sort="sort"
      v-model:selected="selected"
      :columns="columns"
      :rows="pageRows"
      caption="Customers"
      hide-caption
      selectable
      manual-sort
      fill
    >
      <template #empty>
        <EmptyState
          small
          :icon="Search"
          title="No customer found"
          description="Try another name, email or company, or another status."
        />
      </template>
      <template #cell-name="{ row }">
        <div class="stack row nowrap">
          <Avatar :name="(row as Customer).name" decorative />
          <div>
            <strong>{{ (row as Customer).name }}</strong>
            <p class="text muted xsmall">{{ (row as Customer).email }} · {{ (row as Customer).company }}</p>
          </div>
        </div>
      </template>
      <template #cell-status="{ value }">
        <Badge dot v-bind="{ [statusTone[value as Customer['status']]]: true }" :label="value as string" />
      </template>
      <template #cell-actions="{ row }">
        <Dropdown align="end" menu-label="Customer actions">
          <template #trigger="{ props }">
            <Button
              v-bind="props"
              small
              soft
              :aria-label="`Actions for ${(row as Customer).name}`"
              :icon-left="Ellipsis"
            />
          </template>
          <DropdownItem :icon="Pencil" @select="toast(`Editing ${(row as Customer).name}`)">Edit</DropdownItem>
          <DropdownItem :icon="Mail" @select="toast(`Email sent to ${(row as Customer).email}`)"
            >Send email</DropdownItem
          >
          <DropdownItem :icon="Ban" @select="toast.warn({ title: 'Suspended', message: (row as Customer).name })"
            >Suspend</DropdownItem
          >
          <DropdownSeparator />
          <DropdownItem :icon="Trash2" danger @select="remove([(row as Customer).id])">Delete</DropdownItem>
        </Dropdown>
      </template>
    </Table>

    <template #footer>
      <span class="text muted small">{{ sorted.length }} customers</span>
      <Pagination v-model:page="page" :pages="pages" small />
    </template>
  </Panel>

  <Modal v-model:open="adding" title="Add customer" subtitle="They start on a 14-day trial.">
    <form id="add-customer" class="form" @submit.prevent="add">
      <Grid :cols="2">
        <GridItem>
          <Field label="Name">
            <StringInput v-model="draft.name" name="name" required autocomplete="off" />
          </Field>
        </GridItem>
        <GridItem>
          <Field label="Email">
            <StringInput
              v-model="draft.email"
              name="email"
              type="email"
              required
              :schema="z.email('Enter a valid email')"
            />
          </Field>
        </GridItem>
        <GridItem>
          <Field label="Company" hint="Optional">
            <StringInput v-model="draft.company" name="company" />
          </Field>
        </GridItem>
        <GridItem>
          <Field label="Seats">
            <NumberInput v-model="draft.seats" name="seats" :min="1" :max="500" required />
          </Field>
        </GridItem>
        <GridItem>
          <Field label="Plan">
            <SelectInput v-model="draft.plan" name="plan" :options="plans" />
          </Field>
        </GridItem>
        <GridItem>
          <Field label="Tags" hint="Enter to add">
            <TagsInput v-model="draft.tags" name="tags" />
          </Field>
        </GridItem>
      </Grid>
    </form>
    <template #footer>
      <Button soft small @click="adding = false">Cancel</Button>
      <Button main plain small type="submit" form="add-customer">Add customer</Button>
    </template>
  </Modal>
</template>
