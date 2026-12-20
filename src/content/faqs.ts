import type { Faq } from "@/components/ui/FaqList";
import { site } from "@/config/site";

export interface FaqCategory {
  name: string;
  faqs: Faq[];
}

export const faqCategories: FaqCategory[] = [
  {
    name: "Booking & Doorstep Service",
    faqs: [
      {
        q: "How do I book an iPhone repair with WeFixers in Dubai?",
        a: `You can book in under 60 seconds three ways: tap "Book Now" on this site, message us on WhatsApp at ${site.phone.display}, or call the same number. Tell us your iPhone model and the issue, pick a time, and a trained technician arrives at your home or office. You get a free written quote before any work begins.`,
      },
      {
        q: "Do you really come to my location, or do I have to visit a shop?",
        a: `We come to you. WeFixers runs HEPA-filtered mobile laboratory vans that perform the full repair at your doorstep in about 20–30 minutes. If you prefer, we also offer free courier pickup-and-delivery (under 2 hours) or a walk-in at our JBR lab at ${site.address.street}.`,
      },
      {
        q: "How fast can a technician reach me?",
        a: "In most of Dubai we reach you the same day, often within 20–45 minutes in central areas like Dubai Marina, JBR, Downtown, Business Bay and Palm Jumeirah. Book earlier in the day for the fastest slots.",
      },
      {
        q: "Is there a call-out or travel fee?",
        a: "No. Doorstep travel and the on-site call-out are completely free anywhere we serve in Dubai. You only pay for the repair itself, quoted up-front with no hidden charges.",
      },
    ],
  },
  {
    name: "Pricing & Payment",
    faqs: [
      {
        q: "How much does an iPhone repair cost in Dubai?",
        a: "Pricing depends on the exact model, part, and tier you choose (Genuine OEM, Refurbished, or Soft OLED), so we quote every repair on request rather than publishing a fixed price list. Call or WhatsApp us with your model for an instant, no-obligation quote after a free diagnostic, with no hidden fees.",
      },
      {
        q: "Is the diagnostic free?",
        a: "Yes. Our 34-point diagnostic is completely free with a guarantee — even if you choose not to proceed, you pay nothing for the inspection and quote.",
      },
      {
        q: "What payment methods do you accept?",
        a: "We accept cash, all major credit and debit cards, Apple Pay and bank transfer. You pay only after the repair is complete and you have tested the device.",
      },
      {
        q: "Why are your prices different from a cheap kiosk?",
        a: "Because the parts and process are different. We use genuine and genuine-grade components, professional EPROM pairing, dust-free cleanroom conditions and high quality screens — not rigid LCD copies fitted on a counter. We are transparent about every tier so you can choose your budget knowingly.",
      },
    ],
  },
  {
    name: "Screen Replacement",
    faqs: [
      {
        q: "Will I lose TrueTone after an iPhone screen replacement?",
        a: "No — not with WeFixers. We use professional EPROM/JC-ID programmers to copy the original display's cryptographic serial onto the new screen, so TrueTone, auto-brightness and the factory calibration are fully preserved. Most kiosks cannot do this, which is why their replacements lose TrueTone.",
      },
      {
        q: "Can you replace just the cracked glass if the display still works?",
        a: "Yes. If the OLED shows perfect colours with no lines, we perform a glass-only refurbishment: the shattered top glass is delaminated and a new layer is fused onto your original Apple panel under vacuum with LOCA adhesive. This keeps your genuine display and saves up to 30–40%.",
      },
      {
        q: 'Do you fix the green or white "screen of death" on iPhone 13 Pro / Pro Max?',
        a: "Yes. The green/white screen on the 13 Pro and Pro Max is usually a display flex/IC fault. Our level-4 engineers can often bypass it with a micro-soldering jumper under a microscope — saving your original screen — or fit a genuine replacement if the panel itself is burnt.",
      },
      {
        q: 'Will the "Unknown Part" or "Important Display Message" warning appear?',
        a: "No. We transfer the original display serial to the new panel, which removes the genuine-part warning and keeps TrueTone active. On request we can also transplant the original display IC controller for a 100% factory-clean result.",
      },
    ],
  },
  {
    name: "Battery Replacement",
    faqs: [
      {
        q: "Will my Battery Health show 100% after a replacement?",
        a: 'Yes. We fit brand-new 0-cycle cells and re-code the battery data chip so Settings shows 100% maximum capacity and the cycle count resets to zero — and the "Service" / "Unknown Part" battery message disappears.',
      },
      {
        q: "How do I know if my iPhone needs a new battery?",
        a: 'Tell-tale signs are: Battery Health below 80%, a "Service" message in Settings, unexpected shutdowns at 20–40%, overheating on the charger, fast drain by midday, or a swollen battery lifting the screen. Our free diagnostic confirms your exact health on the spot.',
      },
      {
        q: "My iPhone battery is swollen — is it dangerous?",
        a: "Yes, a swollen battery is a safety hazard — stop charging it immediately and do not press on it. Book an urgent same-day visit; our technicians safely discharge and remove swollen cells with fire-safe tools, fit a sealed new cell and restore the IP68 gasket.",
      },
      {
        q: "Does a battery change fix slow performance?",
        a: "Often, yes. When Battery Health degrades, iOS throttles peak performance to prevent shutdowns. A healthy new cell removes that throttling, so your iPhone runs at full speed and lasts a full day again.",
      },
    ],
  },
  {
    name: "Camera Repair",
    faqs: [
      {
        q: "Why is my iPhone camera blurry or shaking?",
        a: "A blurry, rattling camera is almost always a failed OIS (optical image stabilisation) module, usually after a drop — the magnetic coils that steady the lens have come loose. We replace the camera module with a genuine-grade part and the blur and rattle disappear.",
      },
      {
        q: "My rear camera lens glass is cracked but photos still work — can you fix just the glass?",
        a: "Yes. If the camera functions, we replace only the cracked sapphire lens cover, not the whole module. This stops dust and lens flare and costs far less than a full camera change.",
      },
      {
        q: "Will Face ID still work after a front camera repair?",
        a: "Yes. The front TrueDepth camera shares the Face ID sensor array. We transfer and re-seat the original biometric components under a microscope, so Face ID keeps working after the repair.",
      },
      {
        q: "Do you fix a black camera screen?",
        a: "Yes. A black or frozen camera preview is usually a failed module or a disconnected flex cable. Our diagnostic pinpoints the cause and we replace the affected module with a genuine part, restoring autofocus, Night mode and zoom.",
      },
    ],
  },
  {
    name: "Genuine Parts, Face ID & Warnings",
    faqs: [
      {
        q: "Do you use genuine Apple parts?",
        a: "We offer genuine original (OEM) parts as our recommended tier, plus clearly-labelled refurbished-original and ultra-premium aftermarket options. You always know exactly which grade you are getting — we never disguise a copy as genuine.",
      },
      {
        q: "Will a repair affect Face ID?",
        a: 'No, when done correctly. Face ID is tied to the original TrueDepth sensor array and the logic board. Our engineers transplant those original components under magnification, so Face ID is preserved. Note: Face ID can only be repaired with the original sensors — beware any shop claiming to "replace" Face ID with new parts.',
      },
      {
        q: 'Can you remove the "Unknown Part" message on iPhone 15, 16 and 17?',
        a: 'Yes. On iPhone 15 and newer, screens, batteries and cameras are paired to the logic board. We re-pair genuine parts with professional tools so no "Unknown Part" or non-genuine warning appears in Settings.',
      },
    ],
  },
  {
    name: "Warranty & Guarantee",
    faqs: [
      {
        q: "What warranty do you offer on repairs?",
        a: "Batteries carry a comprehensive 12-month replacement warranty covering parts and labour. Screens are fitted using high quality screens across every tier. If a covered fault appears, our technician revisits and replaces the part at no extra cost.",
      },
      {
        q: "What does the warranty not cover?",
        a: "The warranty covers part and workmanship defects on covered components. It does not cover new physical damage (fresh drops or cracks), liquid damage after the repair, or tampering by another repairer. We will always inspect and advise honestly.",
      },
      {
        q: "Is the repair guaranteed to be waterproof again?",
        a: "We restore factory IP68 sealing by fitting a new adhesive gasket on every screen, battery and camera repair. While no third-party repair can be certified identical to factory, our pressure-cured seals return your iPhone to its original water- and dust-resistance standard.",
      },
    ],
  },
  {
    name: "Data, Privacy & Safety",
    faqs: [
      {
        q: "Is my data safe during the repair?",
        a: "Yes. We never browse or copy your personal data, repairs are done in front of you whenever possible, and we only ask for your passcode if a functional test strictly requires it. For peace of mind we recommend an iCloud or computer backup before any repair, and we will help you do it.",
      },
      {
        q: "Will I lose my photos or apps?",
        a: "No. Hardware repairs — screen, battery, camera, glass — do not erase your data. The only exception is severe water or logic-board damage where the storage itself is affected; we always warn you in advance if there is any data risk.",
      },
      {
        q: "Do I need to turn off Find My iPhone or remove my passcode?",
        a: "For most repairs, no. For certain diagnostics we may ask you to temporarily disable Find My iPhone or share your passcode so we can fully test Face ID, cameras and sensors — entirely your choice, and we explain why before asking.",
      },
    ],
  },
  {
    name: "Water Damage & Other Repairs",
    faqs: [
      {
        q: "My iPhone fell in water / the pool — can you save it?",
        a: "Often, yes — but act fast. Power it off, do not charge it, and book a same-day visit. We perform ultrasonic chemical de-oxidation baths, board dehydration and micro-soldering, with a high recovery success rate. The sooner we treat corrosion, the better the outcome.",
      },
      {
        q: "My iPhone won't turn on or is stuck on the Apple logo — what now?",
        a: "That points to a power, charging-IC or logic-board fault, or a boot-loop. Our free diagnostic uses thermal imaging to locate shorts and failing components, and our level-4 engineers perform board-level repair — not just part-swapping.",
      },
      {
        q: "Do you replace cracked back glass?",
        a: "Yes. We use a medical-grade laser separation machine to cleanly remove shattered rear glass without deforming the frame, then fit a colour-matched OEM-quality replacement.",
      },
    ],
  },
  {
    name: "Areas, Timing & Comparisons",
    faqs: [
      {
        q: "Which areas of Dubai do you cover?",
        a: 'We serve all of Dubai, with fastest response in Dubai Marina, JBR, Palm Jumeirah, Jumeirah 1–3, Downtown Dubai, Business Bay, Bluewaters, Emirates Hills, Arabian Ranches, Dubai Hills Estate, Al Barsha and JLT. If you searched "iPhone repair near me", we almost certainly cover you.',
      },
      {
        q: "How long does a typical repair take?",
        a: "Most screen, battery and camera repairs take 20–30 minutes at your doorstep. Back glass is around 1 hour, and water-damage restoration is usually same-day depending on severity.",
      },
      {
        q: "Is WeFixers better than the Apple Store for a repair?",
        a: "It depends on your priority. The Apple Store offers factory parts but requires an appointment, travel and often days of waiting. WeFixers comes to you the same day, preserves TrueTone/Face ID/Battery Health, offers genuine-grade parts with a warranty, and is typically faster and more convenient across Dubai.",
      },
      {
        q: "Do you repair iPads, MacBooks or other phones?",
        a: "Our specialty is iPhone — that focus is why our success rate and calibration quality are so high. We do handle select iPad and other Apple repairs on request; message us with your device and issue for a quick answer.",
      },
    ],
  },
];
