import { useDateFlow } from "./date_dm";
import "./date_styles.scss";

function DateUI() {
  const { index, persona, seconds, formatTime, PERSONAS } = useDateFlow();

  if (index >= PERSONAS.length) {
    return null; // Redirige automáticamente
  }

  return (
    <div className="date-container">
      <h2 className="date-title">¡Conoce a tu cita!</h2>
      <div className="date-persona">{persona}</div>
      <div className="date-timer">{formatTime(seconds)}</div>
    </div>
  );
}

export default DateUI;