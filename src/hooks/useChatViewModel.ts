/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useCallback } from 'react';
import { Conversation, Message, Role } from '../types';
import { ChatRepository } from '../services/chatService';
import { SendMessageUseCase } from '../domain/useCases';

export function useChatViewModel(conversationId?: string) {
  const [conversation, setConversation] = useState<Conversation | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Load conversation
  useEffect(() => {
    const sessionId = conversationId || 'default-session';
    const existing = ChatRepository.getConversationById(sessionId);
    if (existing) {
      setConversation(existing);
    } else {
      const newConv: Conversation = {
        id: sessionId,
        title: 'New Chat',
        messages: [],
        updatedAt: Date.now(),
      };
      setConversation(newConv);
    }
  }, [conversationId]);

  const sendMessage = useCallback(async (content: string) => {
    if (!conversation || !content.trim()) return;

    setIsLoading(true);
    setError(null);

    try {
      const finalConversation = await SendMessageUseCase.execute(
        content,
        conversation,
        (tempConv) => setConversation(tempConv)
      );
      setConversation(finalConversation);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong');
    } finally {
      setIsLoading(false);
    }
  }, [conversation]);

  return {
    conversation,
    isLoading,
    error,
    sendMessage,
  };
}
