import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import type { Conversation, Message } from '../types/chat'

export const useConversationStore = defineStore('conversation', () => {
  const conversations = ref<Conversation[]>([])
  /** 按会话 id 存消息，key 为 conversationId */
  const messages = ref<Record<string, Message[]>>({})
  const activeId = ref('')

  const activeConversation = computed(() =>
    conversations.value.find((item) => item.id === activeId.value),
  )
  const activeMessages = computed(() => messages.value[activeId.value] ?? [])

  function createConversation(title = '新对话') {
    const now = Date.now()
    const conversation: Conversation = {
      id: crypto.randomUUID(),
      title,
      createdAt: now,
      updatedAt: now,
    }
    conversations.value.unshift(conversation)
    messages.value[conversation.id] = []
    activeId.value = conversation.id
    return conversation
  }

  function selectConversation(id: string) {
    if (conversations.value.some((item) => item.id === id)) {
      activeId.value = id
    }
  }

  function removeConversation(id: string) {
    conversations.value = conversations.value.filter((item) => item.id !== id)
    delete messages.value[id]
    if (activeId.value === id) {
      activeId.value = conversations.value[0]?.id ?? ''
    }
  }

  return {
    conversations,
    messages,
    activeId,
    activeConversation,
    activeMessages,
    createConversation,
    selectConversation,
    removeConversation,
  }
})
