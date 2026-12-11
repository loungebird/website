import { useEffect } from 'react';
import { motion } from 'framer-motion';
import styles from './LegalPage.module.css';

export default function Privacy() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className={styles.page}>
      <div className={styles.hero}>
        <motion.h1
          className={styles.title}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Privacy Policy
        </motion.h1>
      </div>

      <motion.div
        className={styles.content}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <div className={styles.container}>
          <p>
            Loungebird is operated by Merrick Sapsford, who is responsible for how Loungebird handles
            personal data. This policy covers the app, website, and MCP server.
          </p>

          <h2>Loungebird MCP Server</h2>
          <p>
            Loungebird’s Model Context Protocol (MCP) server works with clients such as ChatGPT and
            Claude. Your client can send a lounge ID and a date or time for an occupancy lookup. It
            can also send your airline membership tier and ticket cabin to check lounge eligibility.
            We use the tier and cabin for that request and return the result to your client.
            Some clients also attach information such as language, approximate location, or
            client-assigned identifiers. Our lookup tools ignore those additional fields.
          </p>
          <p>
            We cache shared lounge data briefly to answer repeat lookups. We also use technical logs
            to diagnose errors, keep the service available, and prevent abuse. These can include the
            connecting IP address, client type, request time and path, and the name and outcome of
            the tool. Our API logs can include lookup parameters such as a lounge ID or date range.
            Our hosting provider makes these logs available to us for 30 days.
          </p>
          <p>
            You can stop future requests by removing Loungebird from your MCP client. The client
            handles your conversation and its retention under its own privacy policy. You can
            contact us about records held by Loungebird using the email address below.
          </p>

          <h2>Loungebird App</h2>
          <p>
            The app authenticates automatically. Our API uses an app-generated installation
            identifier and a public authentication key to verify requests and manage sessions. If you
            enable features that use push notifications, we use a device delivery token to send
            updates through the platform’s notification service. We remove inactive authentication
            records and stale or invalid notification tokens. Autopilot uses your lounge and travel
            preferences to suggest lounges.
          </p>
          <p>
            Our analytics provider receives app usage events, selected airline programme, tier and
            cabin preferences, and a generated analytics identifier. Analytics can also include an
            approximate region derived from the connection. On supported devices, our diagnostics
            provider receives crash reports and performance data. We use this information to
            understand feature use and fix problems.
          </p>

          <h2>Website</h2>
          <p>
            Our website analytics provider uses information such as the page visited, referrer,
            browser or device type, and approximate region to measure site traffic. It uses a
            request-derived identifier to count visits and discards that identifier after 24 hours.
            We use the resulting statistics to understand how people use the site.
          </p>

          <h2>Support and Privacy Requests</h2>
          <p>
            If you email us, we use your email address and the information you send to respond and
            keep a record of the correspondence. Routine support correspondence is kept for 12
            months after the issue is closed. We may keep relevant correspondence longer while
            needed for an ongoing dispute or a legal obligation.
          </p>
          <p>
            You can ask about the data we hold or request access, correction, deletion, or restriction
            by emailing{' '}
            <a href="mailto:info@loungebird.app">info@loungebird.app</a>.
            Where applicable, you can also object to processing based on legitimate interests or
            ask for a portable copy of your data. You can complain to your local data protection
            authority, such as the{' '}
            <a href="https://ico.org.uk/make-a-complaint/" target="_blank" rel="noopener noreferrer">
              Information Commissioner’s Office
            </a>{' '}
            in the UK.
          </p>

          <h2>Processing and Disclosure</h2>
          <p>
            Where UK or EU data protection law applies, we rely on our legitimate interests in
            operating and securing the MCP server and app API and responding to support requests.
            We may keep or disclose relevant information to meet a legal obligation or protect our
            legal rights.
          </p>
          <p>
            Our MCP server and API run in the Netherlands. Hosting, analytics, diagnostics, and
            email providers may process information in other countries, including the United States.
            For restricted transfers covered by our hosting agreement, the provider’s terms use
            standard contractual clauses and the UK Addendum where applicable. You can email us for
            details or to request a copy of the relevant safeguards.
          </p>

          <h2>Children’s Privacy</h2>
          <p>
            Loungebird is intended for a general audience. If you believe a child under 13 has sent
            us personal information, please contact us so we can address it.
          </p>
        </div>
      </motion.div>
    </div>
  );
}
