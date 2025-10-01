import { useState, useRef, useEffect } from 'react';
import { MessageCircle, Send, X } from 'lucide-react';


const initialMessages = [
  { from: 'bot', text: 'Hi! 👋 How can I help you today?' }
];

const botResponses = [
  {
    keywords: ['price', 'cost', 'plan'],
    response: 'You can find our pricing plans on the Pricing page. Let me know if you need a custom quote!'
  },
  {
    keywords: ['trial', 'free'],
    response: 'Yes, we offer a 14-day free trial for all plans. No credit card required!'
  },
  {
    keywords: ['contact', 'support', 'help'],
    response: 'You can reach our support team via the Contact page or chat here for quick questions.'
  },
  {
    keywords: ['feature', 'function', 'capability'],
    response: 'We offer real-time UX monitoring, AI-powered insights, and more. Ask about any feature!'
  },
  {
    keywords: ['thanks', 'thank you'],
    response: 'You’re welcome! 😊 If you have more questions, just ask.'
  },
  {
    keywords: [],
    response: 'I’m here to help! Could you please clarify your question or ask about pricing, features, or support?'
  }
];

function getBotResponse(userText: string): string {
  const lower = userText.toLowerCase();
  for (const entry of botResponses) {
    if (entry.keywords.some(k => lower.includes(k))) {
      return entry.response;
    }
  }
  return botResponses[botResponses.length - 1].response;
}

const ChatWidget = () => {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState(initialMessages);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const inputRef = useRef<HTMLTextAreaElement | null>(null);
  const chatEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
  if (open && inputRef.current) inputRef.current.focus();
  }, [open]);

  useEffect(() => {
  if (chatEndRef.current) chatEndRef.current.scrollIntoView({ behavior: 'smooth' });
  }, [messages, typing]);

  const handleSend = async () => {
    if (!input.trim()) return;
    const userMsg = { from: 'user', text: input };
    setMessages(msgs => [...msgs, userMsg]);
    setInput('');
    setTyping(true);
    // Simulate bot typing
    setTimeout(() => {
      const botText = getBotResponse(input);
      let i = 0;
      let displayed = '';
      const typeInterval = setInterval(() => {
        displayed += botText[i];
        if (i === 0) setMessages(msgs => [...msgs, { from: 'bot', text: '' }]);
        setMessages(msgs => {
          const last = msgs[msgs.length - 1];
          if (last.from === 'bot') {
            return [...msgs.slice(0, -1), { from: 'bot', text: displayed }];
          }
          return msgs;
        });
        i++;
        if (i >= botText.length) {
          clearInterval(typeInterval);
          setTyping(false);
        }
      }, 18 + Math.random() * 30);
    }, 600);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="fixed bottom-4 right-4 z-50 font-exo" style={{ fontFamily: 'inherit' }}>
      {open ? (
        <div className="w-80 max-w-[90vw] bg-white/95 border border-[#B6B09F] rounded-2xl shadow-2xl flex flex-col animate-fade-in">
          <div className="flex items-center justify-between px-4 py-3 border-b border-[#B6B09F]/30 bg-[#B6B09F] rounded-t-2xl">
            <span className="font-bold text-white text-lg flex items-center gap-2">
              <MessageCircle className="w-5 h-5 text-white" /> Chat
            </span>
            <button onClick={() => setOpen(false)} className="p-1 rounded-full hover:bg-[#EAE4D5] transition" aria-label="Close chat">
              <X className="w-5 h-5 text-white" />
            </button>
          </div>
          <div className="flex-1 flex flex-col gap-2 px-4 py-3 overflow-y-auto max-h-72 min-h-[180px] bg-white">
            {messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.from === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`rounded-xl px-3 py-2 max-w-[80%] text-sm shadow ${msg.from === 'user' ? 'bg-[#B6B09F] text-white' : 'bg-[#F2F2F2] text-gray-800'}`}>{msg.text}</div>
              </div>
            ))}
            {typing && (
              <div className="flex justify-start">
                <div className="rounded-xl px-3 py-2 max-w-[80%] text-sm shadow bg-[#F2F2F2] text-gray-800 flex gap-1">
                  <span className="animate-bounce">.</span>
                  <span className="animate-bounce delay-100">.</span>
                  <span className="animate-bounce delay-200">.</span>
                </div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>
          <form className="flex items-center gap-2 px-4 py-3 border-t border-[#B6B09F]/30 bg-white rounded-b-2xl" onSubmit={e => { e.preventDefault(); handleSend(); }}>
            <textarea
              ref={inputRef}
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              rows={1}
              placeholder="Type your message..."
              className="flex-1 resize-none rounded-lg border border-[#B6B09F]/30 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#B6B09F] bg-white"
              style={{ minHeight: 36, maxHeight: 80 }}
              disabled={typing}
            />
            <button type="submit" className="p-2 rounded-full bg-[#B6B09F] hover:bg-black transition" disabled={typing || !input.trim()} aria-label="Send">
              <Send className="w-5 h-5 text-white" />
            </button>
          </form>
        </div>
      ) : (
        <button
          className="w-14 h-14 rounded-full bg-[#B6B09F] shadow-2xl flex items-center justify-center hover:bg-black transition animate-fade-in"
          onClick={() => setOpen(true)}
          aria-label="Open chat"
        >
          <MessageCircle className="w-7 h-7 text-white" />
        </button>
      )}
    </div>
  );
};

export default ChatWidget;
