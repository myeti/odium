<script setup lang="ts">
// A team chat, as in Slack or Teams: channels and direct messages on the
// side, the conversation as a feed. In the Assistant's direct messages, a bot
// answers from the dashboard's data, its answers streaming in word by word.
// The conversation pops out into its own window (pip) and back.
import { computed, onUnmounted, reactive, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { Hash, Maximize2, PictureInPicture2, Users } from '@lucide/vue'
import {
  Avatar,
  Badge,
  Button,
  Chat,
  ChatComposer,
  ChatMessage,
  EmptyState,
  Grid,
  GridItem,
  List,
  ListItem,
  Panel,
} from '@odium-ui/vue'
import { answer, suggestions, type Reply } from './assistant'
import { conversations as initial, continues, me, type Post } from './team'

type Message = Post & { reply?: Reply; streaming?: boolean }

const route = useRoute()
const conversations = reactive(initial.map((c) => ({ ...c, posts: c.posts as Message[] })))
const channels = computed(() => conversations.filter((c) => c.kind === 'channel'))
const directs = computed(() => conversations.filter((c) => c.kind === 'direct'))
const current = computed(() => conversations.find((c) => c.id === route.query.c) ?? conversations[0])
const thinking = ref(false)
const popped = ref(false)

// Opening a conversation reads it.
watch(current, (conversation) => (conversation.unread = 0), { immediate: true })

const now = () => new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
let nextId = 1000

// The Assistant's answer streams in, word by word.
let timer: ReturnType<typeof setTimeout> | undefined
onUnmounted(() => clearTimeout(timer))

function reply(question: string) {
  const conversation = current.value
  const full = answer(question)
  const words = full.text.split(' ')
  thinking.value = true
  timer = setTimeout(() => {
    thinking.value = false
    const message = reactive<Message>({
      id: nextId++,
      author: 'Assistant',
      time: now(),
      text: '',
      reply: { ...full, text: '' },
      streaming: true,
    })
    conversation.posts.push(message)
    let i = 0
    const step = () => {
      message.reply!.text = words.slice(0, ++i).join(' ')
      if (i < words.length) timer = setTimeout(step, 35)
      else message.streaming = false
    }
    step()
  }, 700)
}

function send(text: string) {
  current.value.posts.push({ id: nextId++, author: me, time: now(), text })
  if (current.value.bot) reply(text)
}
</script>

<template>
  <Grid :cols="12" fill>
    <GridItem :span-cols="4" :span-cols-large="3">
      <!-- The workspace: channels, then direct messages, rows from edge to edge. -->
      <Panel title="Acme" subtitle="8 members" fit scroll fill>
        <p class="divider">Channels</p>
        <List interactive compact>
          <ListItem
            v-for="channel in channels"
            :key="channel.id"
            :icon="Hash"
            :title="channel.name"
            :selected="channel.id === current.id"
            :to="{ query: { c: channel.id } }"
          >
            <template v-if="channel.unread" #actions>
              <Badge main :count="channel.unread" hidden-text="unread" />
            </template>
          </ListItem>
        </List>
        <p class="divider">Direct messages</p>
        <List interactive compact>
          <ListItem
            v-for="direct in directs"
            :key="direct.id"
            avatar
            :title="direct.name"
            :subtitle="direct.topic"
            :selected="direct.id === current.id"
            :to="{ query: { c: direct.id } }"
          >
            <template v-if="direct.unread" #actions>
              <Badge main :count="direct.unread" hidden-text="unread" />
            </template>
          </ListItem>
        </List>
      </Panel>
    </GridItem>

    <GridItem :span-cols="8" :span-cols-large="9">
      <!-- Popped out: the page keeps a way back. -->
      <Panel v-if="popped" fill>
        <EmptyState
          :icon="PictureInPicture2"
          title="The conversation is in its own window"
          description="It stays at the corner of the screen while you browse the dashboard."
        >
          <template #actions>
            <Button soft :icon-left="Maximize2" @click="popped = false">Bring it back</Button>
          </template>
        </EmptyState>
      </Panel>

      <Chat
        feed
        :pip="popped"
        :fill="!popped"
        :title="current.kind === 'channel' ? `#${current.name}` : current.name"
        :subtitle="current.topic"
      >
        <template #left>
          <Avatar v-if="current.member" :name="current.member.name" :status="current.member.status" />
          <Avatar v-else :name="current.name" square />
        </template>
        <template #actions>
          <Button v-if="current.kind === 'channel'" small soft :icon-left="Users" aria-label="8 members">8</Button>
          <Button
            small
            soft
            :aria-label="popped ? 'Bring back into the page' : 'Pop out into a window'"
            :icon-left="popped ? Maximize2 : PictureInPicture2"
            @click="popped = !popped"
          />
        </template>

        <EmptyState
          v-if="!current.posts.length"
          small
          :title="`This is the start of your conversation with ${current.name}`"
          description="Say hello!"
        />

        <template v-for="(post, index) in current.posts" :key="post.id">
          <p v-if="post.day" class="divider">{{ post.day }}</p>
          <ChatMessage
            :author="post.author"
            :time="post.time"
            :own="post.author === me"
            :continued="continues(current.posts, index)"
          >
            <template v-if="post.reply">
              <p>{{ post.reply.text }}</p>
              <ul v-if="post.reply.points && !post.streaming">
                <li v-for="point in post.reply.points" :key="point">{{ point }}</li>
              </ul>
              <div v-if="post.reply.follow && !post.streaming" class="stack row small">
                <Button v-for="question in post.reply.follow" :key="question" small soft main @click="send(question)">
                  {{ question }}
                </Button>
              </div>
            </template>
            <template v-else>{{ post.text }}</template>
          </ChatMessage>
        </template>
        <ChatMessage v-if="thinking" author="Assistant" typing />

        <template #composer>
          <div class="stack small">
            <!-- The Assistant suggests questions until it's asked one. -->
            <div v-if="current.bot && current.posts.length === 1" class="stack row small">
              <Button v-for="question in suggestions" :key="question" small soft @click="send(question)">
                {{ question }}
              </Button>
            </div>
            <ChatComposer
              :placeholder="current.kind === 'channel' ? `Message #${current.name}` : `Message ${current.name}`"
              @send="send"
            />
          </div>
        </template>
      </Chat>
    </GridItem>
  </Grid>
</template>
