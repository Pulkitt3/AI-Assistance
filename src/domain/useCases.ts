/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Message, Role, Conversation } from '../types';
import { ChatRepository } from '../services/chatService';
import { AIService } from '../services/aiService';

export const SendMessageUseCase = {
  execute: async (
    content: string, 
    conversation: Conversation,
    onProgress: (conv: Conversation) => void
  ) => {
    // 1. Create User Message
    const userMessage: Message = {
      id: Date.now().toString(),
      role: Role.USER,
      content,
      timestamp: Date.now(),
    };

    // 2. Update Local State
    const updatedMessages = [...conversation.messages, userMessage];
    const updatedConversation = {
      ...conversation,
      messages: updatedMessages,
      updatedAt: Date.now(),
    };

    onProgress(updatedConversation);
    ChatRepository.saveConversation(updatedConversation);

    // 3. Get AI Response
    const aiResponseContent = await AIService.generateResponse(updatedMessages);

    // 4. Create AI Message
    const aiMessage: Message = {
      id: (Date.now() + 1).toString(),
      role: Role.ASSISTANT,
      content: aiResponseContent,
      timestamp: Date.now(),
    };

    const finalMessages = [...updatedMessages, aiMessage];
    const finalConversation = {
      ...updatedConversation,
      messages: finalMessages,
      updatedAt: Date.now(),
    };

    ChatRepository.saveConversation(finalConversation);
    return finalConversation;
  }
};

export const GetConversationsUseCase = {
  execute: () => {
    return ChatRepository.getConversations();
  }
};
