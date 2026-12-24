import {
  BellRing, CalendarCheck, CalendarClock, CalendarX2, Clock3, Headphones,
  MessageCircle, Phone, PhoneMissed, ReceiptText, RefreshCcw, UserRoundCheck, Users,
  type LucideIcon,
} from "lucide-react";
import type { RevenueCalculatorCopy } from "@/components/RevenueLossSection";

interface Capability {
  icon: LucideIcon;
  title: string;
  description: string;
}

interface Platform {
  name: string;
  detail: string;
  source: string;
}

interface IndustrySolution {
  hero: { heading: string; description: string };
  calculator: RevenueCalculatorCopy;
  capabilityHeading: string;
  capabilities: Capability[];
  scope: string;
  integrations: { heading: string; description: string; platforms: Platform[] };
  support: {
    heading: string;
    image: { src: string; alt: string };
    points: { title: string; description: string }[];
  };
  faqHeading: string;
  faqs: { question: string; answer: string }[];
  final: { heading: string; description: string };
}

export const industrySolutions = {
  dentists: {
    hero: {
      heading: "Keep your patients booked, even when your reception is busy.",
      description: "An AI receptionist that handles patient enquiries, manages appointments and follows up with patients while your dental team focuses on delivering care.",
    },
    calculator: {
      heading: "How many appointments is your dental practice missing out on?",
      calculatorHeading: "Estimate missed dental appointment revenue",
      problems: [
        { icon: PhoneMissed, title: "Missed new patient enquiries", description: "A caller looking for a new dentist may try another practice if no one answers." },
        { icon: Clock3, title: "Calls outside opening hours", description: "Offer a way to book when patients call after work or on weekends." },
        { icon: CalendarX2, title: "Cancellations and empty treatment slots", description: "A short-notice cancellation can leave chair time unfilled." },
        { icon: RefreshCcw, title: "Overdue routine check-ups", description: "Patients may miss their next check-up when recalls build up." },
        { icon: MessageCircle, title: "Repetitive reception enquiries", description: "Questions about hours, fees and appointments compete with patients at the desk." },
      ],
      labels: {
        averageRevenue: "Average revenue per dental appointment",
        missedCalls: "Unanswered patient calls per month",
        conversionRate: "Estimated call-to-booking rate",
        unfilledAppointments: "Unfilled dental appointment slots per month",
      },
      breakdownLabels: ["Unanswered patient calls", "Unfilled dental slots"],
    },
    capabilityHeading: "What your dental receptionist can handle",
    capabilities: [
      { icon: Phone, title: "24/7 call answering", description: "Answer routine calls during opening hours, after closing and when reception is busy." },
      { icon: UserRoundCheck, title: "New and returning patients", description: "Follow the right intake process and look up existing patients where supported." },
      { icon: CalendarCheck, title: "Booking and changes", description: "Book, reschedule or cancel appointments where your software allows it." },
      { icon: Users, title: "Dentist and hygienist schedules", description: "Check agreed calendars for specific providers when available." },
      { icon: CalendarClock, title: "Appointment types and durations", description: "Apply the booking rules you set for check-ups, cleans and other visits." },
      { icon: ReceiptText, title: "Treatment, fee and payment enquiries", description: "Share practice-approved service information, fees and accepted payment options." },
      { icon: BellRing, title: "Reminders and confirmations", description: "Send appointment reminders and confirm bookings through configured channels." },
      { icon: RefreshCcw, title: "Patient recalls", description: "Follow up with eligible patients overdue for routine visits using practice-approved messaging." },
      { icon: Headphones, title: "Urgent and clinical handover", description: "Route urgent or clinical enquiries to your practice team according to your instructions." },
    ],
    scope: "Elis handles administrative enquiries and booking. Diagnosis and clinical advice stay with qualified healthcare professionals.",
    integrations: {
      heading: "Keep the dental software you already use.",
      description: "We integrate with the dental platforms below. During setup, we configure the appointment and patient workflows available through your software edition and account permissions.",
      platforms: [
        { name: "EXACT", detail: "Add your EXACT Online Booking link to patient conversations so callers can book through your existing system.", source: "https://help.softwareofexcellence.com/hc/en-gb/articles/5014134512276-Online-Booking-website-integration" },
        { name: "Dentally", detail: "Connect appointment workflows through Dentally’s API using the permissions approved for your practice.", source: "https://docs.api.dentally.com/docs/apis/nexgen/appointments/create-appointment" },
        { name: "Dental4Windows", detail: "Connect to your existing eAppointments workflow. Available actions vary by Dental4Windows edition and account access.", source: "https://centaursoftware.com.au/solutions/dental-practice-management/dental4windows/" },
        { name: "Core Practice", detail: "Connect Core Practice workflows through its authorised API access.", source: "https://corepractice.com.au/developer-platform-terms" },
      ],
    },
    support: {
      heading: "Give your reception team room to focus.",
      image: { src: "/images/industries/dental-reception.webp", alt: "Illustrative dental reception with a staff member at the front desk" },
      points: [
        { title: "Choose when calls are covered", description: "Start with after-hours calls or use overflow when reception is already on the phone." },
        { title: "Follow your appointment rules", description: "Set which appointments can be booked, the time they need and when your team should take over." },
        { title: "Keep clinical questions with your team", description: "Route clinical and urgent calls using the handover instructions your practice approves." },
        { title: "Keep your practice number where supported", description: "Use call forwarding or connect your existing phone system where compatible." },
      ],
    },
    faqHeading: "Questions from dental practices",
    faqs: [
      { question: "Can it distinguish between new and existing patients?", answer: "It can ask whether the caller has visited before and, where authorised patient lookup is available, match an existing record. If it cannot verify a match, it can pass the request to reception." },
      { question: "Can patients book with specific dentists or hygienists?", answer: "Yes, where your software exposes the relevant calendars. Your practice decides which clinicians can be booked for each appointment type." },
      { question: "Can it handle different treatments and appointment durations?", answer: "It can apply your approved rules for visit types, durations and eligible providers. Visits that require clinical assessment go to your team." },
      { question: "Can it follow up with patients overdue for check-ups?", answer: "Where your software and contact permissions allow, it can send approved recall messages to eligible patients and help them rebook." },
      { question: "Can it answer treatment pricing enquiries?", answer: "It can share the fees, ranges and payment policies you approve. Personal quotes or questions about which treatment a patient needs go to your team." },
      { question: "What happens when a patient reports an urgent dental problem?", answer: "The receptionist follows your practice’s urgent-call routing instructions, such as transferring the call or flagging it for staff follow-up. Clinical assessment stays with qualified professionals." },
      { question: "Can it integrate with my existing dental software?", answer: "We support EXACT, Dentally, Dental4Windows and Core Practice. The booking actions we configure depend on your plan and account permissions. Elis can also share your booking link or capture a request for your team." },
      { question: "Does it replace my receptionist?", answer: "It can work alongside your team, covering routine requests or answering when reception is busy or closed. Staff stay in control of exceptions and handovers." },
      { question: "How is patient information handled?", answer: "Before launch, we agree with your practice what information is needed, which systems receive it, who can access it and how long it is kept. We review your privacy and data-handling requirements during setup." },
      { question: "How much does it cost?", answer: "We quote based on call volume, channels, locations and the software access and workflows your practice needs. Bring your approximate call volume and software name to the demo." },
    ],
    final: {
      heading: "Give your patients a way to book, even when your reception is closed.",
      description: "Bring your practice software and booking rules to the demo. We’ll walk through how Elis could handle your calls.",
    },
  },
  spas: {
    hero: {
      heading: "Turn more enquiries into booked treatments.",
      description: "An AI receptionist that answers calls and messages, schedules appointments and follows up with potential clients, even when your team is busy with treatments.",
    },
    calculator: {
      heading: "How many potential bookings are slipping away?",
      calculatorHeading: "Estimate missed treatment revenue",
      problems: [
        { icon: PhoneMissed, title: "Enquiries during treatments", description: "Calls can go unanswered when everyone is with a client." },
        { icon: MessageCircle, title: "Unanswered Instagram and WhatsApp messages", description: "Prospective clients may move on while waiting for a reply." },
        { icon: CalendarClock, title: "Enquiries that never turn into bookings", description: "Questions about price or availability need a clear next step." },
        { icon: CalendarX2, title: "Last-minute cancellations", description: "An empty treatment slot can be difficult to fill at short notice." },
        { icon: RefreshCcw, title: "Clients who haven’t returned", description: "Regular clients can fall out of their usual booking routine." },
      ],
      labels: {
        averageRevenue: "Average revenue per treatment",
        missedCalls: "Unanswered calls or messages per month",
        conversionRate: "Estimated enquiry-to-booking rate",
        unfilledAppointments: "Unfilled treatment slots per month",
      },
      breakdownLabels: ["Unanswered enquiries", "Unfilled treatment slots"],
    },
    capabilityHeading: "From first enquiry to repeat booking",
    capabilities: [
      { icon: Phone, title: "24/7 phone and messages", description: "Respond to routine enquiries on the channels you connect." },
      { icon: CalendarCheck, title: "Consultations and treatment bookings", description: "Schedule consultations or eligible treatments using your booking rules." },
      { icon: Users, title: "Staff and location availability", description: "Offer times across configured providers or locations where your booking system allows it." },
      { icon: CalendarX2, title: "Rescheduling and cancellations", description: "Handle changes according to your availability, cut-off times and cancellation policy." },
      { icon: ReceiptText, title: "Services, pricing and promotions", description: "Share the treatment descriptions, price ranges and offers you approve." },
      { icon: UserRoundCheck, title: "Lead qualification and follow-up", description: "Collect relevant booking preferences and follow up on enquiries that haven’t converted." },
      { icon: BellRing, title: "Appointment reminders", description: "Send reminders through configured channels using your agreed timing." },
      { icon: RefreshCcw, title: "Repeat bookings", description: "Invite eligible returning clients to rebook using your approved outreach rules." },
      { icon: Headphones, title: "Human handover", description: "Route sensitive conversations and medical aesthetics questions to your team." },
    ],
    scope: "Elis can arrange a consultation. Treatment suitability, risks and medical advice stay with your qualified team.",
    integrations: {
      heading: "Connect with your existing booking system.",
      description: "We integrate with the booking platforms below. We configure your available booking actions around your staff calendars, account permissions and workflow.",
      platforms: [
        { name: "Fresha", detail: "Use your Fresha booking link in client conversations. Fresha’s one-way Data Connector supports reporting workflows.", source: "https://www.fresha.com/en-GB/help-center/knowledge-base/reports/432-data-connector-overview" },
        { name: "Timely", detail: "Connect Timely to approved follow-up and client workflows through Zapier where your plan includes access.", source: "https://help.gettimely.com/hc/en-gb/articles/1500002512181-How-to-connect-Zapier-with-Timely" },
        { name: "Phorest", detail: "Connect your client workflows through the Phorest API using your account permissions.", source: "https://developer.phorest.com/docs/getting-started" },
        { name: "Mindbody", detail: "Mindbody offers a public API with live approval and business-level activation.", source: "https://developers.mindbodyonline.com/ui/documentation/public-api" },
        { name: "Zenoti", detail: "Zenoti documents booking and availability APIs. Organisation access is required.", source: "https://answers.zenoti.com/help/v2/zenoti-apis/book-services-using-apis.html" },
        { name: "Boulevard", detail: "Boulevard documents custom booking APIs for Enterprise customers.", source: "https://developers.joinblvd.com/getting-started/introduction?resourceId=guides" },
      ],
    },
    support: {
      heading: "Stay responsive while your team is with clients.",
      image: { src: "/images/industries/spa-reception.webp", alt: "Illustrative spa reception with a staff member at the counter" },
      points: [
        { title: "Cover busy periods and after hours", description: "Choose which calls and messages Elis handles when your team is unavailable." },
        { title: "Use your booking policies", description: "Apply your service durations, staff assignments, cancellation rules and deposit instructions." },
        { title: "Send the right requests to your team", description: "Route sensitive enquiries, complaints and medical aesthetics questions to a person." },
        { title: "Choose which channels to connect", description: "Start with the phone or messages your clients use most. Add channels as your accounts and setup allow." },
      ],
    },
    faqHeading: "Questions from beauty and med spa teams",
    faqs: [
      { question: "Can it reply to Instagram and WhatsApp enquiries?", answer: "It can respond through eligible accounts connected during setup. We review access, response rules and what can be sent across each channel." },
      { question: "Can clients book with a specific therapist or location?", answer: "Where your booking system exposes provider and location availability, clients can choose from the calendars you allow." },
      { question: "Can it book consultations and treatments of different lengths?", answer: "Yes, where your booking setup supports it. You decide which services require a consultation and which can be booked directly." },
      { question: "Can it share treatment prices, promotions or deposit rules?", answer: "It can share your approved pricing, active offers and booking policies. If a quote depends on an assessment, it can offer a consultation." },
      { question: "Can it follow up with clients who haven’t booked or returned?", answer: "It can follow up with eligible leads and returning clients using your approved messaging, timing and contact permissions." },
      { question: "What happens when someone asks if a treatment is right for them?", answer: "The receptionist can arrange a consultation or send the question to your team. A qualified professional handles suitability and clinical questions." },
      { question: "Can I keep my current booking software?", answer: "Yes. We support Fresha, Timely, Phorest, Mindbody, Zenoti and Boulevard. Depending on your account, we can use your booking link, connect booking actions or pass requests to staff." },
      { question: "How much does it cost?", answer: "We quote based on enquiry volume, channels, locations and your booking workflows. Share those details during the demo so we can scope the right setup." },
    ],
    final: {
      heading: "Give every treatment enquiry a next step.",
      description: "Bring your booking system and busiest channels to the demo. We’ll show how Elis could handle a typical enquiry for your business.",
    },
  },
} satisfies Record<"dentists" | "spas", IndustrySolution>;
