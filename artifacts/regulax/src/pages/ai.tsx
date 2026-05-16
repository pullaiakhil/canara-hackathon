import { AppLayout } from "@/components/layout/AppLayout";
import { useSendAiMessage, useGetAiSuggestions } from "@workspace/api-client-react";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Send, Bot, User, Sparkles, Loader2 } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { AiMessage } from "@workspace/api-client-react/src/generated/api.schemas";

export default function AI() {
  const [messages, setMessages] = useState<AiMessage[]>([
    {
      id: 1,
      role: 'assistant',
      content: "Hello. I am RegulaX AI, your compliance intelligence assistant. I can analyze circulars, check branch risk status, or draft audit responses. How can I assist you today?",
      timestamp: new Date().toISOString()
    }
  ]);
  const [input, setInput] = useState("");
  
  const sendMessageMutation = useSendAiMessage();
  const { data: suggestions } = useGetAiSuggestions();
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!input.trim() || sendMessageMutation.isPending) return;

    const userMessage: AiMessage = {
      id: Date.now(),
      role: 'user',
      content: input,
      timestamp: new Date().toISOString()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput("");

    sendMessageMutation.mutate({ data: { message: input } }, {
      onSuccess: (data) => {
        setMessages(prev => [...prev, data]);
      }
    });
  };

  return (
    <AppLayout>
      <div className="h-[calc(100vh-8rem)] max-w-5xl mx-auto flex flex-col md:flex-row gap-6">
        
        {/* Chat Area */}
        <Card className="flex-1 flex flex-col bg-card/50 backdrop-blur-sm border-white/5 overflow-hidden">
          <CardHeader className="border-b border-white/5 bg-white/5 py-4">
            <CardTitle className="flex items-center gap-2 text-lg">
              <div className="p-2 rounded-lg bg-blue-500/20 text-blue-400">
                <Bot className="h-5 w-5" />
              </div>
              RegulaX Intelligence
            </CardTitle>
          </CardHeader>
          
          <CardContent className="flex-1 p-0 overflow-hidden flex flex-col relative">
            <ScrollArea className="flex-1 p-4" ref={scrollRef}>
              <div className="space-y-6 max-w-3xl mx-auto pb-4">
                <AnimatePresence initial={false}>
                  {messages.map((msg) => (
                    <motion.div
                      key={msg.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={`flex gap-4 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
                    >
                      <Avatar className={`h-8 w-8 shrink-0 ${msg.role === 'assistant' ? 'border border-blue-500/30' : ''}`}>
                        {msg.role === 'assistant' ? (
                          <div className="h-full w-full bg-slate-900 flex items-center justify-center text-blue-400">
                            <Bot className="h-5 w-5" />
                          </div>
                        ) : (
                          <>
                            <AvatarImage src="https://i.pravatar.cc/150?u=ravi" />
                            <AvatarFallback>RS</AvatarFallback>
                          </>
                        )}
                      </Avatar>
                      
                      <div className={`flex flex-col gap-1 max-w-[80%] ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
                        <div className={`px-4 py-3 rounded-2xl text-sm leading-relaxed ${
                          msg.role === 'user' 
                            ? 'bg-blue-600 text-white rounded-tr-sm' 
                            : 'bg-white/5 border border-white/10 text-slate-200 rounded-tl-sm'
                        }`}>
                          {msg.content}
                        </div>
                        <span className="text-[10px] text-slate-500 px-1">
                          {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </span>
                      </div>
                    </motion.div>
                  ))}
                  {sendMessageMutation.isPending && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex gap-4"
                    >
                      <Avatar className="h-8 w-8 shrink-0 border border-blue-500/30">
                        <div className="h-full w-full bg-slate-900 flex items-center justify-center text-blue-400">
                          <Bot className="h-5 w-5" />
                        </div>
                      </Avatar>
                      <div className="px-4 py-4 rounded-2xl rounded-tl-sm bg-white/5 border border-white/10 flex items-center gap-2">
                        <div className="h-1.5 w-1.5 bg-blue-400 rounded-full animate-bounce [animation-delay:-0.3s]" />
                        <div className="h-1.5 w-1.5 bg-blue-400 rounded-full animate-bounce [animation-delay:-0.15s]" />
                        <div className="h-1.5 w-1.5 bg-blue-400 rounded-full animate-bounce" />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </ScrollArea>
          </CardContent>

          <CardFooter className="p-4 border-t border-white/5 bg-black/20">
            <form onSubmit={handleSend} className="flex w-full gap-2">
              <Input 
                value={input}
                onChange={e => setInput(e.target.value)}
                placeholder="Ask about regulations, branch status, or tasks..." 
                className="bg-white/5 border-white/10 focus-visible:ring-blue-500 h-12"
                disabled={sendMessageMutation.isPending}
              />
              <Button 
                type="submit" 
                size="icon" 
                className="h-12 w-12 bg-blue-600 hover:bg-blue-500 text-white shrink-0 shadow-[0_0_15px_rgba(37,99,235,0.3)]"
                disabled={!input.trim() || sendMessageMutation.isPending}
              >
                {sendMessageMutation.isPending ? <Loader2 className="h-5 w-5 animate-spin" /> : <Send className="h-5 w-5" />}
              </Button>
            </form>
          </CardFooter>
        </Card>

        {/* Suggestions Panel */}
        <div className="w-full md:w-80 flex flex-col gap-4">
          <Card className="bg-card/50 backdrop-blur-sm border-white/5 overflow-hidden relative flex-1">
             <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
                <Sparkles className="w-32 h-32 text-blue-400" />
              </div>
            <CardHeader className="pb-3 border-b border-white/5 relative z-10">
              <CardTitle className="text-sm font-medium flex items-center gap-2 text-slate-300">
                <Sparkles className="h-4 w-4 text-emerald-400" />
                Suggested Queries
              </CardTitle>
            </CardHeader>
            <CardContent className="p-3 space-y-2 relative z-10">
              {suggestions?.map((sugg) => (
                <button
                  key={sugg.id}
                  onClick={() => setInput(sugg.title)}
                  className="w-full text-left p-3 rounded-lg bg-white/5 hover:bg-white/10 border border-white/5 transition-colors text-sm text-slate-300 group"
                >
                  <div className="font-medium text-white mb-1 group-hover:text-blue-400 transition-colors">{sugg.title}</div>
                  <div className="text-xs text-slate-500 line-clamp-2">{sugg.description}</div>
                </button>
              ))}
            </CardContent>
          </Card>
        </div>

      </div>
    </AppLayout>
  );
}
