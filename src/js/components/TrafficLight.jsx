import React, { useState, useEffect } from "react";

const TrafficLight = () => {
    const [color, setColor] = useState(null);

    const [lights, setLights] = useState(["red", "yellow", "green"]);

    const [autoMode, setAutoMode] = useState(false);

    const [purpleBlink, setPurpleBlink] = useState(false);

    const handleClick = (selectedColor) => {
        setColor(color === selectedColor ? null : selectedColor);
    };

    const addPurpleLight = () => {
        if (!lights.includes("purple")) {
            setLights([...lights, "purple"]);
        }
    };

    useEffect(() => {
    let intervalId;

    if (autoMode) {
      const runCycle = async () => {
        while (autoMode) {
          setColor("red");
          await new Promise((res) => setTimeout(res, 5000));

          setColor("green");

          if (lights.includes("purple")) {
            let greenTime = 5000;
            let elapsed = 0;
            while (elapsed < greenTime && autoMode) {
              setPurpleBlink(true);
              await new Promise((res) => setTimeout(res, 500));
              setPurpleBlink(false);
              await new Promise((res) => setTimeout(res, 500));
              elapsed += 1000;
            }
          } else {
            await new Promise((res) => setTimeout(res, 5000));
          }

          let elapsed = 0;
          while (elapsed < 3000 && autoMode) {
            setColor("yellow");
            await new Promise((res) => setTimeout(res, 500));
            setColor(null);
            await new Promise((res) => setTimeout(res, 500));
            elapsed += 1000;
          }
        }
      };

      runCycle();
    }

    return () => {
      clearInterval(intervalId);
      setPurpleBlink(false);
    };
  }, [autoMode, lights]);

    return (
        <div className="traffic-light-container">
            <div className="traffic-light">
                {lights.map((light) => (
          <div
            key={light}
            className={`light ${light} ${
              color === light ? "active" : ""
            } ${
              light === "purple" && purpleBlink ? "active" : ""
            }`}
            onClick={() => handleClick(light)}
          ></div>
        ))}
            </div>
            <button type="button" className="btn btn-dark" onClick={addPurpleLight}>Añadir luz morada</button>
            <button type="button" className="btn btn-success" onClick={() => setAutoMode(true)}>Go</button>
            <button type="button" className="btn btn-danger" onClick={() => setAutoMode(false)}>Stop</button>
        </div>
    );
};

export default TrafficLight;