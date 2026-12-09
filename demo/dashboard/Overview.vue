<script setup lang="ts">
import { ref } from 'vue'
import { CreditCard, Cpu, FileText, Heart, Layers, ShoppingCart, TrendingUp, Users } from '@lucide/vue'
import {
  Announcement,
  Badge,
  Button,
  ColumnChart,
  DonutChart,
  Grid,
  GridItem,
  Heading,
  LineChart,
  MetricCard,
  NotificationGroup,
  NotificationItem,
  NotificationList,
  Panel,
  StatCard,
  Table,
  ToggleInput,
  useToast,
} from '@odium-ui/vue'
import { notificationGroups } from '../notifications'
import { day, days, euros, months, orders, revenueByChannel, sessions, traffic, type Order } from './data'

const toast = useToast()
const period = ref('30d')
const maintenance = ref(true)
const stacked = ref(true)

const statusTone = { Paid: 'success', Pending: 'warn', Refunded: 'main', Failed: 'danger' } as const

function exportReport() {
  toast.promise(new Promise((resolve) => setTimeout(resolve, 1800)), {
    loading: { title: 'Exporting', message: 'Preparing the overview report…' },
    success: { title: 'Export ready', message: 'overview-2026-12.pdf was downloaded.' },
    error: { title: 'Export failed', message: 'Try again in a moment.' },
  })
}
</script>

<template>
  <Teleport to="#page-actions" defer>
    <ToggleInput
      v-model="period"
      aria-label="Period"
      :options="[
        { label: '7 days', value: '7d' },
        { label: '30 days', value: '30d' },
        { label: '12 months', value: '12m' },
      ]"
    />
    <Button main plain :icon-left="FileText" @click="exportReport">Export</Button>
  </Teleport>

  <Announcement v-if="maintenance" title="Scheduled maintenance" dismissible @dismiss="maintenance = false">
    The dashboard will be read-only on Sunday from 02:00 to 04:00 UTC.
  </Announcement>

  <Heading title="Key figures" subtitle="Compared with the previous period" />
  <Grid :cols="4">
    <GridItem>
      <StatCard
        label="Revenue"
        :value="euros.format(184_210)"
        :delta="12.4"
        caption="vs last month"
        :icon="TrendingUp"
        main
        :trend="[12, 18, 15, 22, 28, 25, 34, 38]"
      />
    </GridItem>
    <GridItem>
      <StatCard
        label="Orders"
        value="1,284"
        :delta="6.1"
        caption="vs last month"
        :icon="ShoppingCart"
        :trend="[40, 42, 39, 45, 48, 47, 52, 55]"
      />
    </GridItem>
    <GridItem>
      <StatCard
        label="Active customers"
        value="842"
        :delta="-2.3"
        caption="vs last month"
        :icon="Users"
        :trend="[60, 58, 61, 57, 55, 56, 54]"
      />
    </GridItem>
    <GridItem>
      <StatCard
        label="Failed payments"
        value="1.8%"
        :delta="-0.6"
        invert-trend
        caption="down is good"
        :icon="CreditCard"
        success
        :trend="[3.1, 2.9, 2.6, 2.4, 2.2, 2, 1.8]"
      />
    </GridItem>
  </Grid>

  <Heading :level="3" title="System" subtitle="Live, refreshed every minute" />
  <Grid :cols="4">
    <GridItem
      ><MetricCard label="Health" :icon="Heart" value="11" total="11" caption="All checks pass" success
    /></GridItem>
    <GridItem
      ><MetricCard label="CPU" :icon="Cpu" value="5.4%" :progress="5.4" caption="4 cores · load 0.75"
    /></GridItem>
    <GridItem
      ><MetricCard label="Memory" :icon="Layers" value="2.2 GB" total="7.6 GB" :progress="29" caption="29% used"
    /></GridItem>
    <GridItem><MetricCard display label="Workflows" value="96" :progress="28" invert /></GridItem>
  </Grid>

  <Heading title="Performance" />
  <Grid :cols="12">
    <GridItem :span-cols="8">
      <Panel title="Revenue by channel" subtitle="2026, in euros">
        <template #header>
          <ToggleInput
            :model-value="stacked ? 'stacked' : 'grouped'"
            aria-label="Columns"
            :options="[
              { label: 'Stacked', value: 'stacked' },
              { label: 'Grouped', value: 'grouped' },
            ]"
            @update:model-value="stacked = $event === 'stacked'"
          />
        </template>
        <ColumnChart
          :labels="months"
          :series="revenueByChannel"
          :stacked="stacked"
          :format="(v) => euros.format(v)"
          title="Revenue by channel, 2026"
        />
      </Panel>
    </GridItem>
    <GridItem :span-cols="4">
      <Panel title="Traffic sources" subtitle="Sessions, November">
        <DonutChart :items="traffic" title="Traffic sources" total-label="Sessions" />
      </Panel>
    </GridItem>
    <GridItem :span-cols="8">
      <Panel title="Sessions" subtitle="Per day, this month vs last">
        <LineChart :labels="days" :series="sessions" area title="Sessions per day" height="14rem" />
      </Panel>
    </GridItem>
    <GridItem :span-cols="4">
      <Panel title="Activity">
        <NotificationList label="Recent activity">
          <NotificationGroup v-for="group in notificationGroups" :key="group.label" :label="group.label">
            <NotificationItem
              v-for="n in group.items"
              :key="n.id"
              :title="n.title"
              :message="n.message"
              :time="n.time"
              :icon="n.icon"
              :new="n.isNew"
              :important="n.important"
              :danger="n.danger"
            />
          </NotificationGroup>
        </NotificationList>
      </Panel>
    </GridItem>
  </Grid>

  <Heading title="Recent orders" subtitle="The last 8 orders, all channels">
    <template #right>
      <Button small soft to="/customers">All customers</Button>
    </template>
  </Heading>
  <Panel>
    <Table
      :columns="[
        { key: 'id', label: 'Order', width: '6rem', format: (v: number) => `#${v}` },
        { key: 'customer', label: 'Customer' },
        { key: 'status', label: 'Status' },
        { key: 'date', label: 'Date', format: (v: string) => day.format(new Date(v)) },
        { key: 'amount', label: 'Amount', numeric: true, format: (v: number) => euros.format(v) },
      ]"
      :rows="orders"
      caption="Recent orders"
      hide-caption
    >
      <template #cell-customer="{ row }">
        <strong>{{ (row as Order).customer }}</strong>
        <p class="text muted xsmall">{{ (row as Order).email }}</p>
      </template>
      <template #cell-status="{ value }">
        <Badge v-bind="{ [statusTone[value as Order['status']]]: true }" :label="value as string" />
      </template>
    </Table>
  </Panel>
</template>
