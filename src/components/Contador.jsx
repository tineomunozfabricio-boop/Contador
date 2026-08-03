import { useState } from "react";
import "./Contador.css";
export default function Contador() {
 const [contador, setContador] = useState(0);
const [valor, setValor] = useState("");

function Sumar() {
  setContador(contador + Number(valor));
}

function aumentar() {
  setContador(contador + 1);
}

function disminuir() {
  setContador(contador - 1);
}

function reiniciar() {
  setContador(0);
}
 return (
  <section className="contador-card">
    <h1>Contador con React Hooks</h1>

    <p className="descripcion">
      Usa los botones para modificar el valor.
    </p>

    <div className="numero">{contador}</div>

    <div className="acciones">
      <button className="boton disminuir" onClick={disminuir}>
        Disminuir
      </button>

      <button className="boton reiniciar" onClick={reiniciar}>
        Reiniciar
      </button>

      <button className="boton aumentar" onClick={aumentar}>
        Aumentar
      </button>
    </div>

    <div className="sumar-personalizado">
      <input
        type="number"
        value={valor}
        onChange={(e) => setValor(e.target.value)}
        placeholder="Ingrese un número"
      />

      <button className="boton aumentar" onClick={Sumar}>
        Sumar valor
      </button>
    </div>

  </section>
 );
}
