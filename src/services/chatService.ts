/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Conversation, Message } from '../types';

const STORAGE_KEY = 'ai_assistant_conversations';

export const ChatRepository = {
  getConversations: (): Conversation[] => {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  },

  saveConversation: (conversation: Conversation) => {
    const conversations = ChatRepository.getConversations();
    const index = conversations.findIndex((c) => c.id === conversation.id);
    if (index >= 0) {
      conversations[index] = conversation;
    } else {
      conversations.push(conversation);
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(conversations));
  },

  deleteConversation: (id: string) => {
    const conversations = ChatRepository.getConversations().filter((c) => c.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(conversations));
  },

  getConversationById: (id: string): Conversation | undefined => {
    return ChatRepository.getConversations().find((c) => c.id === id);
  },
};
