/** 消息角色，与 OpenAI 兼容协议保持一致 */
export type Role = 'system' | 'user' | 'assistant'

export interface Conversation {
  id: string
  title: string
  createdAt: number
  updatedAt: number
}

export interface Message {
  id: string
  conversationId: string
  role: Role
  content: string
  createdAt: number
  /** 流式生成中为 true，结束后置为 false */
  streaming?: boolean
}
