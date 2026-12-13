import { useEffect } from "react";
import styles from "./Agents.module.css";

const integrations = [
  {
    name: "OpenAI",
    description: "Bring lounge data into a ChatGPT conversation or an agent you build with OpenAI.",
  },
  {
    name: "Claude",
    description: "Give Claude lounge occupancy and opening hours to work with as you plan your trip.",
  },
  {
    name: "Custom agents",
    description: "Use the Loungebird MCP server as a data source in your own travel tools and workflows.",
  },
];

export default function Agents() {
  useEffect(() => {
    window.scrollTo(0, 0);
    const previousTitle = document.title;
    document.title = "Loungebird for Agents";

    return () => {
      document.title = previousTitle;
    };
  }, []);

  return (
    <div className={styles.page}>
      <section className={styles.hero} aria-labelledby="agents-title">
        <div className={`container ${styles.heroGrid}`}>
          <div>
            <p className={styles.eyebrow}>Loungebird for agents</p>
            <h1 id="agents-title" className={styles.title}>
              Heathrow lounge data, just a question away.
            </h1>
            <p className={styles.lead}>
              The Loungebird MCP server brings London Heathrow Terminal 5 lounge data into
              conversations and workflows. Check how busy a lounge is now, look up its opening
              hours or see how busy it’s expected to be later.
            </p>
            <a className={styles.cta} href="#integrations">
              Explore integrations <span aria-hidden="true">↓</span>
            </a>
          </div>

          <figure className={styles.example}>
            <figcaption className={styles.exampleHeader}>
              <span>Example conversation</span>
              <span>Illustrative data</span>
            </figcaption>
            <p className={styles.prompt}>
              Which Club lounge is quieter right now at Heathrow Terminal 5?
            </p>
            <div className={styles.reply}>
              <div className={styles.source}>
                <img src="/images/app-icon.png" width="28" height="28" alt="" />
                <span>Loungebird MCP</span>
              </div>
              <p>North Club Lounge is quieter than South Club Lounge right now.</p>
              <dl className={styles.readings}>
                <div>
                  <dt>North Club Lounge</dt>
                  <dd>37% full</dd>
                </div>
                <div>
                  <dt>South Club Lounge</dt>
                  <dd>72% full</dd>
                </div>
              </dl>
            </div>
          </figure>
        </div>
      </section>

      <section id="integrations" className={styles.integrations} aria-labelledby="integrations-title">
        <div className="container">
          <h2 id="integrations-title" className={styles.sectionTitle}>Connect through MCP</h2>
          <p className={styles.intro}>
            Model Context Protocol (MCP) gives AI assistants a way to look up Loungebird data.
            Setup guides are in development.
          </p>
          <ul className={styles.integrationGrid}>
            {integrations.map(({ name, description }) => (
              <li className={styles.integration} key={name}>
                <h3>{name}</h3>
                <p>{description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
