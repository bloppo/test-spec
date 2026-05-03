import { screen } from '@testing-library/react';
import { renderNotesWorkspace } from '../helpers/renderNotesWorkspace';

describe('Integration: Notes default route', () => {
  it('renders the Notes workspace on / by default', () => {
    renderNotesWorkspace({ route: '/' });

    expect(window.location.pathname).toBe('/');
    expect(screen.getByRole('button', { name: 'Save note' })).toBeVisible();
    expect(screen.getByLabelText('Title')).toBeInTheDocument();
  });
});

