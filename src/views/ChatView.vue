<script setup lang="ts">
import { storeToRefs } from 'pinia'
import { useConversationStore } from '../stores/conversation'

const store = useConversationStore()
const { conversations, activeId, activeConversation, activeMessages } = storeToRefs(store)
</script>

<template>
  <el-container class="chat">
    <el-aside width="260px" class="chat__aside">
      <div class="chat__aside-header">
        <el-button type="primary" @click="store.createConversation()">新建对话</el-button>
      </div>
      <el-menu :default-active="activeId" @select="store.selectConversation">
        <el-menu-item v-for="item in conversations" :key="item.id" :index="item.id">
          <span>{{ item.title }}</span>
        </el-menu-item>
      </el-menu>
    </el-aside>

    <el-main class="chat__main">
      <template v-if="activeConversation">
        <h2 class="chat__title">{{ activeConversation.title }}</h2>
        <div class="chat__messages">
          <div
            v-for="message in activeMessages"
            :key="message.id"
            class="chat__message"
            :class="`is-${message.role}`"
          >
            {{ message.content }}
          </div>
          <el-empty v-if="activeMessages.length === 0" description="还没有消息" />
        </div>
      </template>
      <el-empty v-else description="选择或新建一个对话" />
    </el-main>
  </el-container>
</template>

<style scoped>
.chat {
  height: 100%;
}

.chat__aside {
  display: flex;
  flex-direction: column;
  background: #fff;
  border-right: 1px solid #e5e7eb;
}

.chat__aside-header {
  padding: 12px;
  border-bottom: 1px solid #e5e7eb;
}

.chat__aside-header .el-button {
  width: 100%;
}

.chat__main {
  display: flex;
  flex-direction: column;
  padding: 0;
}

.chat__title {
  margin: 0;
  padding: 14px 20px;
  font-size: 16px;
  border-bottom: 1px solid #e5e7eb;
  background: #fff;
}

.chat__messages {
  flex: 1;
  overflow-y: auto;
  padding: 20px;
}

.chat__message {
  max-width: 70%;
  margin-bottom: 12px;
  padding: 10px 14px;
  border-radius: 10px;
  background: #fff;
  white-space: pre-wrap;
  word-break: break-word;
}

.chat__message.is-user {
  margin-left: auto;
  background: #dbeafe;
}

.chat__message.is-assistant {
  margin-right: auto;
}
</style>
