import { useQuery } from "@tanstack/react-query";
import { MOCK_TRACKS } from "@/lib/mockData";
import type { Track } from "@/lib/types";

export function useTracks() {
  return useQuery({
    queryKey: ["tracks"],
    queryFn: async (): Promise<Track[]> => {
      // Static site - return mock data
      return Promise.resolve(MOCK_TRACKS);
    },
  });
}

export function useTrack(id: number) {
  return useQuery({
    queryKey: ["track", id],
    queryFn: async (): Promise<Track | null> => {
      // Static site - find track by id
      const track = MOCK_TRACKS.find(t => t.id === id);
      return Promise.resolve(track || null);
    },
  });
}
