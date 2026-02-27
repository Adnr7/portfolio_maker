import { useEffect, useRef } from 'react';
import { useDebounce } from './useDebounce';
import toast from 'react-hot-toast';

export const useAutoSave = (data, saveFn, delay = 2000) => {
  const debouncedData = useDebounce(data, delay);
  const isFirstRun = useRef(true);

  useEffect(() => {
    if (isFirstRun.current) {
      isFirstRun.current = false;
      return;
    }

    const save = async () => {
      try {
        await saveFn(debouncedData);
        toast.success('Auto-saved', { duration: 1000, position: 'bottom-right' });
      } catch (error) {
        console.error('Auto-save failed:', error);
      }
    };

    save();
  }, [debouncedData, saveFn]);
};
