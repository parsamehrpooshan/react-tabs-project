import { useState } from "react";

export default function Tabs() {
  const [activeTab, setActiveTab] = useState(0);
  const tabs = ["Tab 1", "Tab 2", "Tab 3", "Tab 4"];

  return (
    <div>
      {tabs.map((tab, index) => (
        <button
          key={index}
          onClick={() => setActiveTab(index)}
          style={{
            color: activeTab === index ? 'red' : 'black',
            border: activeTab === index ? '1px solid red' : '1px solid black',
            marginRight: '20px',
            padding: '5px 10px',
            cursor: 'pointer',
            outline: 'none'
          }}
        >
          {tab}
        </button>
      ))}

      <div style={{ marginTop: '20px' }}>
        Content {activeTab + 1}
      </div>

      <div style={{ marginTop: '10px' }}>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
      </div>
    </div>
  );
}
