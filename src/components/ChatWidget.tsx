import { useState } from 'react';
import { MessageCircle, X } from 'lucide-react';

export function ChatWidget() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="fixed bottom-6 right-6 z-50">
            {isOpen ? (
                <div className="bg-white border text-left border-slate-200 rounded-2xl shadow-xl w-80 sm:w-96 flex flex-col h-[500px] overflow-hidden">
                    <div className="bg-primary-600 text-white p-4 flex items-center justify-between">
                        <h3 className="font-bold">AI Shopping Assistant</h3>
                        <button onClick={() => setIsOpen(false)} className="hover:bg-primary-700 p-1 rounded-full">
                            <X className="w-5 h-5" />
                        </button>
                    </div>
                    <div className="flex-1 p-4 bg-slate-50 overflow-y-auto">
                        <div className="bg-white p-3 rounded-xl shadow-sm text-sm border border-slate-100 inline-block">
                            Hi! I'm your AI assistant powered by Gemini. How can I help you find what you need today?
                        </div>
                    </div>
                    <div className="p-4 bg-white border-t border-slate-100">
                        <input
                            type="text"
                            placeholder="Type a message..."
                            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-primary-500"
                        />
                    </div>
                </div>
            ) : (
                <button
                    onClick={() => setIsOpen(true)}
                    className="bg-primary-600 hover:bg-primary-700 text-white p-4 rounded-full shadow-lg transition-transform hover:scale-105 shadow-primary-500/30"
                >
                    <MessageCircle className="w-6 h-6" />
                </button>
            )}
        </div>
    );
}