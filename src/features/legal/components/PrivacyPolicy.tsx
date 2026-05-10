import { getCachedContentSync } from '../utils/contentLoader';

export const PrivacyPolicy = () => {
  const content = getCachedContentSync('privacy');

  return (
    <div className="legal-page legal-page--privacy">
      <h1>Privacy Policy</h1>
      <div className="legal-page__content">
        <pre>{content.html}</pre>
      </div>
    </div>
  );
};

