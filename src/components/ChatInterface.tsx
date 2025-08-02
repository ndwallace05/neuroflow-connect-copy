import React, { useState, useRef, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Send, Mic, Camera, FileImage, Bot, User, Sparkles, Heart, Brain } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface Message {
  id: string;
  content: string;
  sender: 'user' | 'assistant';
  timestamp: Date;
  type: 'text' | 'task' | 'cbt' | 'encouragement';
  metadata?: {
    taskId?: string;
    cbtTechnique?: string;
    emotionDetected?: string;
  };
}

interface ChatInterfaceProps {
  onTaskCreated?: (task: any) => void;
  className?: string;
}

const messageTypeColors = {
  text: 'bg-card',
  task: 'bg-gradient-calm',
  cbt: 'bg-gradient-focus',
  encouragement: 'bg-success/10'
};

const messageTypeIcons = {
  text: Bot,
  task: Sparkles,
  cbt: Brain,
  encouragement: Heart
};

// CBT techniques for demonstration
const cbtTechniques = [
  "Let's challenge that thought. What evidence supports it?",
  "How would you advise a friend facing this situation?",
  "What's the worst that could realistically happen?",
  "Can you think of a more balanced perspective?",
  "What are three things you accomplished today?"
];

// Encouraging responses
const encouragements = [
  "You're making great progress! 🌟",
  "Every small step counts. You've got this! 💪",
  "Remember, it's okay to take breaks. You're doing amazing! 🌈",
  "Your efforts matter, even when they feel small. 🌱",
  "Progress isn't always linear, and that's perfectly okay! ✨"
];

export function ChatInterface({ onTaskCreated, className }: ChatInterfaceProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      content: "Hi! I'm your NeuroFlow assistant. I'm here to help you manage tasks, work through challenges, and celebrate your wins. What would you like to focus on today?",
      sender: 'assistant',
      timestamp: new Date(),
      type: 'text'
    }
  ]);
  const [input, setInput] = useState('');
  const [isListening, setIsListening] = useState(false);
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTop = scrollAreaRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSendMessage = () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      content: input,
      sender: 'user',
      timestamp: new Date(),
      type: 'text'
    };

    setMessages(prev => [...prev, userMessage]);
    processUserMessage(input);
    setInput('');
  };

  const processUserMessage = (content: string) => {
    const lowerContent = content.toLowerCase();
    
    // Simulate AI processing delay
    setTimeout(() => {
      let response: Message;

      // Task creation detection
      if (lowerContent.includes('task') || lowerContent.includes('todo') || lowerContent.includes('need to')) {
        response = {
          id: (Date.now() + 1).toString(),
          content: `I can help you break that down into manageable steps! Would you like me to create a task for "${content}"? I can help estimate time, set priority, and add reminders.`,
          sender: 'assistant',
          timestamp: new Date(),
          type: 'task',
          metadata: { taskId: 'suggested-' + Date.now() }
        };
      }
      // CBT trigger words
      else if (lowerContent.includes('anxious') || lowerContent.includes('overwhelmed') || 
               lowerContent.includes('stressed') || lowerContent.includes('worried') ||
               lowerContent.includes('can\'t') || lowerContent.includes('impossible')) {
        const technique = cbtTechniques[Math.floor(Math.random() * cbtTechniques.length)];
        response = {
          id: (Date.now() + 1).toString(),
          content: `I hear that you're feeling challenged. ${technique}`,
          sender: 'assistant',
          timestamp: new Date(),
          type: 'cbt',
          metadata: { 
            cbtTechnique: 'cognitive_restructuring',
            emotionDetected: 'anxiety'
          }
        };
      }
      // Encouragement triggers
      else if (lowerContent.includes('completed') || lowerContent.includes('finished') ||
               lowerContent.includes('done') || lowerContent.includes('achieved')) {
        const encouragement = encouragements[Math.floor(Math.random() * encouragements.length)];
        response = {
          id: (Date.now() + 1).toString(),
          content: `That's wonderful! ${encouragement}`,
          sender: 'assistant',
          timestamp: new Date(),
          type: 'encouragement'
        };
      }
      // Default response
      else {
        response = {
          id: (Date.now() + 1).toString(),
          content: "I understand. Would you like to talk more about this, break it into smaller steps, or explore some coping strategies together?",
          sender: 'assistant',
          timestamp: new Date(),
          type: 'text'
        };
      }

      setMessages(prev => [...prev, response]);
    }, 1000);
  };

  const handleVoiceInput = () => {
    if (!('webkitSpeechRecognition' in window)) {
      toast({
        title: "Voice input not supported",
        description: "Your browser doesn't support voice recognition.",
        variant: "destructive"
      });
      return;
    }

    const recognition = new (window as any).webkitSpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = 'en-US';

    recognition.onstart = () => {
      setIsListening(true);
      toast({
        title: "Listening...",
        description: "Speak now, I'm listening!",
      });
    };

    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      setInput(transcript);
      setIsListening(false);
    };

    recognition.onerror = () => {
      setIsListening(false);
      toast({
        title: "Voice input error",
        description: "Couldn't capture your voice. Please try again.",
        variant: "destructive"
      });
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognition.start();
  };

  const handleImageUpload = () => {
    toast({
      title: "Feature coming soon!",
      description: "OCR image processing will be available soon.",
    });
  };

  const MessageIcon = ({ type }: { type: Message['type'] }) => {
    const Icon = messageTypeIcons[type];
    return <Icon className="h-4 w-4" />;
  };

  return (
    <Card className={`flex flex-col h-full ${className}`}>
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2">
          <Bot className="h-5 w-5 text-primary" />
          NeuroFlow Assistant
          <Badge variant="secondary">AI-Powered</Badge>
        </CardTitle>
      </CardHeader>

      <CardContent className="flex-1 flex flex-col p-0">
        {/* Messages */}
        <ScrollArea ref={scrollAreaRef} className="flex-1 px-4">
          <div className="space-y-4 pb-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex gap-3 ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {message.sender === 'assistant' && (
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                    <MessageIcon type={message.type} />
                  </div>
                )}
                
                <div
                  className={`max-w-[80%] rounded-lg p-3 shadow-soft ${
                    message.sender === 'user'
                      ? 'bg-primary text-primary-foreground'
                      : messageTypeColors[message.type]
                  }`}
                >
                  <p className="text-sm leading-relaxed">{message.content}</p>
                  <div className="flex items-center justify-between mt-2 text-xs opacity-70">
                    <span>{message.timestamp.toLocaleTimeString()}</span>
                    {message.type !== 'text' && (
                      <Badge variant="outline" className="text-xs">
                        {message.type}
                      </Badge>
                    )}
                  </div>
                </div>

                {message.sender === 'user' && (
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-secondary flex items-center justify-center">
                    <User className="h-4 w-4" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </ScrollArea>

        {/* Input Area */}
        <div className="border-t p-4 space-y-3">
          <div className="flex gap-2">
            <Textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type your message, describe a task, or share what's on your mind..."
              className="resize-none min-h-[60px] max-h-[120px]"
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleSendMessage();
                }
              }}
            />
            <div className="flex flex-col gap-2">
              <Button
                onClick={handleSendMessage}
                size="icon"
                disabled={!input.trim()}
                className="shrink-0"
              >
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Additional Input Options */}
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={handleVoiceInput}
              disabled={isListening}
              className="flex-1"
            >
              <Mic className={`h-4 w-4 mr-2 ${isListening ? 'text-destructive animate-pulse' : ''}`} />
              {isListening ? 'Listening...' : 'Voice'}
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={handleImageUpload}
              className="flex-1"
            >
              <Camera className="h-4 w-4 mr-2" />
              Camera
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={handleImageUpload}
              className="flex-1"
            >
              <FileImage className="h-4 w-4 mr-2" />
              Image
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}