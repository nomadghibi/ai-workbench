import { useEffect, useRef } from "react";
import Message from "./Message";

function ChatWindow({ messages, loading }) {
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  return (
    <div className="chat-box">
      {messages.length === 0 && (
        <div className="empty-state">
          Ask your local AI a question to begin.
        </div>
      )}

      {messages.map((message, index) => (
        <Message key={index} message={message} />
      ))}

      {loading && messages[messages.length - 1]?.text === "" && (
        <div className="message assistant">
          <strong>AI</strong>
          <p>Thinking...</p>
        </div>
      )}

      <div ref={bottomRef} />
    </div>
  );
}

export default ChatWindow;