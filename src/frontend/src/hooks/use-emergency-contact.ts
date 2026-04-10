import { createActor } from "@/backend";
import type { EmergencyContact } from "@/types/emergency-contact";
import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

const CONTACT_QUERY_KEY = ["emergencyContact"] as const;

export function useEmergencyContact() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<EmergencyContact | null>({
    queryKey: CONTACT_QUERY_KEY,
    queryFn: async () => {
      if (!actor) return null;
      const result = await actor.getContact();
      return result ?? null;
    },
    enabled: !!actor && !isFetching,
  });
}

export function useSetEmergencyContact() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (contact: EmergencyContact) => {
      if (!actor) throw new Error("Actor not available");
      await actor.setContact(contact.phone, contact.email);
      return contact;
    },
    onSuccess: (contact) => {
      queryClient.setQueryData(CONTACT_QUERY_KEY, contact);
    },
  });
}

export function useSendAlert() {
  const { actor } = useActor(createActor);
  return useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error("Actor not available");
      return actor.sendAlert();
    },
  });
}
