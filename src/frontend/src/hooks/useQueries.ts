import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import { useInternetIdentity } from './useInternetIdentity';

// Notes Queries
export function useNotes() {
  const { actor, isFetching: actorFetching } = useActor();
  const { identity } = useInternetIdentity();
  const isAnonymous = !identity || identity.getPrincipal().isAnonymous();
  const queryClient = useQueryClient();

  const notesQuery = useQuery({
    queryKey: ['notes', isAnonymous],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getNotes(isAnonymous);
    },
    enabled: !!actor && !actorFetching,
  });

  const createNoteMutation = useMutation({
    mutationFn: async ({ title, body }: { title: string; body: string }) => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.createNote(title, body);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['notes'] });
    },
  });

  const updateNoteMutation = useMutation({
    mutationFn: async ({ title, body }: { title: string; body: string }) => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.updateNote(title, body);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['notes'] });
    },
  });

  const deleteNoteMutation = useMutation({
    mutationFn: async (title: string) => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.deleteNote(title);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['notes'] });
    },
  });

  return {
    notes: notesQuery.data || [],
    isLoading: notesQuery.isLoading,
    createNote: createNoteMutation.mutateAsync,
    updateNote: updateNoteMutation.mutateAsync,
    deleteNote: deleteNoteMutation.mutateAsync,
    isCreating: createNoteMutation.isPending,
    isUpdating: updateNoteMutation.isPending,
    isDeleting: deleteNoteMutation.isPending,
  };
}

// Tracker Queries
export function useTracker() {
  const { actor, isFetching: actorFetching } = useActor();
  const { identity } = useInternetIdentity();
  const isAnonymous = !identity || identity.getPrincipal().isAnonymous();
  const queryClient = useQueryClient();

  // Get tracker list from localStorage
  const getTrackerList = (): Array<{ name: string; description: string }> => {
    const key = `trackers_${isAnonymous ? 'anonymous' : identity?.getPrincipal().toString()}`;
    const stored = localStorage.getItem(key);
    return stored ? JSON.parse(stored) : [];
  };

  const saveTrackerList = (trackers: Array<{ name: string; description: string }>) => {
    const key = `trackers_${isAnonymous ? 'anonymous' : identity?.getPrincipal().toString()}`;
    localStorage.setItem(key, JSON.stringify(trackers));
  };

  const createTrackerMutation = useMutation({
    mutationFn: async ({ name, description }: { name: string; description: string }) => {
      if (!actor) throw new Error('Actor not initialized');
      await actor.createTracker(name, description);
      const trackers = getTrackerList();
      trackers.push({ name, description });
      saveTrackerList(trackers);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['trackers'] });
    },
  });

  const checkInMutation = useMutation({
    mutationFn: async ({ trackerName, checked }: { trackerName: string; checked: boolean }) => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.checkIn(trackerName, checked);
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['tracker-history', variables.trackerName] });
    },
  });

  const useTrackerHistory = (trackerName: string) => {
    return useQuery({
      queryKey: ['tracker-history', trackerName, isAnonymous],
      queryFn: async () => {
        if (!actor) return [];
        return actor.getTrackerHistory(trackerName, isAnonymous);
      },
      enabled: !!actor && !actorFetching && !!trackerName,
    });
  };

  return {
    trackers: getTrackerList(),
    createTracker: createTrackerMutation.mutateAsync,
    checkIn: checkInMutation.mutateAsync,
    useTrackerHistory,
    isCreating: createTrackerMutation.isPending,
    isCheckingIn: checkInMutation.isPending,
  };
}
