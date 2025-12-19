import { useState } from "react";

function App() {
  // colors with quotes
  const data = [
    { color: "red", quote: <i>Believe in yourself</i>},
    { color: "blue", quote:  <i>Stay calm and focused</i> },
    { color: "green", quote: <i>Growth takes time</i>},
    { color: "purple", quote:  <i>Dream big, work hard</i> },
    {color:"pink", quote: <i>Dream as if you'll live forever</i>},
    {color: "Black", quote:<i>Be yourself; everyone else is already taken.</i>},
    {color: "Gray", quote: <i>It always seems impossible until it's done.</i>},
    {color: "Violet", quote: <i>Live as if you were to die tomorrow.</i>},
    {color: "Orange", quote:<i>Everything you can imagine is real.</i>},
    {color: "Cyan", quote:<i>The time is always right to do.</i>},
    {color: "Brown", quote: <i>Happiness depends upon ourselves.</i>},
    {color: "Gold", quote:<i>Turn your wounds into wisdom.</i>},
    {color: "Lavender", quote: <i>It hurt because it mattered.</i>},
    {color: "Olive", quote: <i>Whatever you do, do it well.</i>},
    {color: "Teal", quote:<i>Every moment is a fresh beginning.</i>},
    {color:"Magenta", quote:<i>Change the world by being yourself.</i>}
  ];

  // state to track current index
  const [index, setIndex] = useState(0);

  const changeBox = () => {
    setIndex((index + 1) % data.length);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      
      <div
        style={{
          width: "300px",
          height: "120px",
          backgroundColor: data[index].color,
          color: "white",
          lineHeight: "120px",
          margin: "auto",
          fontWeight: "bold",
          borderRadius: "8px"
        }}
      >
        {data[index].quote}
      </div>

      <br />

      <button onClick={changeBox}>
        Change Quote
      </button>

    </div>
  );
}

export default App;
