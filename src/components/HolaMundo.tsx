import React from "react";

interface HolaMundoProps {
  nombre?: string;
}

const HolaMundo: React.FC<HolaMundoProps> = ({ nombre = "Mundo" }) => {
  return (
    <div>
      <h1>Hola {nombre}</h1>
    </div>
  );
};

export default HolaMundo;
