function MessageInput({ prompt, setPrompt, sendMessage, clearChat, loading }) {
  function handleKeyDown(e) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  }

  return (
    <div className="input-area">
      <textarea
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Ask your local AI anything..."
      />

      <div className="button-column">
        <button onClick={sendMessage} disabled={loading}>
          Send
        </button>

        <button className="secondary" onClick={clearChat}>
          Clear
        </button>
      </div>
    </div>
  );
}

export default MessageInput;