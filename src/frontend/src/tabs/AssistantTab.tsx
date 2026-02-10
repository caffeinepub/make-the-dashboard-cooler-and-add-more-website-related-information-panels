import { useState, useRef, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Send, Bot, User } from 'lucide-react';
import { getAssistantResponse } from '../lib/assistant/assistantRules';
import ChatMessageList from '../components/ChatMessageList';

export type Message = {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
};

export default function AssistantTab() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: "Hello! I'm your productivity assistant. I can help you with:\n\n• Understanding what each tab does\n• Creating and managing notes\n• Using the tracker feature\n• Playing games\n• General navigation\n\nWhat would you like to know?",
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  const handleSend = async () => {
    if (!input.trim() || isProcessing) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input.trim(),
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsProcessing(true);

    // Simulate a brief delay for more natural feel
    setTimeout(() => {
      const response = getAssistantResponse(input.trim());
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: response,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, assistantMessage]);
      setIsProcessing(false);
    }, 300);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
          AI Assistant
        </h2>
        <p className="text-muted-foreground mt-1">Ask me anything about using this app</p>
      </div>

      <Card className="h-[600px] flex flex-col transition-all duration-300 hover:shadow-lg border-accent/20">
        <CardHeader className="border-b bg-gradient-to-r from-card to-accent/5">
          <CardTitle className="flex items-center gap-2">
            <Bot className="h-5 w-5 text-primary transition-transform duration-300 hover:scale-110" />
            Chat Assistant
          </CardTitle>
        </CardHeader>
        <CardContent className="flex-1 flex flex-col p-0">
          <ChatMessageList messages={messages} />
          
          <div className="p-4 border-t bg-gradient-to-r from-muted/30 to-primary/5">
            <div className="flex gap-2">
              <Textarea
                placeholder="Ask me anything about the app..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                rows={2}
                className="resize-none transition-all duration-200 focus:shadow-md"
                disabled={isProcessing}
              />
              <Button 
                onClick={handleSend} 
                disabled={!input.trim() || isProcessing} 
                size="icon" 
                className="h-auto transition-all duration-200 hover:scale-110 hover:shadow-glow"
              >
                <Send className="h-4 w-4" />
              </Button>
            </div>
            <p className="text-xs text-muted-foreground mt-2">
              Press Enter to send, Shift+Enter for new line
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
