export const dynamic = "force-dynamic";

import createApp from "@genkit-ai/next";
import { ai } from "@/ai/genkit";

/**
 * Handler d'API Genkit pour Next.js.
 * Permet l'interaction avec les flows Genkit depuis le client ou l'interface de développement.
 */
const handler = createApp(ai);

export { handler as GET, handler as POST };
