import { useState } from "react";

function App() {
  const [color, setColor] = useState("white");

  const changeColor = async () => {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    await chrome.scripting.executeScript({
      target: { tabId: tab.id! },
      func: (color: any) => (document.body.style.backgroundColor = color),
      args: [color],
    });
  };

  return (
    <div style={{ width: 220, padding: 12, textAlign: "center" }}>
      <h3>Change Page Color</h3>
      <input
        type="color"
        value={color}
        onChange={(e) => setColor(e.target.value)}
        style={{ width: "100%", height: "2rem", marginBottom: "10px" }}
      />
      <button
        onClick={changeColor}
        style={{ width: "100%", padding: "6px", cursor: "pointer" }}
      >
        Apply
      </button>
    </div>
  );
}

export default App;
