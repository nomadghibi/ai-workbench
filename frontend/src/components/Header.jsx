import ModelSelector from "./ModelSelector";

function Header({ model, setModel }) {
  return (
    <header className="header">
      <div>
        <h1>AI Workbench</h1>
        <p className="subtitle">Private local AI assistant running on your Mac</p>
      </div>

      <div className="model-badge">
        Model: <ModelSelector model={model} setModel={setModel} />
      </div>
    </header>
  );
}

export default Header;