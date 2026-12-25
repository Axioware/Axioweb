export interface PatientConversation {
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

export const alignLifeCaseStudyConversations: PatientConversation[] = [
  { ...missedVisitConversation, title: "Missed visit follow-up" },
  {
    title: "Reschedule two appointments",
    messages: [
      ["patient", "can I move both Monday and Tuesday to 5.45?"],
      ["ai", "Hi ███████, 5:45 PM on Tuesday ███████ is available, but unfortunately 5:45 PM on Monday ███████ is no longer open. On Monday we have 4:50 PM, 4:10 PM or 3:40 PM available. Would you like us to move your Tuesday appointment to 5:45 PM and your Monday appointment to one of these times? Please let us know which one suits you best."],
      ["patient", "Thanks\n4.50 Monday and 5.45 Tuesday please"],
      ["ai", "███████, your appointments have been rescheduled to Monday ███████ at 4:50 PM and Tuesday ███████ at 5:45 PM at AlignLife Chiropractic."],
    ],
    outcome: "Two appointments rescheduled.",
  },
  {
    title: "Cancel an appointment",
    messages: [
      ["patient", "I won't be able to make my appointment today"],
      ["ai", "Hi ███████, no problem. Would you like us to cancel your ███████ at 4:00 PM appointment, or move it to another day?"],
      ["patient", "Just cancel I will have to reschedule for after Christmas"],
      ["ai", "Hi ███████, your appointment on ███████ at 4:00 PM has been cancelled. Would you like me to check availability for another day that suits you better?"],
    ],
    outcome: "Cancelled, with an offer to rebook.",
  },
  {
    title: "Book an appointment",
    messages: [
      ["patient", "Hi. Can I do 8:30 tomorrow?\n███████"],
      ["ai", "Hi ███████, your appointment has been confirmed for ███████ at 8:30 AM at AlignLife Chiropractic. If you need to reschedule, please let us know or visit https://alignlifechiropractic.com.au."],
    ],
    outcome: "Booked for 8:30 AM.",
  },
];
