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
      completed: "Batas jarak tercapai",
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
    guidedPanel: {
      eyebrow: "EKSPERIMEN TERBIMBING",
      title: "Tantangan pengamatan",
      description:
        "Pilih skenario, terapkan pengaturannya, lalu ikuti langkah dan amati visualisasi, pengukuran, serta grafik. Tandai pengamatan selesai setelah kamu memeriksanya sendiri.",
      stepsLabel: "Langkah eksperimen",
      observationLabel: "Pertanyaan pengamatan",
      loadScenarioLabel: "Gunakan pengaturan ini",
      loadedScenarioLabel: "Pengaturan diterapkan",
      completeObservationLabel: "Saya sudah mengamati hasilnya",
      completedObservationLabel: "Pengamatan ditandai selesai",
      scenarios: {
        "glb-constant-positive": {
          title: "Kecepatan tetap ke arah positif",
          objective:
            "Amati bagaimana posisi berubah ketika benda bergerak dengan kecepatan konstan.",
          steps: [
            "Gunakan posisi awal 0 m dan kecepatan 2 m/s.",
            "Mulai simulasi dan biarkan benda bergerak beberapa saat.",
            "Bandingkan grafik posisi, kecepatan, dan percepatan.",
          ],
          observationPrompt:
            "Mengapa grafik posisi bertambah secara teratur sementara grafik kecepatan tetap mendatar?",
        },
        "glb-negative-velocity": {
          title: "Bergerak ke arah negatif",
          objective: "Bedakan tanda posisi awal dari arah gerak benda.",
          steps: [
            "Gunakan posisi awal 5 m dan kecepatan -2 m/s.",
            "Jalankan simulasi dan amati arah partikel pada sumbu.",
            "Periksa perubahan posisi dan tanda kecepatan pada panel pengukuran.",
          ],
          observationPrompt:
            "Mengapa benda bergerak ke arah negatif meskipun posisi awalnya positif?",
        },
        "glbb-positive-acceleration": {
          title: "Percepatan positif dari keadaan diam",
          objective: "Amati pertambahan kecepatan ketika percepatan searah sumbu positif.",
          steps: [
            "Gunakan posisi awal 0 m, kecepatan awal 0 m/s, dan percepatan 1 m/s².",
            "Mulai simulasi dan perhatikan arah serta gerak partikel.",
            "Bandingkan kemiringan grafik kecepatan dengan perubahan posisi.",
          ],
          observationPrompt:
            "Bagaimana kecepatan berubah dari keadaan diam, dan mengapa grafik posisi tidak lagi berupa garis lurus?",
        },
        "glbb-slow-reverse": {
          title: "Melambat lalu berbalik arah",
          objective: "Amati benda yang mula-mula bergerak positif dengan percepatan negatif.",
          steps: [
            "Gunakan posisi awal 0 m, kecepatan awal 4 m/s, dan percepatan -1 m/s².",
            "Jalankan simulasi cukup lama hingga kecepatan berubah tanda.",
            "Periksa saat kecepatan mendekati nol dan setelah arah gerak berbalik.",
          ],
          observationPrompt:
            "Mengapa percepatan tetap negatif ketika benda akhirnya bergerak ke arah negatif?",
        },
        "glbb-negative-speed-increase": {
          title: "Kelajuan bertambah ke arah negatif",
          objective: "Amati gerak ketika kecepatan dan percepatan sama-sama bertanda negatif.",
          steps: [
            "Gunakan posisi awal 0 m, kecepatan awal -2 m/s, dan percepatan -1 m/s².",
            "Jalankan simulasi dan amati arah partikel.",
            "Periksa bagaimana besar kecepatan berubah pada setiap sampel.",
          ],
          observationPrompt:
            "Mengapa kelajuan bertambah ketika kecepatan dan percepatan memiliki tanda yang sama?",
        },
      },
    },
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
        "Pilih titik pada grafik untuk melihat sampel pengukuran yang sama pada panel hasil. Gunakan Tab lalu tombol panah kiri/kanan untuk berpindah sampel, Home/End untuk menuju sampel pertama/terakhir, dan Escape untuk menghapus pilihan.",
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
      distanceLimitSectionLabel: "Batas jarak (opsional)",
      distanceLimitEnabledLabel: "Aktifkan batas jarak",
      distanceLimitLabel: "Jarak tempuh maksimum",
      distanceLimitHelpText:
        "Simulasi berhenti otomatis saat jarak tempuh tercapai. Jarak dihitung sepanjang lintasan, termasuk ketika benda berbalik arah. Pemeriksaan mengikuti langkah simulasi 1/60 s, sehingga sampel terakhir dapat sedikit melewati batas.",
      invalidDistanceLimitMessage: "Masukkan batas jarak tempuh lebih besar dari 0.",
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
      completed: "Distance limit reached",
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
    guidedPanel: {
      eyebrow: "GUIDED EXPERIMENTS",
      title: "Observation challenges",
      description:
        "Choose a scenario, apply its setup, then follow the steps and inspect the visualization, measurements, and graphs. Mark an observation complete after you have checked it yourself.",
      stepsLabel: "Experiment steps",
      observationLabel: "Observation prompt",
      loadScenarioLabel: "Use this setup",
      loadedScenarioLabel: "Setup applied",
      completeObservationLabel: "I have observed the result",
      completedObservationLabel: "Observation marked complete",
      scenarios: {
        "glb-constant-positive": {
          title: "Constant velocity in the positive direction",
          objective: "Observe how position changes when an object moves at constant velocity.",
          steps: [
            "Use an initial position of 0 m and a velocity of 2 m/s.",
            "Start the simulation and let the object move for a while.",
            "Compare the position, velocity, and acceleration graphs.",
          ],
          observationPrompt:
            "Why does the position graph increase steadily while the velocity graph remains flat?",
        },
        "glb-negative-velocity": {
          title: "Moving in the negative direction",
          objective: "Distinguish the sign of the initial position from the direction of motion.",
          steps: [
            "Use an initial position of 5 m and a velocity of -2 m/s.",
            "Run the simulation and observe the particle on the axis.",
            "Check the position changes and velocity sign in the measurement panel.",
          ],
          observationPrompt:
            "Why does the object move in the negative direction even though its initial position is positive?",
        },
        "glbb-positive-acceleration": {
          title: "Positive acceleration from rest",
          objective:
            "Observe velocity increasing when acceleration points along the positive axis.",
          steps: [
            "Use an initial position of 0 m, an initial velocity of 0 m/s, and an acceleration of 1 m/s².",
            "Start the simulation and observe the particle's direction and motion.",
            "Compare the velocity graph's slope with the change in position.",
          ],
          observationPrompt:
            "How does velocity change from rest, and why is the position graph no longer a straight line?",
        },
        "glbb-slow-reverse": {
          title: "Slowing down and then reversing direction",
          objective: "Observe an object initially moving positively with negative acceleration.",
          steps: [
            "Use an initial position of 0 m, an initial velocity of 4 m/s, and an acceleration of -1 m/s².",
            "Run the simulation long enough for velocity to change sign.",
            "Inspect when velocity approaches zero and after the direction reverses.",
          ],
          observationPrompt:
            "Why does acceleration remain negative after the object starts moving in the negative direction?",
        },
        "glbb-negative-speed-increase": {
          title: "Increasing speed in the negative direction",
          objective: "Observe motion when velocity and acceleration are both negative.",
          steps: [
            "Use an initial position of 0 m, an initial velocity of -2 m/s, and an acceleration of -1 m/s².",
            "Run the simulation and observe the particle's direction.",
            "Inspect how the magnitude of velocity changes in each sample.",
          ],
          observationPrompt:
            "Why does speed increase when velocity and acceleration have the same sign?",
        },
      },
    },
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
        "Select a point on the graph to inspect the same measurement sample in the results panel. Press Tab, then use the left/right arrow keys to move between samples, Home/End to jump to the first/last sample, and Escape to clear the selection.",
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
      distanceLimitSectionLabel: "Distance limit (optional)",
      distanceLimitEnabledLabel: "Enable distance limit",
      distanceLimitLabel: "Maximum travel distance",
      distanceLimitHelpText:
        "The simulation stops automatically when the travelled distance is reached. Distance follows the full path, including direction reversals. Checks use the 1/60 s simulation step, so the final sample may slightly exceed the limit.",
      invalidDistanceLimitMessage: "Enter a travel-distance limit greater than 0.",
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
