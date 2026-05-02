import type { StorageLike } from '../../src/features/notes/storage/localNotesStorage';

export class MockLocalStorage implements StorageLike {
  private store = new Map<string, string>();
  private failures = {
    getItem: false,
    setItem: false,
    removeItem: false,
  };

  getItem(key: string) {
    if (this.failures.getItem) {
      throw new Error('getItem failed');
    }

    return this.store.get(key) ?? null;
  }

  setItem(key: string, value: string) {
    if (this.failures.setItem) {
      throw new Error('setItem failed');
    }

    this.store.set(key, value);
  }

  removeItem(key: string) {
    if (this.failures.removeItem) {
      throw new Error('removeItem failed');
    }

    this.store.delete(key);
  }

  clear() {
    this.store.clear();
  }

  setFailure(method: 'getItem' | 'setItem' | 'removeItem', enabled: boolean) {
    this.failures[method] = enabled;
  }

  raw(key: string) {
    return this.store.get(key) ?? null;
  }
}

export const replaceWindowLocalStorage = (storage: StorageLike) => {
  Object.defineProperty(window, 'localStorage', {
    value: storage,
    configurable: true,
    writable: true,
  });
};
