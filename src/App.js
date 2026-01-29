import React, { useState } from "react";
import "./App.css";

function App() {
  const [item, setItem] = useState("");
  const [items, setItems] = useState([]);

  const addItem = () => {
    if (!item.trim()) return;
    setItems([...items, item]);
    setItem("");
  };

  const removeItem = (index) => {
    setItems(items.filter((_, i) => i !== index));
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      addItem();
    }
  };

  return (
    <div className="container">
      <div className="card">
        <h1>Add Items to List</h1>

        <div className="input-row">
          <input
            type="text"
            name="item"
            placeholder="Type something and press Enter"
            value={item}
            onChange={(e) => setItem(e.target.value)}
            onKeyDown={handleKeyDown}
          />
          <button onClick={addItem}>Add</button>
        </div>

        {items.length === 0 ? (
          <p className="empty">No items yet. Add your first one!</p>
        ) : (
          <ul>
            {items.map((val, index) => (
              <li key={index}>
                {val}
                <button className="remove" onClick={() => removeItem(index)}>
                  Remove
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default App;
