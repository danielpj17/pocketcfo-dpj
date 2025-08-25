import ChatInterface from "../components/ChatInterface";

export default function AIAssistantPage() {
  return (
    <div className="grid gap-6">
      <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-lg p-6">
        <h1 className="text-xl font-semibold">AI Assistant</h1>
        <p className="text-neutral-600 dark:text-neutral-300 mt-1">Demo only – responses are pre-filled for realism.</p>
      </div>
      <ChatInterface />
    </div>
  );
}


