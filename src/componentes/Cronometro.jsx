import { useEffect, useState } from "react";

export function Cronometro() {
  const [segundos, setSegundos] = useState(0);

  useEffect(() => {
    // Creamos un intervalo que aumenta el contador cada 1 segundo
    const intervalo = setInterval(() => {
      setSegundos((prev) => prev + 1);
    }, 1000);

    // Importante: limpiamos el intervalo cuando el componente se desmonte
    return () => clearInterval(intervalo);
  }, []);

  return (
    <div style={{ textAlign: "center", marginTop: "2rem" }}>
      <h1>Cronómetro</h1>
      <p>Segundos: {segundos}</p>
    </div>
  );
}
