import { useMutation } from "@tanstack/react-query";
import { api, type InsertContactMessage } from "@shared/routes";
import { useToast } from "@/hooks/use-toast";

export function useContact() {
  const { toast } = useToast();

  const mutation = useMutation({
    mutationFn: async (data: InsertContactMessage) => {
      // The schema is InsertContactMessage, which maps to the Zod schema
      const res = await fetch(api.contact.submit.path, {
        method: api.contact.submit.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.message || "Failed to send message");
      }

      return await res.json();
    },
    onSuccess: () => {
      toast({
        title: "Message Sent!",
        description: "We will get back to you shortly.",
        variant: "default",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  return { submitMessage: mutation.mutate, isPending: mutation.isPending };
}
