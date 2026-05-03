import { useEffect, useState } from 'react';
import { getCachedContent } from '../utils/contentLoader';

interface ContentState {
  loaded: boolean;
  error: Error | null;
  html: string;
}

export const PrivacyPolicy = () => {
  const [content, setContent] = useState<ContentState>({
    loaded: false,
    error: null,
    html: '',
  });

  useEffect(() => {
    const loadContent = async () => {
      try {
        const data = await getCachedContent('privacy');
        setContent({
          loaded: true,
          error: null,
          html: data.html,
        });
      } catch (error) {
        setContent({
          loaded: true,
          error: error as Error,
          html: '',
        });
      }
    };

    loadContent();
  }, []);

  if (content.error && !content.loaded) {
    return (
      <div className="legal-page legal-page--privacy">
        <h1>Privacy Policy</h1>
        <div className="legal-page__error">
          <p>Error loading content. Please try again later.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="legal-page legal-page--privacy">
      <h1>Privacy Policy</h1>
      <div className="legal-page__content">
        <pre>{content.html}</pre>
      </div>
    </div>
  );
};

