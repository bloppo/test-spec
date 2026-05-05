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

  const rendered = render(<App />);

  return {
    storage,
    rerenderAtRoute: (nextRoute = window.location.pathname) => {
      window.history.pushState({}, 'Test route', nextRoute);
      rendered.rerender(<App />);
    },
    ...rendered,
  };
};
