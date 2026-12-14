import "server-only";
import { createDeckService } from "./deck-service";
import { createSupabaseStorage } from "./supabase-storage";

// The deck service wired to Supabase. Server code only.
export function deckService() {
  return createDeckService(createSupabaseStorage());
}
