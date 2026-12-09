import { useEffect, useState } from 'react';
import {
  getPwaState,
  promptPwaInstall,
  subscribePwaState,
} from '../services/pwaInstall';

export function usePwaInstall() {
  const [state, setState] = useState(getPwaState);

  useEffect(() => {
    return subscribePwaState(setState);
  }, []);

  return {
    ...state,
    install: promptPwaInstall,
  };
}
