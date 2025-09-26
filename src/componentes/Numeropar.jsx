import { useState, useEffect } from "react";

export function NumeroPar() {
  const [numero, setNumero] = useState("");     // lo que se escribe en el input
  const [valor, setValor] = useState(null);     // número confirmado al presionar el botón
  const [esPar, setEsPar] = useState(null);     // resultado (true/false)

  // Cada vez que cambia "valor", verificamos si es par o impar
  useEffect(() => {
    if (valor !== null) {
      setEsPar(valor % 2 === 0);
    }
  }, [valor]);

  return (
    <div style={{ textAlign: "center", marginTop: "2rem" }}>
      <h2>¿Es Par o Impar?</h2>

      <input
        type="number"
        value={numero}
        onChange={(e) => setNumero(e.target.value)}
        placeholder="Escribe un número"
      /> <br /><br />
      <button onClick={() => setValor(Number(numero))}>
        Verificar
      </button>

      {esPar !== null && (
        <h3>
          El número <strong>{valor}</strong> es{" "}
          {esPar ? "PAR ✅" : "IMPAR ❌"}
        </h3>
      )}
    </div>
  );
}
