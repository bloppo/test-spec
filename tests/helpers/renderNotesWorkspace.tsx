import { render } from '@testing-library/react';
import App from '../../src/App';
import { MockLocalStorage, replaceWindowLocalStorage } from './localStorage';

interface RenderNotesWorkspaceOptions {
  storage?: MockLocalStorage;
  route?: string;
}

export const renderNotesWorkspace = ({
  storage = new MockLocalStorage(),
  route = '/',
}: RenderNotesWorkspaceOptions = {}) => {
  replaceWindowLocalStorage(storage);
  window.history.pushState({}, 'Test route', route);

  return {
    storage,
    ...render(<App />),
  };
};
