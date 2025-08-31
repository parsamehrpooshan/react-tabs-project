import { useState } from "react";

export default function Tabs() {
  const tabsData = [
    {
      title: "Tab 1",
      img: "/public/lamborghini.jpg" ,
      description: "This is a lamborghini"
    },
    {
      title: "Tab 2",
      img: "/iphone.jpg",
      description: "This is an iphone"
    },
    {
      title: "Tab 3",
      img: "/macbook.jpg",
      description: "This is a macbook"
    },
    {
      title: "Tab 4",
      img: "/privatejet.jpg",
      description: "This is a private jet"
    }
  ];

  const savedTab = localStorage.getItem("activeTab");
  const [activeTab, setActiveTab] = useState(savedTab ? Number(savedTab) : 0);

  const handleClick = (index) => {
    setActiveTab(index);
    localStorage.setItem("activeTab", index);
  };

  return (
    <div>
      {tabsData.map((tab, index) => (
        <button
          key={index}
          onClick={() => handleClick(index)}
          style={{
            color: activeTab === index ? 'red' : 'black',
            border: activeTab === index ? '1px solid red' : '1px solid black',
            marginRight: '20px',
            padding: '5px 10px',
            cursor: 'pointer',
            outline: 'none',
            background: 'transparent'
          }}
        >
          {tab.title}
        </button>
      ))}

      <div style={{ marginTop: '20px' }}>
        <img
          src={tabsData[activeTab].img}
          alt={tabsData[activeTab].title}
          style={{ maxWidth: '300px', height: '200px' , borderRadius:'15px' , marginRight:'20px' }}
        />
      </div>

      <div style={{ marginTop: '10px' }}>
        {tabsData[activeTab].description}
      </div>
    </div>
  );
}
