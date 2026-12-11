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
          <h2>Loungebird MCP Server</h2>
          <p>
            Loungebird’s Model Context Protocol (MCP) server works with compatible clients such as
            ChatGPT and Claude. You can connect without a Loungebird account. When your client calls
            a Loungebird tool, it sends lookup details such as an airport code, a lounge ID, or a date
            and time. We use these details to look up lounge information and return it to your client.
            Operational logs are the records we keep for these requests.
          </p>
          <p>
            Our hosting provider records technical request logs, which can include the connecting IP
            address, request time, and path. We use these logs to operate the service, diagnose
            problems, and prevent abuse. These logs have a 30-day retention window.
          </p>
          <p>You can stop future requests by removing Loungebird from your MCP client.</p>

          <h2>Loungebird App</h2>
          <p>
            The app sends usage statistics, such as which features are used, to our analytics
            provider. It also sends crash reports and performance diagnostics on supported devices
            to our diagnostics provider. We use this data to improve the app and fix crashes. These
            reports are collected without linking them to your name or email address.
          </p>

          <h2>Website</h2>
          <p>
            Our website uses cookieless analytics to measure visits and page views and understand
            how people use the site.
          </p>

          <h2>Support and Privacy Requests</h2>
          <p>
            If you email us, we use your email address and the information you send to respond and
            keep a record of the correspondence. You can ask about the data we hold or request
            access, correction, or deletion by emailing{' '}
            <a href="mailto:info@loungebird.app">info@loungebird.app</a>.
          </p>

          <h2>Processing and Disclosure</h2>
          <p>
            Our service providers may process request logs, website and app analytics, diagnostics,
            and support correspondence outside your country. We may also disclose that information
            where required by law or to protect our legal rights.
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
