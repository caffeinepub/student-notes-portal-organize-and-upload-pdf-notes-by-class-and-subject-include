import { useCallback } from 'react';
import { useGetAllClasses, useCreateClass } from '../../hooks/useQueries';

export function useEnsureDefaultClasses() {
  const { data: classes } = useGetAllClasses();
  const createClass = useCreateClass();

  const ensureClass11Exists = useCallback(() => {
    if (classes && !classes.includes('Class 11')) {
      createClass.mutate('Class 11');
    }
  }, [classes, createClass]);

  return { ensureClass11Exists };
}
