import Header from "../components/Header";
import ChatWindow from "../components/ChatWindow";
import MessageInput from "../components/MessageInput";
import { useChat } from "../hooks/useChat";

function Home() {
  const {
    prompt,
    setPrompt,
    messages,
    loading,
    sendMessage,
    clearChat,
    model,
    setModel,
  } = useChat();

  return (
    <div className="app">
      <Header model={model} setModel={setModel} />

      <ChatWindow messages={messages} loading={loading} />

      <MessageInput
        prompt={prompt}
        setPrompt={setPrompt}
        sendMessage={sendMessage}
        clearChat={clearChat}
        loading={loading}
      />
    </div>
  );
}

export default Home;