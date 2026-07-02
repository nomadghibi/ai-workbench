function ModelSelector({ model, setModel }) {
  return (
    <select
      className="model-select"
      value={model}
      onChange={(e) => setModel(e.target.value)}
    >
      <option value="qwen2.5:3b">qwen2.5:3b</option>
      <option value="llama3.2:3b">llama3.2:3b</option>
      <option value="qwen2.5-coder:3b">qwen2.5-coder:3b</option>
      <option value="phi3:mini">phi3:mini</option>
    </select>
  );
}

export default ModelSelector;