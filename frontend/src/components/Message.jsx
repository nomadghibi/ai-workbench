import ReactMarkdown from "react-markdown";

function Message({ message }) {
  return (
    <div className={`message ${message.role}`}>
      <strong>{message.role === "user" ? "You" : "AI"}</strong>
      <div className="markdown">
        <ReactMarkdown>{message.text}</ReactMarkdown>
      </div>
    </div>
  );
}

export default Message;