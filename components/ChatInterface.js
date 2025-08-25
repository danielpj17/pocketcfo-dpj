import { useState } from "react";

const canned = [
  {
    q: "Can I afford to buy a car?",
    a: "Based on your monthly net income and typical expenses, you could allocate ~$400/mo. Aim for a car payment under 10% of take-home and keep total car costs (payment, insurance, fuel) under 15%. Consider saving a larger down payment to reduce monthly obligations.",
  },
  {
    q: "How much should I save this month?",
    a: "Target $400 to investments plus $200 toward your emergency fund to stay on track with your goals."
  },
  {
    q: "Why did my spending increase in December?",
    a: "Dining and transportation were slightly higher, and annual subscriptions renewed. Consider smoothing these with sinking funds."
  }
];

export default function ChatInterface() {
  const [messages, setMessages] = useState([
    { role: "assistant", content: "Hi! I’m PocketCFO. Ask me about your finances." },
  ]);
  const [input, setInput] = useState("");

  const handleSend = (text) => {
    const content = (text || input).trim();
    if (!content) return;
    const match = canned.find((c) => c.q.toLowerCase() === content.toLowerCase());
    const response = match?.a || "For demo: I can answer budgeting, cash flow, and goal questions. Try: 'Can I afford to buy a car?'";
    setMessages((prev) => [...prev, { role: "user", content }, { role: "assistant", content: response }]);
    setInput("");
  };

  return (
    <div className="flex flex-col h-[70vh] bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-lg">
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {messages.map((m, idx) => (
          <div key={idx} className={`max-w-[80%] px-3 py-2 rounded-md text-sm ${m.role === 'assistant' ? 'bg-neutral-100 dark:bg-neutral-800' : 'bg-emerald-600 text-white ml-auto'}`}>
            {m.content}
          </div>
        ))}
      </div>
      <div className="p-3 border-t border-neutral-200 dark:border-neutral-800">
        <div className="flex gap-2">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Type a message..."
            className="flex-1 px-3 py-2 rounded-md bg-neutral-50 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 outline-none"
          />
          <button onClick={() => handleSend()} className="px-4 py-2 rounded-md bg-emerald-600 text-white text-sm hover:bg-emerald-700">Send</button>
        </div>
        <div className="mt-2 flex gap-2 flex-wrap text-xs">
          {canned.map((c) => (
            <button key={c.q} onClick={() => handleSend(c.q)} className="px-2 py-1 rounded-full bg-neutral-100 dark:bg-neutral-800 hover:bg-neutral-200 dark:hover:bg-neutral-700">
              {c.q}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}


