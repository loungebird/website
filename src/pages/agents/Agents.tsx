import { useEffect, useRef, useState, type MouseEvent } from "react";
import { links } from "../../config/links";
import styles from "./Agents.module.css";

const integrations = [
  {
    provider: "chatgpt",
    name: "ChatGPT",
    description: "Ask about lounge occupancy and forecasts in ChatGPT.",
    href: "https://example.com/?integration=chatgpt",
    mark: "/images/integrations/openai-blossom.svg",
    darkMark: "/images/integrations/openai-blossom-dark.svg",
  },
  {
    provider: "claude",
    name: "Claude",
    description: "Look up lounge opening hours and compare how busy lounges are in Claude.",
    href: "https://example.com/?integration=claude",
    mark: "/images/integrations/claude-spark.svg",
  },
];

export default function Agents() {
  const mcpUrlField = useRef<HTMLInputElement>(null);
  const [copyStatus, setCopyStatus] = useState("");

  useEffect(() => {
    window.scrollTo(0, 0);
    const previousTitle = document.title;
    document.title = "Loungebird for Agents";

    return () => {
      document.title = previousTitle;
    };
  }, []);

  async function copyMcpUrl(event: MouseEvent<HTMLButtonElement>) {
    const button = event.currentTarget;

    if (navigator.clipboard) {
      try {
        await navigator.clipboard.writeText(links.mcpServer);
        setCopyStatus("URL copied.");
        return;
      } catch {
        // Continue with the selectable field if the browser blocks clipboard access.
      }
    }

    const field = mcpUrlField.current;
    if (!field) return;

    field.focus();
    field.select();

    if (document.execCommand("copy")) {
      button.focus();
      setCopyStatus("URL copied.");
    } else {
      setCopyStatus("URL selected. Copy it using your browser or keyboard.");
    }
  }

  return (
    <div className={styles.page}>
      <section className={styles.hero} aria-labelledby="agents-title">
        <div className={`container ${styles.heroGrid}`}>
          <div>
            <p className={styles.eyebrow}>Loungebird for Agents</p>
            <h1 id="agents-title" className={styles.title}>
              Lounge intelligence. Beyond the app.
            </h1>
            <p className={styles.lead}>
              Explore Loungebird in a whole new way. Connect AI assistants and custom agents to
              live lounge occupancy, intelligent forecasts and more with the Loungebird MCP server.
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
          <h2 id="integrations-title" className={styles.sectionTitle}>Connect your agent</h2>
          <p className={styles.intro}>
            Choose an integration or connect directly with the MCP server URL. Integration links are placeholders for now.
          </p>
          <ul className={styles.integrationGrid}>
            {integrations.map(({ provider, name, description, href, mark, darkMark }) => (
              <li key={provider}>
                <a
                  className={styles.integration}
                  data-provider={provider}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <div className={styles.integrationHeader}>
                    <picture className={styles.integrationMark}>
                      {darkMark && <source media="(prefers-color-scheme: dark)" srcSet={darkMark} />}
                      <img src={mark} width="26" height="26" alt="" />
                    </picture>
                    <h3>{name}</h3>
                    <span className={styles.integrationArrow} aria-hidden="true">↗</span>
                  </div>
                  <p>{description}</p>
                </a>
              </li>
            ))}
          </ul>
          <div className={styles.manualSetup}>
            <h3 id="mcp-url-title">MCP server URL</h3>
            <p>Paste this URL into your agent’s MCP server settings.</p>
            <div className={styles.urlRow}>
              <input
                aria-labelledby="mcp-url-title"
                className={styles.urlField}
                ref={mcpUrlField}
                type="url"
                value={links.mcpServer}
                readOnly
                spellCheck={false}
              />
              <button className={styles.copyButton} type="button" onClick={copyMcpUrl}>
                Copy URL
              </button>
            </div>
            <p className={styles.copyStatus} role="status">{copyStatus}</p>
          </div>
        </div>
      </section>
    </div>
  );
}
