import type { Locale } from "./config";
import type { KinematicsExperimentMessages } from "../components/react/simulation/KinematicsExperiment";

export const kinematicsExperimentMessages: Record<Locale, KinematicsExperimentMessages> = {
  id: {
    eyebrow: "PRATINJAU EKSPERIMEN",
    title: "Eksperimen Gerak Lurus",
    description:
      "Pilih model gerak, atur kondisi awal, lalu jalankan simulasi untuk melihat perubahan posisi dan kecepatan benda.",
    modelSelectorLabel: "Pilih model gerak",
    modelGlbLabel: "GLB",
    modelGlbbLabel: "GLBB",
    statusLabels: {
      idle: "Siap",
      running: "Berjalan",
      paused: "Dijeda",
      disposed: "Selesai",
    },
    currentStateLabel: "Simulasi saat ini",
    timeLabel: "Waktu",
    positionLabel: "Posisi",
    velocityLabel: "Kecepatan",
    accelerationLabel: "Percepatan",
    startLabel: "Mulai simulasi",
    pauseLabel: "Jeda",
    resumeLabel: "Lanjutkan",
    resetLabel: "Reset simulasi",
    runtimeErrorMessage:
      "Simulasi dihentikan karena perhitungan tidak dapat dilanjutkan. Periksa parameter lalu coba lagi.",
    invalidParametersMessage: "Parameter tidak sesuai dengan model gerak yang dipilih.",
    measurementRecorderErrorMessage:
      "Pengukuran tidak dapat diselaraskan dengan langkah simulasi. Simulasi dijeda untuk menjaga konsistensi data.",
    conceptPanel: {
      eyebrow: "RUMUS DAN KONSEP",
      title: "Memahami model gerak",
      description:
        "Gunakan persamaan berikut untuk menghubungkan kondisi awal, waktu, dan keadaan gerak. Semua besaran menggunakan satuan SI.",
      glb: {
        title: "Gerak Lurus Beraturan (GLB)",
        summary:
          "Benda bergerak pada satu garis dengan kecepatan tetap. Karena kecepatannya tidak berubah, percepatannya selalu nol.",
        equationsTitle: "Persamaan gerak",
        equations: [
          {
            label: "Posisi",
            expression: "x(t) = x₀ + v × t",
            accessibleExpression:
              "Posisi pada waktu t sama dengan posisi awal ditambah kecepatan konstan dikali waktu.",
          },
          {
            label: "Kecepatan",
            expression: "v(t) = v",
            accessibleExpression: "Kecepatan pada waktu t sama dengan kecepatan konstan.",
          },
          {
            label: "Percepatan",
            expression: "a(t) = 0",
            accessibleExpression: "Percepatan pada setiap waktu sama dengan nol.",
          },
        ],
        symbolsTitle: "Arti simbol",
        symbols: [
          { symbol: "x₀", meaning: "Posisi awal", unit: "m" },
          { symbol: "v", meaning: "Kecepatan konstan", unit: "m/s" },
          { symbol: "t", meaning: "Waktu yang telah berlalu", unit: "s" },
          { symbol: "a", meaning: "Percepatan, selalu nol pada GLB", unit: "m/s²" },
        ],
        interpretationTitle: "Cara membaca arah gerak",
        interpretations: [
          "Kecepatan positif menunjukkan gerak ke arah sumbu positif; kecepatan negatif menunjukkan arah sebaliknya.",
          "Posisi negatif tidak otomatis berarti benda bergerak ke arah negatif. Arah gerak ditentukan oleh tanda kecepatan.",
        ],
      },
      glbb: {
        title: "Gerak Lurus Berubah Beraturan (GLBB)",
        summary:
          "Benda bergerak pada satu garis dengan percepatan konstan. Kecepatan berubah secara teratur seiring waktu.",
        equationsTitle: "Persamaan gerak",
        equations: [
          {
            label: "Posisi",
            expression: "x(t) = x₀ + v₀ × t + ½ × a × t²",
            accessibleExpression:
              "Posisi pada waktu t sama dengan posisi awal ditambah kecepatan awal dikali waktu ditambah setengah percepatan dikali waktu kuadrat.",
          },
          {
            label: "Kecepatan",
            expression: "v(t) = v₀ + a × t",
            accessibleExpression:
              "Kecepatan pada waktu t sama dengan kecepatan awal ditambah percepatan dikali waktu.",
          },
          {
            label: "Percepatan",
            expression: "a(t) = a",
            accessibleExpression: "Percepatan pada setiap waktu sama dengan percepatan konstan.",
          },
        ],
        symbolsTitle: "Arti simbol",
        symbols: [
          { symbol: "x₀", meaning: "Posisi awal", unit: "m" },
          { symbol: "v₀", meaning: "Kecepatan awal", unit: "m/s" },
          { symbol: "a", meaning: "Percepatan konstan", unit: "m/s²" },
          { symbol: "t", meaning: "Waktu yang telah berlalu", unit: "s" },
        ],
        interpretationTitle: "Cara membaca arah gerak",
        interpretations: [
          "Tanda kecepatan menunjukkan arah gerak; tanda percepatan menunjukkan arah perubahan kecepatan.",
          "Jika kecepatan dan percepatan searah, kelajuan bertambah. Jika berlawanan arah, kelajuan berkurang dan benda dapat berbalik arah.",
          "Percepatan negatif tidak selalu berarti benda melambat. Perhatikan tanda kecepatan dan percepatan bersama-sama.",
        ],
      },
    },
    measurementPanel: {
      eyebrow: "HASIL PENGUKURAN",
      title: "Pengukuran saat ini",
      stepLabel: "Langkah",
      timeLabel: "Waktu",
      positionLabel: "Posisi",
      velocityLabel: "Kecepatan",
      accelerationLabel: "Percepatan",
      emptyTitle: "Belum ada pengukuran",
      emptyDescription: "Jalankan simulasi untuk mulai merekam hasil pengukuran.",
    },
    chart: {
      title: "Grafik gerak",
      description:
        "Pilih titik pada grafik untuk melihat sampel pengukuran yang sama pada panel hasil.",
      emptyMessage: "Belum ada data pengukuran.",
      labels: {
        time: "Waktu",
        position: "Posisi",
        velocity: "Kecepatan",
        acceleration: "Percepatan",
      },
    },
    parameterPanel: {
      eyebrow: "KONDISI AWAL",
      title: "Parameter eksperimen",
      description:
        "Atur kondisi awal sebelum menjalankan simulasi. Semua nilai menggunakan satuan SI.",
      initialPositionLabel: "Posisi awal",
      initialVelocityLabel: "Kecepatan awal",
      accelerationLabel: "Percepatan",
      applyButtonLabel: "Terapkan parameter",
      restoreDefaultsButtonLabel: "Kembalikan nilai awal",
      invalidPositionMessage: "Masukkan posisi awal yang valid.",
      invalidVelocityMessage: "Masukkan kecepatan awal yang valid.",
      invalidAccelerationMessage: "Masukkan percepatan yang valid.",
      invalidInputMessage: "Periksa kembali nilai parameter.",
      appliedMessage: "Parameter diterapkan. Simulasi siap dijalankan.",
    },
    scene: {
      title: "Visualisasi gerak satu dimensi",
      description: "Posisi benda dan arah kecepatannya diperbarui dari snapshot simulasi.",
      objectLabel: "Benda bergerak",
      velocityVectorLabel: "Arah kecepatan",
      axisLabel: "Posisi (m)",
      invalidSceneMessage: "Visualisasi tidak dapat ditampilkan untuk nilai posisi ini.",
    },
  },
  en: {
    eyebrow: "EXPERIMENT PREVIEW",
    title: "Linear Motion Experiment",
    description:
      "Choose a motion model, set its initial conditions, and run the simulation to observe changes in the object's position and velocity.",
    modelSelectorLabel: "Choose a motion model",
    modelGlbLabel: "ULM",
    modelGlbbLabel: "UAM",
    statusLabels: {
      idle: "Ready",
      running: "Running",
      paused: "Paused",
      disposed: "Finished",
    },
    currentStateLabel: "Current simulation",
    timeLabel: "Time",
    positionLabel: "Position",
    velocityLabel: "Velocity",
    accelerationLabel: "Acceleration",
    startLabel: "Start simulation",
    pauseLabel: "Pause",
    resumeLabel: "Resume",
    resetLabel: "Reset simulation",
    runtimeErrorMessage:
      "The simulation stopped because the calculation could not continue. Check the parameters and try again.",
    invalidParametersMessage: "The parameters do not match the selected motion model.",
    measurementRecorderErrorMessage:
      "Measurement samples could not be aligned with the simulation steps. The simulation was paused to preserve data consistency.",
    conceptPanel: {
      eyebrow: "FORMULAS AND CONCEPTS",
      title: "Understanding the motion model",
      description:
        "Use these equations to connect initial conditions, elapsed time, and the state of motion. All quantities use SI units.",
      glb: {
        title: "Uniform Linear Motion (ULM)",
        summary:
          "The object moves along a straight line at constant velocity. Because velocity does not change, acceleration is always zero.",
        equationsTitle: "Equations of motion",
        equations: [
          {
            label: "Position",
            expression: "x(t) = x₀ + v × t",
            accessibleExpression:
              "Position at time t equals initial position plus constant velocity multiplied by time.",
          },
          {
            label: "Velocity",
            expression: "v(t) = v",
            accessibleExpression: "Velocity at time t equals the constant velocity.",
          },
          {
            label: "Acceleration",
            expression: "a(t) = 0",
            accessibleExpression: "Acceleration is zero at every time.",
          },
        ],
        symbolsTitle: "Symbol definitions",
        symbols: [
          { symbol: "x₀", meaning: "Initial position", unit: "m" },
          { symbol: "v", meaning: "Constant velocity", unit: "m/s" },
          { symbol: "t", meaning: "Elapsed time", unit: "s" },
          { symbol: "a", meaning: "Acceleration, always zero in ULM", unit: "m/s²" },
        ],
        interpretationTitle: "Interpreting motion direction",
        interpretations: [
          "Positive velocity indicates motion along the positive axis; negative velocity indicates the opposite direction.",
          "A negative position does not automatically mean the object moves in the negative direction. Motion direction is determined by velocity sign.",
        ],
      },
      glbb: {
        title: "Uniformly Accelerated Motion (UAM)",
        summary:
          "The object moves along a straight line with constant acceleration. Velocity changes steadily over time.",
        equationsTitle: "Equations of motion",
        equations: [
          {
            label: "Position",
            expression: "x(t) = x₀ + v₀ × t + ½ × a × t²",
            accessibleExpression:
              "Position at time t equals initial position plus initial velocity times time plus one half acceleration times time squared.",
          },
          {
            label: "Velocity",
            expression: "v(t) = v₀ + a × t",
            accessibleExpression:
              "Velocity at time t equals initial velocity plus acceleration multiplied by time.",
          },
          {
            label: "Acceleration",
            expression: "a(t) = a",
            accessibleExpression: "Acceleration is constant at every time.",
          },
        ],
        symbolsTitle: "Symbol definitions",
        symbols: [
          { symbol: "x₀", meaning: "Initial position", unit: "m" },
          { symbol: "v₀", meaning: "Initial velocity", unit: "m/s" },
          { symbol: "a", meaning: "Constant acceleration", unit: "m/s²" },
          { symbol: "t", meaning: "Elapsed time", unit: "s" },
        ],
        interpretationTitle: "Interpreting motion direction",
        interpretations: [
          "Velocity sign indicates the direction of motion; acceleration sign indicates the direction in which velocity changes.",
          "When velocity and acceleration point in the same direction, speed increases. When they point in opposite directions, speed decreases and the object may reverse direction.",
          "Negative acceleration does not always mean an object is slowing down. Consider velocity and acceleration signs together.",
        ],
      },
    },
    measurementPanel: {
      eyebrow: "MEASUREMENTS",
      title: "Current measurement",
      stepLabel: "Step",
      timeLabel: "Time",
      positionLabel: "Position",
      velocityLabel: "Velocity",
      accelerationLabel: "Acceleration",
      emptyTitle: "No measurements yet",
      emptyDescription: "Run the simulation to start recording measurements.",
    },
    chart: {
      title: "Motion graphs",
      description:
        "Select a point on the graph to inspect the same measurement sample in the results panel.",
      emptyMessage: "No measurement data yet.",
      labels: {
        time: "Time",
        position: "Position",
        velocity: "Velocity",
        acceleration: "Acceleration",
      },
    },
    parameterPanel: {
      eyebrow: "INITIAL CONDITIONS",
      title: "Experiment parameters",
      description:
        "Set the initial conditions before starting the simulation. All values use SI units.",
      initialPositionLabel: "Initial position",
      initialVelocityLabel: "Initial velocity",
      accelerationLabel: "Acceleration",
      applyButtonLabel: "Apply parameters",
      restoreDefaultsButtonLabel: "Restore defaults",
      invalidPositionMessage: "Enter a valid initial position.",
      invalidVelocityMessage: "Enter a valid initial velocity.",
      invalidAccelerationMessage: "Enter a valid acceleration.",
      invalidInputMessage: "Check the parameter values.",
      appliedMessage: "Parameters applied. The simulation is ready.",
    },
    scene: {
      title: "One-dimensional motion visualization",
      description:
        "The object's position and velocity direction update from the simulation snapshot.",
      objectLabel: "Moving object",
      velocityVectorLabel: "Velocity direction",
      axisLabel: "Position (m)",
      invalidSceneMessage: "The visualization cannot be displayed for this position value.",
    },
  },
};
