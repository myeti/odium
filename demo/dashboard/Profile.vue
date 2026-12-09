<script setup lang="ts">
import { computed, ref } from 'vue'
import { z } from 'zod'
import { Bell, Lock, Save, User } from '@lucide/vue'
import {
  AvatarGroup,
  Badge,
  Button,
  CheckboxInput,
  Checkboxes,
  ColorInput,
  DateInput,
  DescriptionItem,
  DescriptionList,
  Disclosure,
  DisclosureGroup,
  Field,
  FileDropInput,
  Grid,
  GridItem,
  Heading,
  Panel,
  ProgressBar,
  Radioboxes,
  SecretInput,
  SelectInput,
  StringInput,
  Suggestions,
  SwitchInput,
  Tab,
  Tabs,
  TextInput,
  ProfileCard,
  useConfirm,
  useToast,
} from '@odium-ui/vue'

const toast = useToast()
const confirm = useConfirm()
const tab = ref('profile')
const team = ['Ada Lovelace', 'Alan Turing', 'Grace Hopper', 'Edsger Dijkstra', 'Barbara Liskov', 'Donald Knuth'].map(
  (name) => ({ name }),
)

// Profile
const profile = ref({
  name: 'Magalon',
  email: 'hello@odium.dev',
  role: 'Product designer',
  city: 'Lyon',
  bio: 'Designing calm, dense dashboards.',
  birthday: '',
  accent: '#3987e5',
  avatar: [] as File[],
})
const cities = ['Lyon', 'Paris', 'Marseille', 'Lille', 'Bordeaux', 'Nantes', 'Toulouse', 'Strasbourg']
const timezones = ['Europe/Paris', 'Europe/London', 'America/New_York', 'Asia/Tokyo']
const timezone = ref('Europe/Paris')

// Notifications
const emailOn = ref(true)
const pushOn = ref(false)
const topics = ref(['billing', 'security'])
const digest = ref('weekly')

// Security
const password = ref('')
const strength = computed(() => {
  const p = password.value
  return [p.length >= 12, /[A-Z]/.test(p), /\d/.test(p), /[^A-Za-z0-9]/.test(p)].filter(Boolean).length * 25
})
const twoFactor = ref(true)

function save(what: string) {
  toast.success({ title: 'Saved', message: `${what} updated.` })
}

async function deleteAccount() {
  const ok = await confirm({
    title: 'Delete your account?',
    message: 'Your dashboards, reports and data will be erased. This cannot be undone.',
    confirmLabel: 'Delete account',
    danger: true,
  })
  if (ok) toast.danger({ title: 'Account scheduled for deletion', message: 'You have 30 days to change your mind.' })
}
</script>

<template>
  <Grid :cols="12">
    <GridItem :span-cols="4" sticky>
      <div class="stack">
        <ProfileCard
          :name="profile.name"
          :role="profile.role"
          :stats="[
            { label: 'Dashboards', value: '12' },
            { label: 'Reports', value: '48' },
            { label: 'Since', value: '2024' },
          ]"
        />
        <Panel title="Account">
          <DescriptionList divided>
            <DescriptionItem label="Plan"><Badge main dot label="Team" /></DescriptionItem>
            <DescriptionItem label="Workspace" value="Acme Analytics" />
            <DescriptionItem label="Member since" value="March 2024" />
            <DescriptionItem label="Team">
              <AvatarGroup :items="team" :max="4" size="small" label="Team members" />
            </DescriptionItem>
          </DescriptionList>
        </Panel>
      </div>
    </GridItem>

    <GridItem :span-cols="8">
      <Tabs v-model="tab">
        <Tab name="profile" title="Profile" :icon="User">
          <Panel>
            <form class="form" @submit.prevent="save('Profile')">
              <Grid :cols="2">
                <GridItem>
                  <Field label="Name">
                    <StringInput v-model="profile.name" name="name" required />
                  </Field>
                </GridItem>
                <GridItem>
                  <Field label="Email">
                    <StringInput
                      v-model="profile.email"
                      name="email"
                      type="email"
                      required
                      :schema="z.email('Enter a valid email')"
                    />
                  </Field>
                </GridItem>
                <GridItem>
                  <Field label="Role">
                    <StringInput v-model="profile.role" name="role" />
                  </Field>
                </GridItem>
                <GridItem>
                  <Field label="City">
                    <StringInput v-model="profile.city" name="city" />
                    <Suggestions :items="cities" />
                  </Field>
                </GridItem>
                <GridItem>
                  <Field label="Birthday" hint="Optional">
                    <DateInput v-model="profile.birthday" name="birthday" />
                  </Field>
                </GridItem>
                <GridItem>
                  <Field label="Time zone">
                    <SelectInput v-model="timezone" name="timezone" :options="timezones" />
                  </Field>
                </GridItem>
                <GridItem :span-cols="2">
                  <Field label="Bio" hint="A sentence or two">
                    <TextInput v-model="profile.bio" name="bio" :rows="2" :max-rows="6" />
                  </Field>
                </GridItem>
                <GridItem>
                  <Field label="Accent color">
                    <ColorInput
                      v-model="profile.accent"
                      name="accent"
                      :swatches="['#3987e5', '#199e70', '#c98500', '#d55181']"
                    />
                  </Field>
                </GridItem>
                <GridItem>
                  <Field label="Avatar" hint="PNG or JPEG">
                    <FileDropInput v-model="profile.avatar" name="avatar" accept="image/png,image/jpeg" />
                  </Field>
                </GridItem>
              </Grid>
              <div class="stack row end">
                <Button main plain :icon-left="Save" type="submit">Save profile</Button>
              </div>
            </form>
          </Panel>
        </Tab>

        <Tab name="notifications" title="Notifications" :icon="Bell">
          <Panel>
            <form class="form" @submit.prevent="save('Notifications')">
              <SwitchInput v-model="emailOn" label="Email notifications" />
              <SwitchInput v-model="pushOn" label="Push notifications" />
              <Field label="Topics">
                <Checkboxes
                  v-model="topics"
                  name="topics"
                  :options="[
                    { label: 'Billing', value: 'billing', hint: 'Invoices, failed payments' },
                    { label: 'Security', value: 'security', hint: 'New sign-ins, password changes' },
                    { label: 'Product news', value: 'news' },
                  ]"
                />
              </Field>
              <Field label="Digest">
                <Radioboxes
                  v-model="digest"
                  name="digest"
                  inline
                  :options="[
                    { label: 'Daily', value: 'daily' },
                    { label: 'Weekly', value: 'weekly' },
                    { label: 'Never', value: 'never' },
                  ]"
                />
              </Field>
              <div class="stack row end">
                <Button main plain :icon-left="Save" type="submit">Save preferences</Button>
              </div>
            </form>
          </Panel>
        </Tab>

        <Tab name="security" title="Security" :icon="Lock">
          <Panel title="Password" subtitle="At least 12 characters, with a capital, a digit and a symbol">
            <form class="form" @submit.prevent="save('Password')">
              <Field label="New password">
                <SecretInput
                  v-model="password"
                  name="password"
                  autocomplete="new-password"
                  required
                  :schema="z.string().min(12, 'Use at least 12 characters')"
                />
              </Field>
              <ProgressBar
                :value="strength"
                label="Strength"
                :success="strength === 100"
                :warn="strength > 25 && strength < 100"
                :danger="strength <= 25"
                small
              />
              <CheckboxInput v-model="twoFactor" label="Require two-factor authentication" />
              <div class="stack row end">
                <Button main plain type="submit">Update password</Button>
              </div>
            </form>
          </Panel>

          <Heading :level="3" title="Questions" />
          <DisclosureGroup exclusive>
            <Disclosure title="What is two-factor authentication?">
              A code from your phone is asked for after your password, so a stolen password alone isn't enough.
            </Disclosure>
            <Disclosure title="I lost my phone, what now?">
              Use one of your recovery codes, then set up two-factor authentication again on a new device.
            </Disclosure>
          </DisclosureGroup>

          <Heading :level="3" title="Danger zone" danger />
          <Panel danger soft title="Delete account" subtitle="Erases your dashboards, reports and data.">
            <template #footer>
              <Button danger plain small @click="deleteAccount">Delete account</Button>
            </template>
          </Panel>
        </Tab>
      </Tabs>
    </GridItem>
  </Grid>
</template>
