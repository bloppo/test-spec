import { getCachedContentSync } from '../utils/contentLoader';

export const TermsOfService = () => {
  const content = getCachedContentSync('tos');

  return (
    <div className="legal-page legal-page--tos">
      <h1>Terms of Service</h1>
      <div className="legal-page__content">
        <pre>{content.html}</pre>
      </div>
    </div>
  );
};

