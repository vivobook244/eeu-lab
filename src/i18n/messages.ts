import type { Locale } from "./config";

interface PrincipleMessage {
  number: string;
  label: string;
  title: string;
  description: string;
}

interface InteractionMessage {
  eyebrow: string;
  title: string;
  description: string;
  statusLabel: string;
  buttonLabel: string;
}

export interface NavigationMessages {
  brandAriaLabel: string;
  primaryNavigationLabel: string;
  mobileNavigationLabel: string;
  mobileMenuLabel: string;
  homeLabel: string;
  learningApproachLabel: string;
  switchLanguageLabel: string;
  switchLanguageAriaLabel: string;
}

export interface FooterMessages {
  learningApproachLabel: string;
  backToTopLabel: string;
  tagline: string;
}

export interface HomeMessages {
  pageTitle: string;
  description: string;
  brand: string;
  navigation: NavigationMessages;
  footer: FooterMessages;
  heroEyebrow: string;
  tagline: string;
  introduction: string;
  developmentStatus: string;
  focusLabel: string;
  principlesAriaLabel: string;
  principles: readonly PrincipleMessage[];
  interactionAriaLabel: string;
  interaction: InteractionMessage;

}

export const homeMessages: Record<Locale, HomeMessages> = {
  id: {
    pageTitle: "EEU LAB — Laboratorium Fisika Interaktif",
    description:
      "Explore. Experiment. Understand. Laboratorium fisika interaktif untuk belajar melalui eksperimen.",
    brand: "EEU LAB",
    navigation: {
      brandAriaLabel: "Beranda EEU LAB",
      primaryNavigationLabel: "Navigasi utama",
      mobileNavigationLabel: "Navigasi mobile",
      mobileMenuLabel: "Buka menu navigasi",
      homeLabel: "Beranda",
      learningApproachLabel: "Cara belajar",
      switchLanguageLabel: "English",
      switchLanguageAriaLabel: "Ganti bahasa ke English",
    },
    footer: {
      learningApproachLabel: "Cara belajar",
      backToTopLabel: "Kembali ke atas",
      tagline: "Explore. Experiment. Understand.",
    },
    heroEyebrow: "LABORATORIUM FISIKA INTERAKTIF",
    tagline: "Explore. Experiment. Understand.",
    introduction:
      "Pelajari fisika dengan mengeksplorasi konsep, mengubah parameter, melakukan eksperimen, dan memahami hasilnya.",
    developmentStatus: "Sedang dalam pengembangan",
    focusLabel: "Fokus: Fisika",
    principlesAriaLabel: "Prinsip pembelajaran EEU LAB",
    principles: [
      {
        number: "01",
        label: "EXPLORE",
        title: "Jelajahi konsep",
        description: "Pahami fenomena fisika melalui representasi yang mudah dieksplorasi.",
      },
      {
        number: "02",
        label: "EXPERIMENT",
        title: "Lakukan eksperimen",
        description: "Ubah parameter dan amati bagaimana perubahan memengaruhi hasil.",
      },
      {
        number: "03",
        label: "UNDERSTAND",
        title: "Pahami hasilnya",
        description: "Hubungkan pengamatan dengan persamaan, pengukuran, dan grafik.",
      },
    ],
    interactionAriaLabel: "Status integrasi antarmuka",
    interaction: {
      eyebrow: "UJI INTEGRASI",
      title: "Komponen interaktif siap diuji",
      description: "Bagian ini dirender oleh Astro dan dihidupkan oleh React di browser.",
      statusLabel: "Interaksi berhasil",
      buttonLabel: "Uji interaksi React",
    },

  },
  en: {
    pageTitle: "EEU LAB — Interactive Physics Laboratory",
    description:
      "Explore. Experiment. Understand. An interactive physics laboratory for learning through experiments.",
    brand: "EEU LAB",
    navigation: {
      brandAriaLabel: "EEU LAB home",
      primaryNavigationLabel: "Primary navigation",
      mobileNavigationLabel: "Mobile navigation",
      mobileMenuLabel: "Open navigation menu",
      homeLabel: "Home",
      learningApproachLabel: "Learning approach",
      switchLanguageLabel: "Bahasa Indonesia",
      switchLanguageAriaLabel: "Switch language to Bahasa Indonesia",
    },
    footer: {
      learningApproachLabel: "Learning approach",
      backToTopLabel: "Back to top",
      tagline: "Explore. Experiment. Understand.",
    },
    heroEyebrow: "INTERACTIVE PHYSICS LABORATORY",
    tagline: "Explore. Experiment. Understand.",
    introduction:
      "Learn physics by exploring concepts, changing parameters, running experiments, and understanding the results.",
    developmentStatus: "Currently in development",
    focusLabel: "Focus: Physics",
    principlesAriaLabel: "EEU LAB learning principles",
    principles: [
      {
        number: "01",
        label: "EXPLORE",
        title: "Explore concepts",
        description: "Understand physical phenomena through representations you can explore.",
      },
      {
        number: "02",
        label: "EXPERIMENT",
        title: "Run experiments",
        description: "Change parameters and observe how those changes affect the results.",
      },
      {
        number: "03",
        label: "UNDERSTAND",
        title: "Understand the results",
        description: "Connect observations with equations, measurements, and graphs.",
      },
    ],
    interactionAriaLabel: "Interface integration status",
    interaction: {
      eyebrow: "INTEGRATION TEST",
      title: "Interactive component ready to test",
      description: "This section is rendered by Astro and hydrated by React in the browser.",
      statusLabel: "Interactions completed",
      buttonLabel: "Test React interaction",
    },

  },
};
