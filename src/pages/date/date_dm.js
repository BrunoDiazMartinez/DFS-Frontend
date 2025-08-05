import { useEffect, useState } from "react";
import Swal from "sweetalert2";
import { useNavigate } from "react-router-dom";

const PERSONAS = ["Ana Martínez", "Carlos Pérez"];

const DURACION = 1;

export function useDateFlow() {
  const [index, setIndex] = useState(0);
  const [seconds, setSeconds] = useState(DURACION);
  const [elecciones, setElecciones] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    if (index >= PERSONAS.length) {
      localStorage.setItem("resumenElecciones", JSON.stringify(elecciones));
      navigate("/resumen");
      return;
    }

    if (seconds === 0) {
      Swal.fire({
        title: "¿Qué deseas hacer?",
        text: `Con respecto a ${PERSONAS[index]}`,
        icon: "question",
        showCancelButton: true,
        showDenyButton: true,
        confirmButtonColor: "#FFA500",
        confirmButtonText: "Amistad",
        denyButtonText: "2da cita",
        denyButtonColor: "#ff6b81",
        cancelButtonText: "Nada",
        cancelButtonColor: "#4a5959",
      }).then((result) => {
        let eleccion = "Nada";
        if (result.isConfirmed) eleccion = "Amistad";
        else if (result.isDenied) eleccion = "2da cita";
        setElecciones((prev) => [
          ...prev,
          { persona: PERSONAS[index], eleccion },
        ]);
        setIndex((prev) => prev + 1);
        setSeconds(DURACION);
      });
      return;
    }
    const timer = setInterval(() => setSeconds((s) => s - 1), 1000);
    return () => clearInterval(timer);
  }, [seconds, index, elecciones, navigate]);

  const formatTime = (s) => {
    const m = Math.floor(s / 60)
      .toString()
      .padStart(2, "0");
    const sec = (s % 60).toString().padStart(2, "0");
    return `${m}:${sec}`;
  };

  return {
    index,
    persona: PERSONAS[index],
    seconds,
    formatTime,
    PERSONAS,
  };
}
