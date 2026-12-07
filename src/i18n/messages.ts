import type { Locale } from "./config";

interface PrincipleMessage {
  number: string;
  label: string;
  title: string;
  description: string;
}

interface CapabilityMessage {
  number: string;
  title: string;
  description: string;
  detail: string;
}

export interface NavigationMessages {
  brandAriaLabel: string;
  primaryNavigationLabel: string;
  mobileNavigationLabel: string;
  mobileMenuLabel: string;
  homeLabel: string;
  learningApproachLabel: string;
  laboratoriesLabel: string;
  switchLanguageLabel: string;
  switchLanguageAriaLabel: string;
}

export interface FooterMessages {
  learningApproachLabel: string;
  laboratoriesLabel: string;
  backToTopLabel: string;
  tagline: string;
}

export interface HomeMessages {
  pageTitle: string;
  description: string;
  navigation: NavigationMessages;
  footer: FooterMessages;
  heroEyebrow: string;
  heroTitle: string;
  heroAccent: string;
  introduction: string;
  heroPrimaryAction: string;
  heroSecondaryAction: string;
  visualEyebrow: string;
  visualTitle: string;
  visualTrackLabel: string;
  visualObjectLabel: string;
  visualMotionLabel: string;
  visualSpeedLabel: string;
  visualTimeLabel: string;
  approachEyebrow: string;
  approachTitle: string;
  approachDescription: string;
  principlesAriaLabel: string;
  principles: readonly PrincipleMessage[];
  capabilitiesEyebrow: string;
  capabilitiesTitle: string;
  capabilitiesDescription: string;
  capabilitiesAriaLabel: string;
  capabilities: readonly CapabilityMessage[];
  firstLabEyebrow: string;
  firstLabStatus: string;
  firstLabAction: string;
  firstLabTitle: string;
  firstLabDescription: string;
  firstLabTopics: readonly string[];
  closingTitle: string;
  closingDescription: string;
  closingAction: string;
}

export const homeMessages: Record<Locale, HomeMessages> = {
  id: {
    pageTitle: "EEU LAB — Laboratorium Fisika Interaktif",
    description:
      "Jelajahi konsep fisika melalui eksperimen, visualisasi, pengukuran, dan grafik di EEU LAB.",
    navigation: {
      brandAriaLabel: "Beranda EEU LAB",
      primaryNavigationLabel: "Navigasi utama",
      mobileNavigationLabel: "Navigasi mobile",
      mobileMenuLabel: "Buka menu navigasi",
      homeLabel: "Beranda",
      learningApproachLabel: "Cara belajar",
      laboratoriesLabel: "Laboratorium",
      switchLanguageLabel: "English",
      switchLanguageAriaLabel: "Ganti bahasa ke English",
    },
    footer: {
      learningApproachLabel: "Cara belajar",
      laboratoriesLabel: "Laboratorium",
      backToTopLabel: "Kembali ke atas",
      tagline: "Explore. Experiment. Understand.",
    },
    heroEyebrow: "LABORATORIUM FISIKA INTERAKTIF",
    heroTitle: "Jangan hanya menghafal fisika.",
    heroAccent: "Jelajahi cara kerjanya.",
    introduction:
      "Pahami konsep dengan mengamati fenomena, mencoba berbagai kondisi, dan menghubungkan hasil eksperimen dengan penjelasan ilmiah.",
    heroPrimaryAction: "Mulai dari cara belajar",
    heroSecondaryAction: "Lihat laboratorium pertama",
    visualEyebrow: "ILUSTRASI KONSEP",
    visualTitle: "Apa yang terjadi saat benda bergerak?",
    visualTrackLabel: "Lintasan benda",
    visualObjectLabel: "Benda",
    visualMotionLabel: "Arah gerak",
    visualSpeedLabel: "Kecepatan",
    visualTimeLabel: "Waktu pengamatan",
    approachEyebrow: "CARA BELAJAR",
    approachTitle: "Dari rasa ingin tahu menuju pemahaman",
    approachDescription:
      "Fisika lebih bermakna ketika kamu tidak berhenti pada rumus. Ikuti proses untuk melihat hubungan antara konsep dan fenomena.",
    principlesAriaLabel: "Tiga langkah pembelajaran EEU LAB",
    principles: [
      {
        number: "01",
        label: "EXPLORE",
        title: "Jelajahi konsep",
        description:
          "Mulai dari fenomena dan amati bagaimana suatu peristiwa fisika dapat dijelaskan.",
      },
      {
        number: "02",
        label: "EXPERIMENT",
        title: "Uji berbagai kondisi",
        description:
          "Ubah parameter percobaan dan bandingkan bagaimana perubahan memengaruhi gerak atau hasil.",
      },
      {
        number: "03",
        label: "UNDERSTAND",
        title: "Bangun pemahaman",
        description: "Hubungkan pengamatan dengan persamaan, besaran terukur, satuan, dan grafik.",
      },
    ],
    capabilitiesEyebrow: "BELAJAR SECARA AKTIF",
    capabilitiesTitle: "Lebih dari sekadar melihat animasi",
    capabilitiesDescription:
      "EEU LAB dirancang untuk menghubungkan beberapa cara memahami satu fenomena fisika. Fitur-fitur berikut merupakan arah pengembangan laboratorium.",
    capabilitiesAriaLabel: "Arah kemampuan laboratorium EEU LAB",
    capabilities: [
      {
        number: "A",
        title: "Atur parameter",
        description:
          "Jelajahi bagaimana nilai awal dan kondisi percobaan memengaruhi suatu fenomena.",
        detail: "Variabel dan kondisi awal",
      },
      {
        number: "B",
        title: "Amati visualisasi",
        description:
          "Lihat representasi gerak dan perubahan secara terstruktur, bukan sebagai animasi tanpa konteks.",
        detail: "Fenomena dan representasi",
      },
      {
        number: "C",
        title: "Baca pengukuran dan grafik",
        description:
          "Hubungkan hasil percobaan dengan angka, satuan, persamaan, dan grafik yang relevan.",
        detail: "Data dan penjelasan",
      },
    ],
    firstLabEyebrow: "LABORATORIUM PERTAMA",
    firstLabStatus: "PRATINJAU INTERAKTIF",
    firstLabAction: "Coba eksperimen interaktif",
    firstLabTitle: "Memahami gerak lurus",
    firstLabDescription:
      "Perjalanan awal EEU LAB dimulai dari mekanika. Kamu akan mempelajari bagaimana posisi, kecepatan, dan waktu saling berhubungan melalui gerak lurus.",
    firstLabTopics: ["Gerak Lurus Beraturan (GLB)", "Gerak Lurus Berubah Beraturan (GLBB)"],
    closingTitle: "Mulai dengan rasa ingin tahu.",
    closingDescription:
      "Bangun pemahaman fisika dengan bertanya, mencoba, mengamati, dan menjelaskan.",
    closingAction: "Kenali cara belajar EEU LAB",
  },
  en: {
    pageTitle: "EEU LAB — Interactive Physics Laboratory",
    description:
      "Explore physics concepts through experiments, visualizations, measurements, and graphs with EEU LAB.",
    navigation: {
      brandAriaLabel: "EEU LAB home",
      primaryNavigationLabel: "Primary navigation",
      mobileNavigationLabel: "Mobile navigation",
      mobileMenuLabel: "Open navigation menu",
      homeLabel: "Home",
      learningApproachLabel: "Learning approach",
      laboratoriesLabel: "Laboratories",
      switchLanguageLabel: "Bahasa Indonesia",
      switchLanguageAriaLabel: "Switch language to Bahasa Indonesia",
    },
    footer: {
      learningApproachLabel: "Learning approach",
      laboratoriesLabel: "Laboratories",
      backToTopLabel: "Back to top",
      tagline: "Explore. Experiment. Understand.",
    },
    heroEyebrow: "INTERACTIVE PHYSICS LABORATORY",
    heroTitle: "Don't just memorize physics.",
    heroAccent: "Explore how it works.",
    introduction:
      "Understand concepts by observing phenomena, trying different conditions, and connecting experimental results with scientific explanations.",
    heroPrimaryAction: "Explore the learning approach",
    heroSecondaryAction: "See the first laboratory",
    visualEyebrow: "CONCEPT ILLUSTRATION",
    visualTitle: "What happens when an object moves?",
    visualTrackLabel: "Object path",
    visualObjectLabel: "Object",
    visualMotionLabel: "Direction of motion",
    visualSpeedLabel: "Velocity",
    visualTimeLabel: "Observation time",
    approachEyebrow: "THE LEARNING APPROACH",
    approachTitle: "From curiosity to understanding",
    approachDescription:
      "Physics becomes more meaningful when learning goes beyond formulas. Follow a process that connects concepts with real phenomena.",
    principlesAriaLabel: "Three EEU LAB learning steps",
    principles: [
      {
        number: "01",
        label: "EXPLORE",
        title: "Explore concepts",
        description: "Start with a phenomenon and observe how a physical event can be explained.",
      },
      {
        number: "02",
        label: "EXPERIMENT",
        title: "Test different conditions",
        description:
          "Change experiment parameters and compare how those changes affect motion or outcomes.",
      },
      {
        number: "03",
        label: "UNDERSTAND",
        title: "Build understanding",
        description: "Connect observations with equations, measured quantities, units, and graphs.",
      },
    ],
    capabilitiesEyebrow: "ACTIVE LEARNING",
    capabilitiesTitle: "More than watching an animation",
    capabilitiesDescription:
      "EEU LAB is designed to connect different ways of understanding one physical phenomenon. The following capabilities describe the laboratory's development direction.",
    capabilitiesAriaLabel: "Planned EEU LAB laboratory capabilities",
    capabilities: [
      {
        number: "A",
        title: "Adjust parameters",
        description:
          "Explore how initial values and experimental conditions affect a physical phenomenon.",
        detail: "Variables and initial conditions",
      },
      {
        number: "B",
        title: "Observe visualizations",
        description:
          "See motion and change represented in context, not as an unexplained animation.",
        detail: "Phenomena and representation",
      },
      {
        number: "C",
        title: "Read measurements and graphs",
        description:
          "Connect experimental outcomes with numbers, units, equations, and relevant graphs.",
        detail: "Data and explanation",
      },
    ],
    firstLabEyebrow: "THE FIRST LABORATORY",
    firstLabStatus: "INTERACTIVE PREVIEW",
    firstLabAction: "Try the interactive experiment",
    firstLabTitle: "Understanding linear motion",
    firstLabDescription:
      "EEU LAB begins with mechanics. Explore how position, velocity, and time relate to one another through linear motion.",
    firstLabTopics: ["Uniform Linear Motion", "Uniformly Accelerated Linear Motion"],
    closingTitle: "Start with curiosity.",
    closingDescription:
      "Build your understanding of physics by asking, experimenting, observing, and explaining.",
    closingAction: "Explore how EEU LAB teaches",
  },
};

export interface LaboratoryDirectoryMessages {
  pageTitle: string;
  description: string;
  eyebrow: string;
  title: string;
  introduction: string;
  emptyTitle: string;
  emptyDescription: string;
  emptyAction: string;
  previewAction: string;
  listLabel: string;
}

export const laboratoryDirectoryMessages: Record<Locale, LaboratoryDirectoryMessages> = {
  id: {
    pageTitle: "Laboratorium Fisika — EEU LAB",
    description: "Temukan laboratorium fisika interaktif yang telah tersedia di EEU LAB.",
    eyebrow: "JELAJAHI EEU LAB",
    title: "Laboratorium fisika",
    introduction:
      "Pilih laboratorium untuk mempelajari konsep fisika melalui pengamatan dan eksperimen yang terarah.",
    emptyTitle: "Laboratorium pertama sedang disiapkan",
    emptyDescription:
      "Kami sedang menyiapkan model fisika, pengukuran, dan materi pembelajaran agar setiap eksperimen dapat dipelajari dengan benar. Laboratorium akan muncul di sini setelah siap diterbitkan.",
    emptyAction: "Pelajari cara belajar EEU LAB",
    previewAction: "Coba pratinjau interaktif GLB/GLBB",
    listLabel: "Daftar laboratorium yang tersedia",
  },
  en: {
    pageTitle: "Physics Laboratories — EEU LAB",
    description: "Discover interactive physics laboratories currently available in EEU LAB.",
    eyebrow: "EXPLORE EEU LAB",
    title: "Physics laboratories",
    introduction:
      "Choose a laboratory to explore physics concepts through observation and guided experiments.",
    emptyTitle: "The first laboratory is being prepared",
    emptyDescription:
      "We are preparing the physical models, measurements, and learning materials so each experiment can be explored accurately. A laboratory will appear here once it is ready for publication.",
    emptyAction: "Explore the EEU LAB learning approach",
    previewAction: "Try the interactive GLB/GLBB preview",
    listLabel: "Available physics laboratories",
  },
};

export interface TopicDetailMessages {
  homeLabel: string;
  laboratoriesLabel: string;
  breadcrumbLabel: string;
  topicEyebrow: string;
  objectivesTitle: string;
}

export const topicDetailMessages: Record<Locale, TopicDetailMessages> = {
  id: {
    homeLabel: "Beranda",
    laboratoriesLabel: "Laboratorium",
    breadcrumbLabel: "Lokasi halaman",
    topicEyebrow: "MATERI FISIKA",
    objectivesTitle: "Tujuan pembelajaran",
  },
  en: {
    homeLabel: "Home",
    laboratoriesLabel: "Laboratories",
    breadcrumbLabel: "Breadcrumb",
    topicEyebrow: "PHYSICS TOPIC",
    objectivesTitle: "Learning objectives",
  },
};
