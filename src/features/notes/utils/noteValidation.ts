export const TITLE_REQUIRED_MESSAGE = 'A title is required.';

export const trimNoteTitle = (title: string) => title.trim();

export const validateNoteTitle = (title: string) => {
  if (trimNoteTitle(title).length === 0) {
    return TITLE_REQUIRED_MESSAGE;
  }

  return null;
};
