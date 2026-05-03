import { render } from '@testing-library/react';
import App from '../../src/App';
import { MockLocalStorage, replaceWindowLocalStorage } from './localStorage';

export const renderNotesWorkspace = (storage = new MockLocalStorage()) => {
  replaceWindowLocalStorage(storage);

  return {
    storage,
    ...render(<App />),
  };
};

