import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { Note } from '../backend';

export function useGetAllClasses() {
  const { actor, isFetching } = useActor();

  return useQuery<string[]>({
    queryKey: ['classes'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllSchoolClasses();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useCreateClass() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (className: string) => {
      if (!actor) throw new Error('Actor not initialized');
      await actor.createSchoolClass(className);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['classes'] });
    },
  });
}

export function useGetSubjects(className: string | null) {
  const { actor, isFetching } = useActor();

  return useQuery<string[]>({
    queryKey: ['subjects', className],
    queryFn: async () => {
      if (!actor || !className) return [];
      return actor.getSubjectsForSchoolClass(className);
    },
    enabled: !!actor && !isFetching && !!className,
  });
}

export function useAddSubject() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ className, subjectName }: { className: string; subjectName: string }) => {
      if (!actor) throw new Error('Actor not initialized');
      await actor.addSubject(className, subjectName);
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['subjects', variables.className] });
    },
  });
}

export function useGetNotes(className: string | null, subjectName: string | null) {
  const { actor, isFetching } = useActor();

  return useQuery<Note[]>({
    queryKey: ['notes', className, subjectName],
    queryFn: async () => {
      if (!actor || !className || !subjectName) return [];
      return actor.getLatestNotes(className, subjectName);
    },
    enabled: !!actor && !isFetching && !!className && !!subjectName,
  });
}

export function useAddNote() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      className,
      subjectName,
      noteId,
      noteName,
      file,
    }: {
      className: string;
      subjectName: string;
      noteId: string;
      noteName: string;
      file: any;
    }) => {
      if (!actor) throw new Error('Actor not initialized');
      await actor.addNote(className, subjectName, noteId, noteName, file);
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['notes', variables.className, variables.subjectName] });
    },
  });
}
