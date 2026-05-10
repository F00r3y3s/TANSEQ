import { readFileSync } from "node:fs";
import { join } from "node:path";

import { describe, expect, it } from "vitest";

import {
  aiSuggestedPrompts,
  buildAiConversationTitle,
  buildAssistantPreviewReply,
  getAiConversationStatusMessage,
  guestAiSessionCookieName,
  normalizeAiAssistantSearchParams,
  normalizeAiPromptInput,
  validateAiPromptInput,
} from "@/lib/ai/conversations";

const migrationPath = join(
  process.cwd(),
  "supabase/migrations/20260406170000_t14_guest_ai_conversation_functions.sql",
);

describe("ai assistant helpers", () => {
  it("normalizes AI search params and prompt input into stable values", () => {
    expect(
      normalizeAiAssistantSearchParams({
        conversation: [" convo-1 ", "convo-2"],
        prompt:
          "  University research data sharing between UAE institutions?  ",
        status: " thread_created ",
      }),
    ).toEqual({
      conversationId: "convo-1",
      prompt:
        "University research data sharing between UAE institutions?",
      status: "thread_created",
    });

    expect(
      normalizeAiPromptInput({
        conversationId: " convo-1 ",
        prompt:
          "  Show me public school absenteeism issues and intervention patterns.  ",
      }),
    ).toEqual({
      conversationId: "convo-1",
      prompt:
        "Show me public school absenteeism issues and intervention patterns.",
    });
  });

  it("requires a substantial AI prompt and derives compact conversation titles", () => {
    expect(
      validateAiPromptInput({
        conversationId: "",
        prompt: "Too short",
      }),
    ).toEqual({
      fieldErrors: {
        prompt: "Write a question with at least 16 characters.",
      },
      formError: "Enter a clearer discovery question before sending it to the AI assistant.",
    });

    expect(
      buildAiConversationTitle(
        "How can universities improve research data sharing without exposing sensitive student or project identity?",
      ),
    ).toBe("How can universities improve research data sharing...");
  });

  it("builds preview-mode assistant replies without pretending retrieval is finished", () => {
    const publicSchoolsReply = buildAssistantPreviewReply({
      isSignedIn: false,
      prompt: "Absenteeism prediction tools for public primary schools?",
    });
    const universityReply = buildAssistantPreviewReply({
      isSignedIn: true,
      prompt: "Shared research data governance between UAE universities?",
    });

    expect(publicSchoolsReply).toContain("Public Schools");
    expect(publicSchoolsReply).toContain("/solutions");
    expect(publicSchoolsReply).toContain("preview mode");
    expect(universityReply).toContain("Universities");
    expect(universityReply).toContain("saved to your signed-in continuity thread");
  });

  it("locks suggested prompts, guest cookie name, and user-facing status copy", () => {
    expect(guestAiSessionCookieName).toBe("tanseq_ai_guest_session");
    expect(aiSuggestedPrompts).toHaveLength(6);
    expect(getAiConversationStatusMessage("thread_created")).toContain("Conversation started");
    expect(getAiConversationStatusMessage("message_sent")).toContain("Reply saved");
  });

  it("materializes the guest AI conversation migration", () => {
    const migrationSql = readFileSync(migrationPath, "utf8");

    expect(migrationSql).toContain("create or replace function public.list_guest_ai_conversations(");
    expect(migrationSql).toContain("create or replace function public.list_guest_ai_messages(");
    expect(migrationSql).toContain("create or replace function public.submit_guest_ai_turn(");
    expect(migrationSql).toContain("guest_session_key = target_guest_session_key");
    expect(migrationSql).toContain("access_scope = 'public'");
    expect(migrationSql).toContain("grant execute on function public.submit_guest_ai_turn");
  });
});
