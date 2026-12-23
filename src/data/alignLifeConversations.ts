interface PatientConversation {
  title: string;
  messages: [sender: "patient" | "ai", text: string][];
  outcome: string;
}

// Keep only approved, redacted excerpts in this file.
export const missedVisitConversation: PatientConversation = {
  title: "Missed visit",
  messages: [
    ["patient", "I'm so sorry I missed my appointment, when do you guys close down and re-open?"],
    ["ai", "Hi ███████, no need to apologise! Today we're open until 11:30 AM this morning, then reopen at 3:30 PM and close at 6:00 PM. Would you like to rebook your missed appointment today? If so, what time would suit you best?"],
    ["patient", "Can I rebook for 3:30 this afternoon?"],
    ["ai", "Unfortunately 3:30 PM today is booked out. We have 3:50 PM, 4:20 PM or 4:50 PM available today, ███████. Which time suits you best?"],
    ["patient", "3:50 will be fine"],
    ["ai", "No worries at all! Your appointment has been confirmed for today, ███████ at 3:50 PM at AlignLife Chiropractic. If you need to reschedule, please let us know or visit https://alignlifechiropractic.com.au."],
  ],
  outcome: "Rebooked for 3:50 PM.",
};
