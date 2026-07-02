import { useState } from "react";
import { streamChat } from "../services/api";

export function useChat() {
  const [prompt, setPrompt] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [model, setModel] = useState("qwen2.5:3b");

  async function sendMessage() {
    if (!prompt.trim() || loading) return;

    const currentPrompt = prompt;
    setPrompt("");

    const userMessage = { role: "user", text: currentPrompt };

    setMessages((prev) => [
      ...prev,
      userMessage,
      { role: "assistant", text: "" },
    ]);

    setLoading(true);

    try {
      await streamChat({
        prompt: currentPrompt,
        history: messages,
        model,
        onChunk: (chunk) => {
          setMessages((prev) => {
            const updated = [...prev];
            const lastIndex = updated.length - 1;

            updated[lastIndex] = {
              ...updated[lastIndex],
              text: updated[lastIndex].text + chunk,
            };

            return updated;
          });
        },
      });
    } catch (error) {
      setMessages((prev) => {
        const updated = [...prev];
        updated[updated.length - 1] = {
          role: "assistant",
          text: "Error: Could not stream response from backend.",
        };
        return updated;
      });
    }

    setLoading(false);
  }

  function clearChat() {
    setMessages([]);
  }

  return {
    prompt,
    setPrompt,
    messages,
    loading,
    sendMessage,
    clearChat,
    model,
    setModel,
  };
}