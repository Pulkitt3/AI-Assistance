/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Menu, 
  Settings, 
  Bolt, 
  Paperclip, 
  Image as ImageIcon, 
  History, 
  MessageSquare, 
  Compass, 
  User,
  Bot,
  Send
} from 'lucide-react';
import { useChatViewModel } from './hooks/useChatViewModel';
import { Role } from './types';

// --- Sub-Components ---

const TopAppBar = () => (
  <header className="fixed top-0 left-0 w-full z-50 flex items-center justify-between px-4 h-16 bg-surface/80 backdrop-blur-xl border-b border-border-subtle">
    <div className="flex items-center gap-4">
      <button className="p-2 rounded-full hover:bg-surface-container-high transition-colors active:scale-95">
        <Menu className="w-6 h-6 text-primary" />
      </button>
      <h1 className="text-xl font-bold text-on-surface">AI Assistant</h1>
    </div>
    <div className="flex items-center">
      <button className="p-2 rounded-full hover:bg-surface-container-high transition-colors active:scale-95">
        <Settings className="w-6 h-6 text-on-surface-variant" />
      </button>
    </div>
  </header>
);

const BottomNavBar = ({ activeTab }: { activeTab: string }) => (
  <nav className="fixed bottom-0 left-0 w-full bg-surface/80 backdrop-blur-xl border-t border-border-subtle z-50">
    <div className="flex justify-around items-center h-16 px-4">
      <button className={`flex flex-col items-center justify-center gap-1 px-6 py-2 rounded-xl transition-all ${activeTab === 'chat' ? 'bg-primary-container text-on-primary-container' : 'text-on-surface-variant hover:bg-surface-container-high'}`}>
        <MessageSquare className="w-5 h-5" />
        <span className="text-xs font-medium">Chat</span>
      </button>
      <button className="flex flex-col items-center justify-center gap-1 px-6 py-2 rounded-xl text-on-surface-variant hover:bg-surface-container-high transition-all">
        <History className="w-5 h-5" />
        <span className="text-xs font-medium">History</span>
      </button>
      <button className="flex flex-col items-center justify-center gap-1 px-6 py-2 rounded-xl text-on-surface-variant hover:bg-surface-container-high transition-all">
        <Compass className="w-5 h-5" />
        <span className="text-xs font-medium">Explore</span>
      </button>
    </div>
  </nav>
);

// --- Main App ---

export default function App() {
  const { conversation, isLoading, sendMessage } = useChatViewModel();
  const [inputValue, setInputValue] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [conversation?.messages, isLoading]);

  const handleSend = () => {
    if (inputValue.trim()) {
      sendMessage(inputValue);
      setInputValue('');
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-surface selection:bg-primary-container selection:text-on-primary-container">
      <TopAppBar />

      <main 
        ref={scrollRef}
        className="flex-grow pt-20 pb-40 px-4 max-w-3xl mx-auto w-full overflow-y-auto scroll-smooth"
      >
        <div className="flex justify-center mb-8">
          <span className="bg-surface-container px-3 py-1 rounded-full text-xs font-medium text-outline">Today</span>
        </div>

        <div className="flex flex-col gap-6">
          <AnimatePresence initial={false}>
            {conversation?.messages.map((msg) => (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className={`flex flex-col ${msg.role === Role.USER ? 'items-end' : 'items-start'} gap-1`}
              >
                {msg.role === Role.ASSISTANT && (
                  <div className="flex items-center gap-2 mb-1">
                    <div className="w-8 h-8 rounded-lg bg-secondary flex items-center justify-center">
                      <Bolt className="w-5 h-5 text-on-secondary fill-current" />
                    </div>
                    <span className="text-sm font-semibold text-on-surface">Assistant</span>
                  </div>
                )}
                
                <div 
                  className={`max-w-[85%] px-4 py-3 rounded-2xl shadow-sm ${
                    msg.role === Role.USER 
                      ? 'bg-primary-container text-on-primary-container rounded-tr-none' 
                      : 'bg-surface-container border border-border-subtle text-on-surface rounded-tl-none'
                  }`}
                >
                  <p className="text-sm leading-relaxed whitespace-pre-wrap">{msg.content}</p>
                </div>
                
                <span className="text-[10px] text-outline px-1">
                  {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
              </motion.div>
            ))}

            {isLoading && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex flex-col items-start gap-1"
              >
                <div className="flex items-center gap-2 mb-1">
                  <div className="w-8 h-8 rounded-lg bg-surface-container-high flex items-center justify-center animate-pulse">
                    <Bot className="w-5 h-5 text-outline" />
                  </div>
                  <span className="text-sm text-outline">Assistant is thinking...</span>
                </div>
                <div className="bg-surface-container-low border border-border-subtle p-3 rounded-xl rounded-tl-none flex gap-1.5">
                  <div className="w-2 h-2 rounded-full bg-outline animate-bounce" style={{ animationDelay: '0ms' }} />
                  <div className="w-2 h-2 rounded-full bg-outline animate-bounce" style={{ animationDelay: '150ms' }} />
                  <div className="w-2 h-2 rounded-full bg-outline animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>

      <div className="fixed bottom-16 left-0 w-full bg-surface/80 backdrop-blur-xl border-t border-border-subtle z-50">
        <div className="max-w-3xl mx-auto px-4 py-4">
          <div className="flex items-end gap-3">
            <div className="flex-grow bg-surface-container border border-border-subtle rounded-2xl p-1 focus-within:ring-2 focus-within:ring-primary/20 focus-within:border-primary transition-all">
              <textarea 
                className="w-full bg-transparent border-none focus:ring-0 text-on-surface text-sm placeholder:text-outline p-3 resize-none max-h-32"
                placeholder="Message AI..."
                rows={1}
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleSend();
                  }
                }}
              />
              <div className="flex justify-between items-center px-3 pb-2">
                <div className="flex gap-2">
                  <button className="p-1.5 rounded-lg hover:bg-surface-container-high transition-colors text-on-surface-variant">
                    <Paperclip className="w-5 h-5" />
                  </button>
                  <button className="p-1.5 rounded-lg hover:bg-surface-container-high transition-colors text-on-surface-variant">
                    <ImageIcon className="w-5 h-5" />
                  </button>
                </div>
                <span className="text-[10px] text-outline">{inputValue.length}/2000</span>
              </div>
            </div>
            <button 
              onClick={handleSend}
              disabled={!inputValue.trim() || isLoading}
              className="w-12 h-12 flex-shrink-0 bg-primary text-on-primary rounded-full shadow-lg hover:bg-primary/90 transition-all active:scale-90 flex items-center justify-center disabled:opacity-50 disabled:scale-100 group"
            >
              <Send className={`w-5 h-5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform ${isLoading ? 'animate-pulse' : ''}`} />
            </button>
          </div>
        </div>
      </div>

      <BottomNavBar activeTab="chat" />
    </div>
  );
}
