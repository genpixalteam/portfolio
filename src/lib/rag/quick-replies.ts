import { company } from "@/data/company";

export interface FastPathReply {
  cacheStatus: "FAST-GREETING" | "FAST-CONTACT" | "FAST-EXIT";
  text: string;
}

/**
 * Handles trivial single-turn greetings, exit phrases, and direct contact lookups without embedding or LLM calls.
 */
export function getFastPathReply(query: string): FastPathReply | null {
  if (/^(hi|hello|hey|good\s+(morning|afternoon|evening)|namaste)[!.\s]*$/i.test(query)) {
    return {
      cacheStatus: "FAST-GREETING",
      text: "Hi! I'm GenPixel's AI assistant. Ask me about our **web development, SaaS/MVP, custom software, e-commerce**, or past case studies—or click **Book a Discovery Call** below to share your project idea.",
    };
  }

  if (/^(\/exit|\/quit|exit|quit|bye|goodbye)[!.\s]*$/i.test(query)) {
    return {
      cacheStatus: "FAST-EXIT",
      text: "Thanks for chatting with GenPixel! Whenever you're ready to start a project, feel free to reopen this chat or visit our [Contact Page](/contact).",
    };
  }

  if (
    /^\/contact[!.\s]*$/i.test(query) ||
    (query.length <= 120 &&
      /\b(email|phone|call|contact number|whatsapp|reach you)\b/i.test(query))
  ) {
    return {
      cacheStatus: "FAST-CONTACT",
      text: `You can reach the **${company.name}** engineering team directly:\n\n- **Email:** ${company.contact.email}\n- **Phone:** ${company.contact.phone}\n- **Contact Form:** [Go to Contact Page](/contact) or click **Book a Discovery Call** below.`,
    };
  }

  return null;
}
