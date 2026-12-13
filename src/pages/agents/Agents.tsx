import { useEffect, useRef, useState } from "react";
import { links } from "../../config/links";
import styles from "./Agents.module.css";

const integrations = [
  {
    provider: "chatgpt",
    name: "ChatGPT",
    description: "Bring real-time lounge insights into your everyday conversations and travel planning. Powered by OpenAI.",
    href: "https://example.com/?integration=chatgpt",
    mark: "/images/integrations/openai-blossom.svg",
    darkMark: "/images/integrations/openai-blossom-dark.svg",
  },
  {
    provider: "claude",
    name: "Claude",
    description: "Explore lounge insights, compare occupancy and make more informed travel decisions. Powered by Anthropic.",
    href: "https://claude.ai/directory/loungebird",
    mark: "/images/integrations/claude-spark.svg",
  },
];

const copySuccess = "URL copied";

export default function Agents() {
  const mcpUrlText = useRef<HTMLElement>(null);
  const copyResetTimer = useRef<number | undefined>(undefined);
  const [copyStatus, setCopyStatus] = useState("");
  const urlCopied = copyStatus === copySuccess;

  useEffect(() => {
    window.scrollTo(0, 0);
    const previousTitle = document.title;
    document.title = "Loungebird for Agents";

    return () => {
      window.clearTimeout(copyResetTimer.current);
      document.title = previousTitle;
    };
  }, []);

  function showCopyStatus(status: string) {
    window.clearTimeout(copyResetTimer.current);
    setCopyStatus(status);

    if (status === copySuccess) {
      copyResetTimer.current = window.setTimeout(() => setCopyStatus(""), 2000);
    }
  }

  async function copyMcpUrl() {
    if (navigator.clipboard) {
      try {
        await navigator.clipboard.writeText(links.mcpServer);
        showCopyStatus(copySuccess);
        return;
      } catch {
        // Fall back to copying the selected text on the HTTP preview.
      }
    }

    const urlText = mcpUrlText.current;
    const selection = window.getSelection();
    if (!urlText || !selection) {
      showCopyStatus("Copy the URL manually.");
      return;
    }

    const range = document.createRange();
    range.selectNodeContents(urlText);
    selection.removeAllRanges();
    selection.addRange(range);

    if (document.execCommand?.("copy")) {
      selection.removeAllRanges();
      showCopyStatus(copySuccess);
    } else {
      showCopyStatus("URL selected. Copy it using your browser or keyboard.");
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
          <div className={styles.setupPanel}>
            <h2 id="integrations-title" className={styles.sectionTitle}>Make the connection.</h2>
            <p className={styles.intro}>
              Bring Loungebird to your favourite AI assistant, or connect directly to your own tools and agents with MCP.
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
                        <img src={mark} width="32" height="32" alt="" />
                      </picture>
                      <h3>{name}</h3>
                    </div>
                    <p>{description}</p>
                  </a>
                </li>
              ))}
            </ul>
            <div className={styles.manualSetup}>
              <h3>Building something of your own?</h3>
              <p>Connect any compatible agent or application using the Loungebird MCP server.</p>
              <button
                aria-label={`Copy ${links.mcpServer}`}
                className={styles.urlBox}
                data-copied={urlCopied}
                type="button"
                onClick={copyMcpUrl}
              >
                <code ref={mcpUrlText}>{links.mcpServer}</code>
                <span className={styles.copyIcon} aria-hidden="true" />
                <span className={styles.copyConfirmation} aria-hidden="true">✓ {copySuccess}</span>
              </button>
              <p className={urlCopied ? styles.copyStatusHidden : styles.copyStatus} role="status">
                {copyStatus}
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
