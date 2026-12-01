import { useState } from 'react';

export default function CookieNotice() {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  return (
    <section className="cookie-notice" aria-label="Cookie preferences">
      <p>
        <strong>We use cookies.</strong> The strictly necessary ones keep you signed in. We’d also like to set anonymous analytics cookies so we can see which features get used and which break. You can change your choice any time on the <a href="https://app.ampliflow.in/cookies">Cookies page</a>.
      </p>
      <div className="cookie-actions">
        <button className="button button-secondary" type="button" onClick={() => setVisible(false)}>Only essential</button>
        <button className="button button-primary" type="button" onClick={() => setVisible(false)}>Accept all</button>
      </div>
    </section>
  );
}
