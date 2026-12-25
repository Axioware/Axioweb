import { missedVisitConversation } from "@/data/alignLifeConversations";
import ConversationTranscript from "./ConversationTranscript";

export default function MissedVisitTranscript() {
  return <ConversationTranscript conversation={{ ...missedVisitConversation, title: "Missed visit follow-up" }} dark />;
}
