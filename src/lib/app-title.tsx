import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';
import { getAppTitle } from './data-access-app';

// Fallback used before the fetch resolves and if it fails, so there is no
// empty-title flash and the app degrades gracefully when the backend is down.
const DEFAULT_TITLE = 'PolyShopping';

const AppTitleContext = createContext<string>(DEFAULT_TITLE);

export function AppTitleProvider({ children }: { children: ReactNode }) {
  const [title, setTitle] = useState(DEFAULT_TITLE);

  useEffect(() => {
    let active = true;
    getAppTitle()
      .then((value) => {
        if (active) setTitle(value);
      })
      .catch(() => {
        // keep the fallback title
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    document.title = title;
  }, [title]);

  return (
    <AppTitleContext.Provider value={title}>
      {children}
    </AppTitleContext.Provider>
  );
}

export function useAppTitle(): string {
  return useContext(AppTitleContext);
}
