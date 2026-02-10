/**
 * Pregunta a Celeste - AI Oracle Chat
 */
"use client";

import { useState, useRef, useEffect } from "react";
import { useTranslations } from "next-intl";
import { GlassCard } from "@/components/ui";

interface Message {
    id: string;
    role: "user" | "assistant";
    content: string;
    timestamp: Date;
}

export default function AskCelestePage() {
    const t = useTranslations('ask_celeste');
    const td = useTranslations('dashboard');
    const [messages, setMessages] = useState<Message[]>([
        {
            id: "1",
            role: "assistant",
            content: "Hola, soy Celeste. Mi sabiduría se nutre de los astros y los números. ¿Qué secretos del cosmos deseas descubrir hoy?",
            timestamp: new Date()
        }
    ]);
    const [input, setInput] = useState("");
    const [isTyping, setIsTyping] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, isTyping]);

    const handleSend = async () => {
        if (!input.trim()) return;

        const userMsg: Message = {
            id: Date.now().toString(),
            role: "user",
            content: input,
            timestamp: new Date()
        };

        setMessages(prev => [...prev, userMsg]);
        setInput("");
        setIsTyping(true);

        // Simulate AI response
        setTimeout(() => {
            const assistantMsg: Message = {
                id: (Date.now() + 1).toString(),
                role: "assistant",
                content: "Los números indican que estás en un momento de gran transformación. La energía de tu Camino de Vida resuena con tu pregunta. Recuerda que el universo fluye a través de la intención.",
                timestamp: new Date()
            };
            setMessages(prev => [...prev, assistantMsg]);
            setIsTyping(false);
        }, 1500);
    };

    return (
        <div className="max-w-4xl mx-auto flex flex-col h-[calc(100vh-12rem)] pb-20">
            {/* Header */}
            <div className="text-center space-y-2 mb-8">
                <div className="inline-block px-3 py-1 rounded-full bg-[var(--accent-gold)]/10 border border-[var(--accent-gold)]/20 text-[var(--accent-gold)] text-[10px] font-bold uppercase tracking-[0.2em]">
                    Celestial Oracle
                </div>
                <h1 className="text-3xl font-black text-white">Pregunta a Celeste</h1>
            </div>

            {/* Chat Container */}
            <GlassCard className="flex-grow flex flex-col p-0 overflow-hidden border-white/10" hover={false}>
                {/* Messages Area */}
                <div className="flex-grow overflow-y-auto p-6 space-y-6 scrollbar-thin scrollbar-thumb-white/10">
                    {messages.map((msg) => (
                        <div
                            key={msg.id}
                            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                        >
                            <div className={`max-w-[80%] flex gap-4 ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                                <div className={`w-10 h-10 rounded-2xl shrink-0 flex items-center justify-center border ${msg.role === 'assistant'
                                        ? 'bg-[var(--primary)]/20 border-[var(--primary)]/30 text-[var(--primary)]'
                                        : 'bg-white/10 border-white/20 text-gray-400'
                                    }`}>
                                    <span className="material-symbols-outlined text-xl select-none !normal-case">
                                        {msg.role === 'assistant' ? 'smart_toy' : 'person'}
                                    </span>
                                </div>
                                <div className={`p-4 rounded-2xl text-sm leading-relaxed ${msg.role === 'assistant'
                                        ? 'bg-white/5 text-gray-200 rounded-tl-none'
                                        : 'bg-[var(--primary)] text-white font-medium rounded-tr-none'
                                    } shadow-lg`}>
                                    {msg.content}
                                </div>
                            </div>
                        </div>
                    ))}
                    {isTyping && (
                        <div className="flex justify-start">
                            <div className="flex gap-4 items-center">
                                <div className="w-10 h-10 rounded-2xl shrink-0 bg-[var(--primary)]/20 border border-[var(--primary)]/30 flex items-center justify-center text-[var(--primary)] animate-pulse">
                                    <span className="material-symbols-outlined text-xl select-none !normal-case">auto_awesome</span>
                                </div>
                                <div className="flex gap-1.5 p-4 rounded-2xl bg-white/5 items-center">
                                    <div className="w-1.5 h-1.5 rounded-full bg-gray-500 animate-bounce [animation-delay:-0.3s]" />
                                    <div className="w-1.5 h-1.5 rounded-full bg-gray-500 animate-bounce [animation-delay:-0.15s]" />
                                    <div className="w-1.5 h-1.5 rounded-full bg-gray-500 animate-bounce" />
                                </div>
                            </div>
                        </div>
                    )}
                    <div ref={messagesEndRef} />
                </div>

                {/* Input Area */}
                <div className="p-4 bg-white/5 border-t border-white/10">
                    <div className="relative flex items-center">
                        <input
                            type="text"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                            placeholder="Escribe tu pregunta a las estrellas..."
                            className="w-full bg-white/5 border border-white/10 focus:border-[var(--primary)] focus:ring-1 focus:ring-[var(--primary)] text-white rounded-2xl py-4 pl-6 pr-16 outline-none transition-all placeholder:text-gray-600"
                        />
                        <button
                            onClick={handleSend}
                            disabled={!input.trim()}
                            className="absolute right-2 w-11 h-11 rounded-xl bg-[var(--primary)] text-white hover:scale-105 active:scale-95 disabled:opacity-50 disabled:scale-100 transition-all flex items-center justify-center"
                        >
                            <span className="material-symbols-outlined select-none !normal-case">send</span>
                        </button>
                    </div>
                    <p className="text-[10px] text-gray-600 text-center mt-3 uppercase tracking-widest">Powered by Celestial Intelligence</p>
                </div>
            </GlassCard>
        </div>
    );
}
