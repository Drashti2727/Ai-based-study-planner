
import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User as UserIcon, Loader2, Sparkles, MessageSquare, Trash2, Zap } from 'lucide-react';
import { ChatMessage, User } from '../types';
import { startProblemSolvingChat, sendMessageToAI } from '../services/geminiService';

interface ChatbotProps {
    user: User;
}

const Chatbot: React.FC<ChatbotProps> = ({ user }) => {
    // 1. Load history from localStorage for persistence across tab switches
    const [messages, setMessages] = useState<ChatMessage[]>(() => {
        const saved = localStorage.getItem(`edumind_chat_history_${user.id}`);
        return saved ? JSON.parse(saved) : [];
    });
    const [input, setInput] = useState('');
    const [loading, setLoading] = useState(false);
    const chatRef = useRef<any>(null);
    const scrollRef = useRef<HTMLDivElement>(null);

    // 2. Initialize or restore chat session on mount
    useEffect(() => {
        // Initialize the SDK chat session with existing history
        chatRef.current = startProblemSolvingChat(messages);
        scrollToBottom();
    }, []);

    // 3. Save to localStorage whenever messages change
    useEffect(() => {
        localStorage.setItem(`edumind_chat_history_${user.id}`, JSON.stringify(messages));
        scrollToBottom();
    }, [messages]);

    const scrollToBottom = () => {
        scrollRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    const clearChat = () => {
        if (window.confirm("Clear conversation history?")) {
            setMessages([]);
            chatRef.current = startProblemSolvingChat([]);
            localStorage.removeItem(`edumind_chat_history_${user.id}`);
        }
    };

    const handleSend = async (e: React.FormEvent) => {
        e.preventDefault();
        const currentInput = input.trim();
        if (!currentInput || loading) return;

        const userMsg: ChatMessage = {
            id: Date.now().toString(),
            role: 'user',
            text: currentInput,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };

        setMessages(prev => [...prev, userMsg]);
        setInput('');
        setLoading(true);

        try {
            // Use the ref-stored chat object to maintain turn-based state
            const responseText = await sendMessageToAI(chatRef.current, currentInput);

            const aiMsg: ChatMessage = {
                id: (Date.now() + 1).toString(),
                role: 'model',
                text: responseText,
                timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
            };
            setMessages(prev => [...prev, aiMsg]);
        } catch (error) {
            console.error("Chat error:", error);
            const errorMsg: ChatMessage = {
                id: (Date.now() + 2).toString(),
                role: 'model',
                text: "I'm sorry, I hit a limit. Please try again in 30 seconds.",
                timestamp: new Date().toLocaleTimeString()
            };
            setMessages(prev => [...prev, errorMsg]);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex flex-col h-[calc(100vh-230px)] glass rounded-[3.5rem] border border-white/30 shadow-3xl relative overflow-hidden animate-in fade-in zoom-in-95 duration-700">
            {/* Liquid Background Elements */}
            <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-indigo-500/10 rounded-full blur-[120px] animate-pulse" />
            <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-violet-600/10 rounded-full blur-[100px] animate-pulse" />

            {/* Premium Header */}
            <div className="px-10 py-8 border-b border-white/10 flex items-center justify-between bg-white/5 dark:bg-slate-900/5 backdrop-blur-2xl relative z-10">
                <div className="flex items-center gap-5">
                    <div className="relative">
                        <div className="p-4 bg-gradient-to-br from-indigo-600 to-violet-600 rounded-2xl shadow-2xl shadow-indigo-500/20">
                            <Bot className="w-7 h-7 text-white" />
                        </div>
                        <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-emerald-500 border-4 border-white dark:border-slate-900 rounded-full animate-pulse" />
                    </div>
                    <div>
                        <h3 className="text-2xl font-black tracking-tight text-slate-800 dark:text-white">EduMind Pro AI</h3>
                        <div className="flex items-center gap-2 mt-0.5">
                            <span className="flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
                            <p className="text-[11px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-[0.2em]">Neural Engine Active</p>
                        </div>
                    </div>
                </div>

                <button
                    onClick={clearChat}
                    className="p-3 text-slate-400 hover:text-red-500 hover:bg-red-500/10 rounded-2xl transition-all group"
                    title="Clear History"
                >
                    <Trash2 className="w-5 h-5 group-hover:scale-110 transition-transform" />
                </button>
            </div>

            {/* Scrollable Conversation Area */}
            <div className="flex-1 overflow-y-auto px-10 py-10 space-y-8 no-scrollbar relative z-10">
                {messages.length === 0 && (
                    <div className="h-full flex flex-col items-center justify-center text-center p-12 animate-in fade-in slide-in-from-bottom-5 duration-1000">
                        <div className="w-24 h-24 bg-gradient-to-tr from-indigo-100 to-violet-100 dark:from-indigo-900/40 dark:to-violet-900/40 rounded-[2.5rem] flex items-center justify-center mb-8 relative">
                            <MessageSquare className="w-10 h-10 text-indigo-600 dark:text-indigo-400 opacity-40" />
                            <Zap className="absolute -top-2 -right-2 w-8 h-8 text-yellow-500 animate-bounce" />
                        </div>
                        <h4 className="text-2xl font-black text-slate-800 dark:text-white mb-3">Welcome, {user.name}</h4>
                        <p className="text-slate-400 dark:text-slate-500 font-bold max-w-sm">I'm your AI problem solver. Ask me anything about your studies or complex topics.</p>

                        <div className="grid grid-cols-2 gap-4 mt-12 w-full max-w-md">
                            {['Complex Calculus', 'Essay Outlines', 'Code Debugging', 'Historical Facts'].map(tip => (
                                <button key={tip} onClick={() => setInput(tip)} className="p-4 glass rounded-2xl text-[11px] font-black text-indigo-600 dark:text-indigo-400 uppercase tracking-widest hover:bg-white/40 transition-all active:scale-95">
                                    {tip}
                                </button>
                            ))}
                        </div>
                    </div>
                )}

                {messages.map((m, idx) => (
                    <div key={m.id} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'} animate-in fade-in slide-in-from-bottom-2 duration-500 delay-[${idx * 50}ms]`}>
                        <div className={`flex gap-5 max-w-[85%] ${m.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 shadow-2xl ${m.role === 'user'
                                    ? 'bg-gradient-to-br from-indigo-600 to-violet-600 text-white'
                                    : 'bg-white dark:bg-slate-800 text-indigo-600 shadow-indigo-100 dark:shadow-none'
                                }`}>
                                {m.role === 'user' ? <UserIcon className="w-6 h-6" /> : <Sparkles className="w-6 h-6" />}
                            </div>

                            <div className="flex flex-col gap-2">
                                <div className={`px-8 py-6 rounded-[2.5rem] shadow-sm leading-relaxed text-sm font-bold tracking-tight ${m.role === 'user'
                                        ? 'bg-gradient-to-r from-indigo-600 to-violet-600 text-white rounded-tr-none'
                                        : 'glass dark:bg-slate-800/80 dark:text-white border border-white/40 dark:border-white/5 rounded-tl-none'
                                    }`}>
                                    <div className="whitespace-pre-wrap">{m.text}</div>
                                </div>
                                <span className={`text-[10px] font-black text-slate-400 uppercase tracking-widest px-4 ${m.role === 'user' ? 'text-right' : 'text-left'}`}>
                                    {m.timestamp}
                                </span>
                            </div>
                        </div>
                    </div>
                ))}

                {loading && (
                    <div className="flex justify-start animate-in fade-in duration-300">
                        <div className="flex gap-5">
                            <div className="w-12 h-12 rounded-2xl bg-white dark:bg-slate-800 flex items-center justify-center shadow-xl">
                                <Loader2 className="w-6 h-6 text-indigo-600 animate-spin" />
                            </div>
                            <div className="px-10 py-6 rounded-[2.5rem] glass border border-white/40 dark:border-white/5">
                                <div className="flex gap-2">
                                    <div className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce [animation-delay:-0.3s]" />
                                    <div className="w-2 h-2 bg-indigo-500 rounded-full animate-bounce [animation-delay:-0.15s]" />
                                    <div className="w-2 h-2 bg-indigo-600 rounded-full animate-bounce" />
                                </div>
                            </div>
                        </div>
                    </div>
                )}
                <div ref={scrollRef} />
            </div>

            {/* Custom Premium Input Bar */}
            <div className="p-10 bg-white/10 dark:bg-slate-900/10 backdrop-blur-3xl border-t border-white/10 relative z-10">
                <form onSubmit={handleSend} className="relative flex items-center gap-5">
                    <div className="flex-1 relative group">
                        <input
                            type="text"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            disabled={loading}
                            placeholder="Describe your problem or ask a question..."
                            className="w-full bg-white/60 dark:bg-slate-800/60 border-2 border-white/30 dark:border-white/5 rounded-[2.5rem] pl-10 pr-20 py-6 text-slate-900 dark:text-white placeholder:text-slate-400 font-black focus:outline-none focus:ring-4 focus:ring-indigo-500/20 transition-all text-sm group-hover:bg-white/80 dark:group-hover:bg-slate-800/80 shadow-inner"
                        />
                        <div className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center gap-3">
                            <div className="hidden md:flex w-10 h-10 items-center justify-center glass rounded-full opacity-40">
                                <Sparkles className="w-4 h-4 text-indigo-600" />
                            </div>
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={!input.trim() || loading}
                        className="h-20 w-20 bg-gradient-to-br from-indigo-600 via-indigo-500 to-violet-600 hover:from-indigo-700 hover:to-violet-700 disabled:opacity-50 text-white rounded-[2rem] shadow-3xl shadow-indigo-600/30 dark:shadow-none transition-all active:scale-90 flex items-center justify-center group"
                    >
                        <Send className="w-8 h-8 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                    </button>
                </form>

                <p className="text-[9px] font-black text-slate-400 dark:text-slate-600 text-center uppercase tracking-[0.3em] mt-6 opacity-60">
                    EduMind Pro Neural Network • Low Latency Mode
                </p>
            </div>
        </div>
    );
};

export default Chatbot;
