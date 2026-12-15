import { useState } from "react";
import styles from "./AgentPreview.module.css";

const forecastTimes = ["13:30", "14:00"] as const;
type ForecastTime = (typeof forecastTimes)[number];

const lounges = [
  { name: "Galleries Club South", terminal: "T5A", occupancy: { "13:30": 69, "14:00": 66 } },
  { name: "Galleries Club North", terminal: "T5A", occupancy: { "13:30": 71, "14:00": 70 } },
  { name: "Galleries Club B Gates", terminal: "T5B", occupancy: { "13:30": 50, "14:00": 49 } },
];

export default function AgentPreview() {
  const [forecastTime, setForecastTime] = useState<ForecastTime>("13:30");

  return (
    <figure className={styles.preview}>
      <figcaption className={styles.heading}>
        <img src="/images/app-icon.png" width="20" height="20" alt="" />
        Example conversation
      </figcaption>
      <p className={styles.prompt}>
        I’m on BA988 to Berlin tomorrow, keep me posted on which lounge to use.
      </p>

      <div className={styles.reply}>
        <p>
          For your <strong>15:10 flight to Berlin</strong>, I’d head to{" "}
          <strong>Galleries Club South around 13:30</strong>. It’s forecast to be slightly
          quieter than North and keeps you in the main terminal while you wait for your gate.
        </p>

        <div className={styles.forecast}>
          <div className={styles.forecastHeader}>
            <h2>Forecast occupancy</h2>
            <div className={styles.times} role="group" aria-label="Lounge visit time in GMT">
              {forecastTimes.map((time) => (
                <button
                  type="button"
                  key={time}
                  aria-pressed={forecastTime === time}
                  onClick={() => setForecastTime(time)}
                >
                  {time}
                </button>
              ))}
            </div>
          </div>

          <ul className={styles.readings} aria-label="Forecast percentage full by lounge" aria-live="polite" aria-atomic="true">
            {lounges.map(({ name, terminal, occupancy }) => {
              const percentage = occupancy[forecastTime];

              return (
                <li key={name}>
                  <div className={styles.readingLabel}>
                    <span>{name} <small>{terminal}</small></span>
                    <strong>{percentage}%</strong>
                  </div>
                  <div className={styles.track} aria-hidden="true">
                    <div
                      className={styles.fill}
                      data-busy={percentage >= 60}
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                </li>
              );
            })}
          </ul>
        </div>

        <p>If BA confirms a <strong>B gate</strong>, use the quieter B Gates lounge instead.</p>
      </div>
    </figure>
  );
}
