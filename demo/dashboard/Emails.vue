<script setup lang="ts">
import { computed, reactive, ref, watch } from 'vue'
import { useRoute, useRouter, type LocationQueryRaw } from 'vue-router'
import { z } from 'zod'
import {
  Archive,
  ArchiveRestore,
  Download,
  Forward,
  Inbox,
  Mail as MailIcon,
  MailOpen,
  Paperclip,
  Pencil,
  Reply,
  Search,
  Send,
  SquarePen,
  Star,
  Tag as TagIcon,
  Tags,
  Trash2,
  X,
} from '@lucide/vue'
import {
  Avatar,
  Badge,
  Button,
  Dropdown,
  DropdownItem,
  DropdownLabel,
  EmptyState,
  Field,
  Grid,
  GridItem,
  Heading,
  List,
  ListItem,
  Modal,
  Panel,
  StringInput,
  Tag,
  TextInput,
  ToggleInput,
  Toolbar,
  Tooltip,
  useConfirm,
  useToast,
} from '@odium-ui/vue'
import {
  attachmentIcons,
  labels,
  listTime,
  longTime,
  mailboxes,
  mails as initial,
  me,
  plural,
  preview,
  type FolderId,
  type LabelId,
  type Mail,
  type MailboxId,
  type Person,
} from './mail'

const route = useRoute()
const router = useRouter()
const toast = useToast()
const confirm = useConfirm()

const mails = ref<Mail[]>(initial.map((mail) => ({ ...mail, labels: [...mail.labels] })))

// The mailbox or label shown, and the selected message, follow the URL: the
// rows are links.
type View = { kind: 'mailbox'; id: MailboxId } | { kind: 'label'; id: LabelId }
const view = computed<View>(() => {
  const label = labels.find((l) => l.id === route.query.label)
  if (label) return { kind: 'label', id: label.id }
  return { kind: 'mailbox', id: mailboxes.find((m) => m.id === route.query.folder)?.id ?? 'inbox' }
})
const viewQuery = computed<LocationQueryRaw>(() =>
  view.value.kind === 'label' ? { label: view.value.id } : { folder: view.value.id },
)
const viewName = computed(() =>
  view.value.kind === 'label'
    ? (labels.find((l) => l.id === view.value.id)?.name ?? '')
    : (mailboxes.find((m) => m.id === view.value.id)?.name ?? ''),
)

// Spam and trash stay out of Starred and of the labels.
const hidden = (mail: Mail) => mail.folder === 'spam' || mail.folder === 'trash'
const inMailbox = (mail: Mail, id: MailboxId) => (id === 'starred' ? mail.starred && !hidden(mail) : mail.folder === id)
const inView = (mail: Mail, v: View = view.value) =>
  v.kind === 'label' ? mail.labels.includes(v.id) && !hidden(mail) : inMailbox(mail, v.id)

// Unread counts for the inbox and spam, the number of drafts.
function count(id: MailboxId): string | undefined {
  const inside = mails.value.filter((mail) => inMailbox(mail, id))
  const n = id === 'drafts' ? inside.length : id === 'inbox' || id === 'spam' ? inside.filter((m) => !m.read).length : 0
  return n ? String(n) : undefined
}
function labelCount(id: LabelId): string | undefined {
  const n = mails.value.filter((mail) => inView(mail, { kind: 'label', id }) && !mail.read).length
  return n ? String(n) : undefined
}

// Search and filter, within the view.
const search = ref('')
const filter = ref('all')
const inViewMails = computed(() =>
  mails.value.filter((mail) => inView(mail)).sort((a, b) => b.date.localeCompare(a.date)),
)
const visible = computed(() => {
  const q = search.value.trim().toLowerCase()
  return inViewMails.value.filter(
    (mail) =>
      (filter.value !== 'unread' || !mail.read) &&
      (filter.value !== 'starred' || mail.starred) &&
      (!q ||
        [mail.from.name, mail.from.email, ...mail.to.map((p) => p.name), mail.subject, ...mail.body]
          .join(' ')
          .toLowerCase()
          .includes(q)),
  )
})
const summary = computed(() => {
  const unread = inViewMails.value.filter((mail) => !mail.read).length
  const total = plural(inViewMails.value.length, 'message')
  return unread ? `${total}, ${unread} unread` : total
})
function clearFilters() {
  search.value = ''
  filter.value = 'all'
}

// What a view says when it's empty.
const empties: Record<MailboxId, { title: string; description: string }> = {
  inbox: { title: 'You’re all caught up', description: 'New messages land here.' },
  starred: { title: 'No starred message', description: 'Star the messages you want to find again.' },
  sent: { title: 'Nothing sent yet', description: 'The messages you send are kept here.' },
  drafts: { title: 'No draft', description: 'Messages you close before sending are saved here.' },
  archive: { title: 'Nothing archived', description: 'Archive a message to keep it out of the inbox.' },
  spam: { title: 'No spam', description: 'Suspicious messages are moved here.' },
  trash: { title: 'The trash is empty', description: 'Deleted messages stay here until you delete them forever.' },
}
const empty = computed(() =>
  view.value.kind === 'label'
    ? { title: `No message labelled ${viewName.value}`, description: 'Add the label from a message’s Labels menu.' }
    : empties[view.value.id],
)

// The other party: the sender, or the recipients of what I sent.
const outgoing = (mail: Mail) => mail.folder === 'sent' || mail.folder === 'drafts'
const correspondent = (mail: Mail): Person => (outgoing(mail) ? (mail.to[0] ?? me) : mail.from)
const names = (people: Person[]) => people.map((p) => (p.email === me.email ? 'me' : p.name)).join(', ')
const rowTitle = (mail: Mail) => (outgoing(mail) ? `To: ${names(mail.to) || 'nobody yet'}` : mail.from.name)
const labelOf = (id: LabelId) => labels.find((l) => l.id === id) ?? labels[0]
const folderName = (folder: FolderId) => mailboxes.find((m) => m.id === folder)?.name ?? ''

// The selected message: opening it marks it read.
const reply = ref('')
const selected = computed(() => mails.value.find((mail) => mail.id === Number(route.query.mail)))
watch(
  () => selected.value?.id,
  () => {
    if (selected.value) selected.value.read = true
    reply.value = ''
  },
)
// The hash brings the pane into view on phones, where the panes stack.
const mailLink = (mail: Mail) => ({ query: { ...viewQuery.value, mail: mail.id }, hash: '#message' })
const deselect = () => router.replace({ query: viewQuery.value })

// Actions
function toggleStar(mail: Mail) {
  mail.starred = !mail.starred
}

function markUnread(mail: Mail) {
  mail.read = false
  toast('Marked as unread.')
}

function move(mail: Mail, folder: FolderId, message: string) {
  const from = mail.folder
  mail.folder = folder
  if (selected.value?.id === mail.id && !inView(mail)) deselect()
  toast({ message, action: { label: 'Undo', onClick: () => (mail.folder = from) } })
}

async function remove(mail: Mail) {
  if (mail.folder !== 'trash') return move(mail, 'trash', 'Moved to the trash.')
  const ok = await confirm({
    title: 'Delete this message forever?',
    message: `“${mail.subject}” will be gone for good. This cannot be undone.`,
    confirmLabel: 'Delete forever',
    danger: true,
  })
  if (!ok) return
  if (selected.value?.id === mail.id) deselect()
  mails.value = mails.value.filter((m) => m.id !== mail.id)
  toast.success('Message deleted forever.')
}

function toggleLabel(mail: Mail, id: LabelId) {
  const has = mail.labels.includes(id)
  mail.labels = has ? mail.labels.filter((l) => l !== id) : [...mail.labels, id]
  toast(`${has ? 'Removed the label' : 'Labelled'} ${labelOf(id).name}.`)
}

const download = (name: string) => toast.success({ title: 'Download started', message: name })

// Reply, at the bottom of the message.
const replyId = 'mail-reply'
const replyTo = computed(() => (selected.value ? correspondent(selected.value) : me))
const paragraphs = (text: string) => text.split(/\n{2,}/).filter((p) => p.trim())
const nextId = () => Math.max(0, ...mails.value.map((mail) => mail.id)) + 1
const re = (subject: string) => (/^re:/i.test(subject) ? subject : `Re: ${subject}`)

function focusReply() {
  document.getElementById(replyId)?.focus()
}

function sendReply() {
  if (!selected.value) return
  mails.value.push({
    id: nextId(),
    folder: 'sent',
    from: me,
    to: [replyTo.value],
    subject: re(selected.value.subject),
    body: paragraphs(reply.value),
    date: new Date().toISOString(),
    read: true,
    starred: false,
    labels: [],
    attachments: [],
  })
  reply.value = ''
  toast.success({ title: 'Reply sent', message: `To ${replyTo.value.name}.` })
}

// Compose: a new message, a forward, or a draft to finish.
const composing = ref(false)
const draft = reactive({ id: 0, to: '', subject: '', body: '' })
const people = computed(() => {
  const all = new Map<string, Person>()
  for (const mail of mails.value) for (const p of [mail.from, ...mail.to]) all.set(p.email, p)
  return all
})
// One address or several, separated by commas.
const recipients = z
  .string()
  .refine(
    (to) => to.split(',').every((email) => z.email().safeParse(email.trim()).success),
    'Enter valid email addresses',
  )
const toPeople = (to: string): Person[] =>
  to
    .split(',')
    .map((email) => email.trim())
    .filter(Boolean)
    .map((email) => people.value.get(email) ?? { name: email, email })

function compose(fields: Partial<typeof draft> = {}) {
  Object.assign(draft, { id: 0, to: '', subject: '', body: '' }, fields)
  composing.value = true
}

function forward(mail: Mail) {
  compose({
    subject: /^fwd:/i.test(mail.subject) ? mail.subject : `Fwd: ${mail.subject}`,
    body: [
      '',
      '---------- Forwarded message ----------',
      `From: ${mail.from.name} <${mail.from.email}>`,
      `Date: ${longTime(mail.date)}`,
      `Subject: ${mail.subject}`,
      '',
      mail.body.join('\n\n'),
    ].join('\n'),
  })
}

function editDraft(mail: Mail) {
  compose({
    id: mail.id,
    to: mail.to.map((p) => p.email).join(', '),
    subject: mail.subject,
    body: mail.body.join('\n\n'),
  })
}

// Closed without sending: kept as a draft, unless it's empty.
function saveDraft() {
  composing.value = false
  if (!draft.to.trim() && !draft.subject.trim() && !draft.body.trim()) return
  const fields = {
    to: toPeople(draft.to),
    subject: draft.subject.trim() || '(no subject)',
    body: paragraphs(draft.body),
    date: new Date().toISOString(),
  }
  const existing = mails.value.find((mail) => mail.id === draft.id)
  if (existing) Object.assign(existing, fields)
  else
    mails.value.push({
      id: nextId(),
      folder: 'drafts',
      from: me,
      read: true,
      starred: false,
      labels: [],
      attachments: [],
      ...fields,
    })
  toast('Draft saved.')
}

function discard() {
  composing.value = false
  if (!draft.id) return
  if (selected.value?.id === draft.id) deselect()
  mails.value = mails.value.filter((mail) => mail.id !== draft.id)
  toast('Draft discarded.')
}

function send() {
  composing.value = false
  const to = toPeople(draft.to)
  const sent: Mail = {
    id: nextId(),
    folder: 'sent',
    from: me,
    to,
    subject: draft.subject.trim() || '(no subject)',
    body: paragraphs(draft.body),
    date: new Date().toISOString(),
    read: true,
    starred: false,
    labels: [],
    attachments: [],
  }
  if (draft.id && selected.value?.id === draft.id) deselect()
  mails.value = [...mails.value.filter((mail) => mail.id !== draft.id), sent]
  toast.success({
    title: 'Message sent',
    message: `To ${names(to)}.`,
    action: { label: 'View', onClick: () => router.push({ query: { folder: 'sent', mail: sent.id } }) },
  })
}
</script>

<template>
  <!-- A screen page: three panes, each scrolling on its own. -->
  <Grid :cols="12" fill>
    <!-- Mailboxes and labels -->
    <GridItem :span-cols="selected ? 0 : 4" :span-cols-large="2">
      <Panel title="Mail" scroll>
        <div class="stack">
          <Button main plain :icon-left="SquarePen" @click="compose()">Compose</Button>
          <nav aria-label="Mailboxes">
            <List compact>
              <ListItem
                v-for="mailbox in mailboxes"
                :key="mailbox.id"
                :title="mailbox.name"
                :icon="mailbox.icon"
                :meta="count(mailbox.id)"
                :selected="view.kind === 'mailbox' && view.id === mailbox.id"
                :to="{ query: { folder: mailbox.id }, hash: '#messages' }"
              />
            </List>
          </nav>
          <nav aria-labelledby="mail-labels" class="stack small">
            <Heading :level="4" title="Labels" title-id="mail-labels" />
            <List compact>
              <ListItem
                v-for="label in labels"
                :key="label.id"
                :title="label.name"
                :icon="TagIcon"
                :meta="labelCount(label.id)"
                :selected="view.kind === 'label' && view.id === label.id"
                :to="{ query: { label: label.id }, hash: '#messages' }"
              />
            </List>
          </nav>
        </div>
      </Panel>
    </GridItem>

    <!-- The messages of the view -->
    <GridItem :span-cols="selected ? 5 : 8" :span-cols-large="5">
      <Panel id="messages" :title="viewName" :subtitle="summary" fit scroll>
        <template #header>
          <Toolbar label="Search and filter" small>
            <StringInput v-model="search" type="search" :icon="Search" placeholder="Search" aria-label="Search mail" />
            <ToggleInput
              v-model="filter"
              aria-label="Show"
              :options="[
                { label: 'All', value: 'all' },
                { label: 'Unread', value: 'unread' },
                { label: 'Starred', value: 'starred' },
              ]"
            />
          </Toolbar>
        </template>

        <List v-if="visible.length" divided>
          <ListItem
            v-for="mail in visible"
            :key="mail.id"
            :title="rowTitle(mail)"
            :meta="listTime(mail.date)"
            :selected="mail.id === selected?.id"
            :to="mailLink(mail)"
          >
            <template #leading><Avatar :name="correspondent(mail).name" decorative /></template>
            <span class="text small truncate" :class="{ strong: !mail.read }">{{ mail.subject }}</span>
            <span class="text small muted truncate">{{ preview(mail) }}</span>
            <span v-if="!mail.read || mail.labels.length || mail.attachments.length" class="stack row small">
              <Badge v-if="!mail.read" main dot label="Unread" />
              <Tag v-for="id in mail.labels" :key="id" small soft v-bind="{ [labelOf(id).tone]: true }">
                {{ labelOf(id).name }}
              </Tag>
              <Tag v-if="mail.attachments.length" small soft :icon="Paperclip">
                {{ plural(mail.attachments.length, 'file') }}
              </Tag>
            </span>
            <template #actions>
              <Button
                small
                soft
                :warn="mail.starred"
                :icon-left="Star"
                :aria-label="`Star “${mail.subject}”`"
                :aria-pressed="mail.starred"
                @click="toggleStar(mail)"
              />
            </template>
          </ListItem>
        </List>

        <EmptyState
          v-else-if="inViewMails.length"
          small
          :icon="Search"
          title="No message found"
          :description="search.trim() ? `Nothing here matches “${search.trim()}”.` : `No ${filter} message here.`"
        >
          <template #actions>
            <Button small soft @click="clearFilters">Clear the filters</Button>
          </template>
        </EmptyState>
        <EmptyState v-else small :icon="Inbox" :title="empty.title" :description="empty.description" />
      </Panel>
    </GridItem>

    <!-- The selected message -->
    <GridItem :span-cols="selected ? 7 : 0" :span-cols-large="5">
      <Panel
        v-if="selected"
        id="message"
        :key="`mail-${selected.id}`"
        :title="selected.subject"
        :subtitle="folderName(selected.folder)"
        scroll
      >
        <template #header>
          <template v-if="selected.folder === 'drafts'">
            <Button small main soft :icon-left="Pencil" @click="editDraft(selected)">Edit draft</Button>
          </template>
          <template v-else>
            <Tooltip text="Reply">
              <Button small soft aria-label="Reply" :icon-left="Reply" @click="focusReply" />
            </Tooltip>
            <Tooltip text="Forward">
              <Button small soft aria-label="Forward" :icon-left="Forward" @click="forward(selected)" />
            </Tooltip>
            <Tooltip v-if="selected.folder === 'inbox'" text="Archive">
              <Button
                small
                soft
                aria-label="Archive"
                :icon-left="Archive"
                @click="move(selected, 'archive', 'Conversation archived.')"
              />
            </Tooltip>
            <Tooltip
              v-else-if="selected.folder !== 'sent'"
              :text="selected.folder === 'spam' ? 'Not spam' : 'Move to the inbox'"
            >
              <Button
                small
                soft
                :aria-label="selected.folder === 'spam' ? 'Not spam' : 'Move to the inbox'"
                :icon-left="ArchiveRestore"
                @click="move(selected, 'inbox', 'Moved to the inbox.')"
              />
            </Tooltip>
            <Tooltip text="Mark as unread">
              <Button small soft aria-label="Mark as unread" :icon-left="MailOpen" @click="markUnread(selected)" />
            </Tooltip>
            <Tooltip :text="selected.starred ? 'Starred' : 'Star'">
              <Button
                small
                soft
                :warn="selected.starred"
                aria-label="Star"
                :aria-pressed="selected.starred"
                :icon-left="Star"
                @click="toggleStar(selected)"
              />
            </Tooltip>
            <Dropdown align="end" menu-label="Labels">
              <template #trigger="{ props }">
                <Button v-bind="props" small soft aria-label="Labels" :icon-left="Tags" />
              </template>
              <DropdownLabel>Labels</DropdownLabel>
              <DropdownItem
                v-for="label in labels"
                :key="label.id"
                type="checkbox"
                :checked="selected.labels.includes(label.id)"
                @select="toggleLabel(selected, label.id)"
              >
                {{ label.name }}
              </DropdownItem>
            </Dropdown>
          </template>
          <Tooltip :text="selected.folder === 'trash' ? 'Delete forever' : 'Delete'">
            <Button
              small
              soft
              :danger="selected.folder === 'trash'"
              :aria-label="selected.folder === 'trash' ? 'Delete forever' : 'Delete'"
              :icon-left="Trash2"
              @click="remove(selected)"
            />
          </Tooltip>
          <!-- Closing the message brings back the folders on narrower screens. -->
          <Tooltip text="Close">
            <Button small soft aria-label="Close the message" :icon-left="X" @click="deselect" />
          </Tooltip>
        </template>

        <div class="stack large">
          <div class="stack small">
            <Heading :level="4" :title="selected.from.name" :subtitle="selected.from.email">
              <template #left><Avatar :name="selected.from.name" size="large" decorative /></template>
            </Heading>
            <p class="text muted small">
              To {{ names(selected.to) }} ·
              <time :datetime="selected.date">{{ longTime(selected.date) }}</time>
            </p>
          </div>

          <div v-if="selected.labels.length" class="stack row small">
            <Tag
              v-for="id in selected.labels"
              :key="id"
              soft
              removable
              v-bind="{ [labelOf(id).tone]: true }"
              :label="labelOf(id).name"
              remove-label="Remove the label"
              @remove="toggleLabel(selected, id)"
            />
          </div>

          <div class="stack">
            <p v-for="(paragraph, index) in selected.body" :key="index" class="text">
              <template v-for="(line, n) in paragraph.split('\n')" :key="n"><br v-if="n" />{{ line }}</template>
            </p>
          </div>

          <section v-if="selected.attachments.length" aria-labelledby="mail-attachments" class="stack small">
            <Heading
              :level="4"
              :title="plural(selected.attachments.length, 'attachment')"
              title-id="mail-attachments"
            />
            <List divided compact>
              <ListItem
                v-for="file in selected.attachments"
                :key="file.name"
                :title="file.name"
                :subtitle="file.size"
                :icon="attachmentIcons[file.kind]"
              >
                <template #actions>
                  <Button
                    small
                    soft
                    :aria-label="`Download ${file.name}`"
                    :icon-left="Download"
                    @click="download(file.name)"
                  />
                </template>
              </ListItem>
            </List>
          </section>

          <template v-if="selected.folder !== 'drafts'">
            <hr class="divider" />
            <form class="form" @submit.prevent="sendReply">
              <Field :id="replyId" :label="`Reply to ${replyTo.name}`">
                <TextInput
                  v-model="reply"
                  name="reply"
                  :rows="3"
                  :max-rows="12"
                  placeholder="Write your reply…"
                  required
                />
              </Field>
              <div class="stack row end">
                <Button soft small :icon-left="Forward" @click="forward(selected)">Forward</Button>
                <Button main plain small type="submit" :icon-left="Send">Send</Button>
              </div>
            </form>
          </template>
        </div>
      </Panel>

      <Panel v-else id="message" key="none" fill>
        <EmptyState
          :icon="MailIcon"
          title="No message selected"
          description="Choose a message in the list to read it."
        />
      </Panel>
    </GridItem>
  </Grid>

  <Modal :open="composing" :title="draft.id ? 'Edit draft' : 'New message'" @update:open="saveDraft">
    <form id="compose" class="form" @submit.prevent="send">
      <Field id="compose-to" label="To" hint="Separate addresses with commas">
        <StringInput
          v-model="draft.to"
          name="to"
          required
          autocomplete="email"
          :schema="recipients"
          :data-autofocus="!draft.to || undefined"
        />
      </Field>
      <Field label="Subject">
        <StringInput v-model="draft.subject" name="subject" />
      </Field>
      <Field id="compose-body" label="Message">
        <TextInput
          v-model="draft.body"
          name="body"
          :rows="8"
          :max-rows="16"
          :data-autofocus="Boolean(draft.to) || undefined"
        />
      </Field>
    </form>
    <template #footer>
      <Button soft small :icon-left="Trash2" @click="discard">Discard</Button>
      <Button main plain small type="submit" form="compose" :icon-left="Send">Send</Button>
    </template>
  </Modal>
</template>
