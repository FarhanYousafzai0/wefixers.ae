import { Award, Cpu, Gauge, Layers, Microscope, ScanLine, Thermometer, Wind, type IconComponent } from "@/components/ui/icons";
import type { ProcessStep } from "@/components/info/ProcessStepper";

export interface IconCard {
  icon: IconComponent;
  title: string;
  desc: string;
}

export interface PartGrade {
  name: string;
  badge: string;
  color: "emerald" | "indigo" | "blue";
  desc: string;
}

export const nonNegotiables = [
  "Free written 34-point diagnostic first",
  "Transparent genuine-parts grading",
  "TrueTone, Face ID & Battery Health kept",
  "IP68 waterproof seal restored every time",
  "Your data never accessed or copied",
];

export const standards: IconCard[] = [
  {
    icon: Cpu,
    title: "Level-4 Micro-Soldering Trained",
    desc: "Every lead engineer is trained in board-level micro-soldering — BGA reballing, copper trace jumping and IC transplantation under high magnification.",
  },
  {
    icon: ScanLine,
    title: "ESD-Grounded Workflow",
    desc: "All work happens on anti-static, ESD-grounded benches with wrist straps and ionised air, protecting sensitive logic-board circuitry from static discharge.",
  },
  {
    icon: Award,
    title: "Apple-Grade Calibration",
    desc: "We pair displays and batteries with professional EPROM/JC-ID programmers, preserving TrueTone, Battery Health and Face ID exactly to factory specification.",
  },
  {
    icon: Wind,
    title: "HEPA Cleanroom Standard",
    desc: "Camera and screen work is performed inside HEPA-filtered cleanroom vans, eliminating the dust ingress that ruins lenses and OLED panels.",
  },
];

export const protocolSteps: ProcessStep[] = [
  {
    title: "Free 34-Point Intake Diagnostic",
    desc: "Before touching a screw, we run a structured 34-point diagnostic — power rails, charging IC, Face ID, cameras, speakers, Battery Health and water-damage indicators — and give you a written quote. No surprises.",
  },
  {
    title: "Ultrasonic Thermal Debonding",
    desc: "We soften factory adhesive on a thermodynamic hotplate at a precise 72°C instead of aggressive prying, so your chassis is never warped and the OLED is never cracked during removal.",
  },
  {
    title: "EPROM / JC-ID Serialization",
    desc: 'For screens and batteries we extract the original cryptographic serial from the old part and write it to the new one, fully preserving TrueTone, Battery Health % and removing "Unknown Part" warnings.',
  },
  {
    title: "Micro-Surgical Sensor Transfer",
    desc: "Face ID flood illuminators, ambient sensors and camera OIS modules are delaminated and transplanted under trinocular stereomicroscopes, keeping biometrics 100% intact.",
  },
  {
    title: "Dry-Nitrogen Internal Cleaning",
    desc: "We blow out microscopic dust from camera lenses and the logic board with pressurised dry nitrogen, so no specks ever appear in your photos after reassembly.",
  },
  {
    title: "IP68 Gasket Re-Application",
    desc: "Every repair gets a brand-new, custom-cut waterproof perimeter gasket — most shops skip this — fully restoring factory dust and water resistance.",
  },
  {
    title: "Calibrated Pressure-Chamber Seal",
    desc: "The device is cured in a pneumatic pressing clamp for 90 seconds, applying uniform pressure so the seal sets perfectly flat with no gaps.",
  },
  {
    title: "34-Point Post-Repair Verification",
    desc: "We re-run the full diagnostic suite, confirm every sensor and feature, and only return the device once it passes 100%.",
  },
];

export const equipment: IconCard[] = [
  {
    icon: Cpu,
    title: "JC-ID & EPROM Programmers",
    desc: "Read/write original part serials for TrueTone, Battery Health and genuine-part pairing.",
  },
  {
    icon: Microscope,
    title: "Trinocular Stereomicroscopes",
    desc: "Up to 45x magnification for flex-cable and sensor-level micro-surgery.",
  },
  {
    icon: Thermometer,
    title: "BGA Rework & Hot-Air Stations",
    desc: "Temperature-controlled reballing and component-level board repair.",
  },
  {
    icon: Layers,
    title: "Vacuum OCA Lamination",
    desc: "Autoclave + LOCA lamination to refuse glass onto original OLED panels.",
  },
  {
    icon: Wind,
    title: "Ultrasonic Cleaning Baths",
    desc: "Chemical de-oxidation for water-damaged boards and contaminated connectors.",
  },
  {
    icon: Gauge,
    title: "Thermal Imaging Diagnostics",
    desc: "Pinpoint short circuits and failing ICs by heat signature before opening the device.",
  },
];

export const verificationChecks = [
  "Touch & multi-touch response across the full panel",
  "TrueTone & auto-brightness calibration",
  "Face ID / biometric enrolment test",
  "Front & rear camera, autofocus, OIS & flash",
  "Battery Health %, charge cycle & current draw",
  "Speaker, earpiece, microphone & haptics",
  "Wi-Fi, cellular, Bluetooth & GPS signal",
  "IP68 seal integrity & pressure cure",
];

export const partGrades: PartGrade[] = [
  {
    name: "Genuine Original (OEM)",
    badge: "Highly Recommended",
    color: "emerald",
    desc: "Authentic Apple-grade Samsung/LG OLED panels and 0-cycle genuine cells. Full peak brightness and ProMotion. The closest you get to factory condition.",
  },
  {
    name: "Refurbished Original",
    badge: "Best Value",
    color: "indigo",
    desc: "Your original Apple OLED with a fresh laminated glass layer, fused under vacuum. Genuine colours and touch feel at a lower cost.",
  },
  {
    name: "Ultra-Premium Soft OLED",
    badge: "Smart Budget",
    color: "blue",
    desc: "The highest-grade aftermarket Soft OLED — flexible, bezel-accurate and far better than the rigid LCD copies other shops use. Honestly labelled, never hidden, high quality screen.",
  },
];
