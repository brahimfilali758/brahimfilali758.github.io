import type { Content } from './types';

export const en: Content = {
  lang: 'en',
  meta: {
    title: 'Ibrahim Filali, software engineer',
    description:
      'Full-stack software engineer in Aix-en-Provence. Python, FastAPI, React, scientific desktop apps for Airbus, and LLM fine-tuning (QLoRA on Qwen) for hardware verification.',
  },
  nav: { work: 'Work', experience: 'Experience', skills: 'Skills', contact: 'Contact', other: 'Français' },
  hero: {
    greeting: 'Ibrahim Filali',
    role: 'Software engineer in Aix-en-Provence',
    intro:
      'I build backends, web apps and scientific desktop tools, and I fine-tune open-weight language models. Four years at AViSTO, mostly on Airbus projects, after an engineering degree and a master’s in signal processing.',
    hint: 'My work so far, as a signal. Hover or tap a component to isolate it.',
    cv: 'LinkedIn profile',
    contact: 'Email me',
  },
  components: {
    signal: {
      name: 'Signal processing & ML',
      since: '2021–2022',
      text: 'Vibration classification, wavelets, LTE and LoRa simulation.',
    },
    software: {
      name: 'Software engineering',
      since: '2022–now',
      text: 'FastAPI, Go, React, PyQt5 tools for helicopter engineers.',
    },
    llm: {
      name: 'LLM fine-tuning',
      since: '2026–now',
      text: 'QLoRA on Qwen and GPT-OSS to generate SystemVerilog assertions.',
    },
  },
  now: {
    title: 'What I’m doing now',
    body:
      'Since July 2026 I’ve been fine-tuning open-weight models (Qwen 7B to 32B, GPT-OSS) to write SystemVerilog assertions for FPGA verification, with the goal of beating frontier models on this narrow task. I work on the training pipeline, the dataset and, above all, an evaluation that checks whether an assertion actually verifies something rather than whether it looks like the reference.',
  },
  work: {
    title: 'Selected work',
    intro:
      'Most of this was built for clients, so there are no screenshots. Here is what each project had to solve and what I did.',
    earlierTitle: 'Earlier and school projects',
    stackLabel: 'Stack',
  },
  projects: [
    {
      slug: 'sva',
      title: 'SVA generator',
      context: 'GenAIFPGA, AViSTO R&D',
      period: '2026–now',
      domain: 'llm',
      summary:
        'A fine-tuned model that writes SystemVerilog assertions for FPGA components more accurately than general-purpose frontier models.',
      details: [
        'QLoRA fine-tuning of Qwen2.5-Coder 7B, Qwen3.5 9B and 32B, and Qwen3.8 27B on OVH H100 and L40S GPUs.',
        'Per-circuit cross-validation (GroupKFold) so the model is never tested on a design it trained on; folds trained in parallel; response-only loss masking; LoRA adapter merging.',
        'Rebuilt the dataset from the prompts the production pipeline really sends, split examples per signal, and fixed assertion attribution, which recovered temporal protocol properties that had been lost.',
        'Replaced ROUGE/BLEU with an evaluation that parses assertions with pyslang and flags trivial assertions, signal-width errors and contradictions.',
      ],
      stack: ['PyTorch', 'Transformers', 'PEFT', 'TRL', 'Unsloth', 'pyslang', 'pytest'],
    },
    {
      slug: 'tnd',
      title: 'Multi-tenant patient records',
      context: 'TNDConnect for Sigal',
      period: '2026',
      domain: 'software',
      summary:
        'A SaaS patient record for healthcare professionals, where one tenant must never see another’s data.',
      details: [
        'Backend services in FastAPI and SQLModel on PostgreSQL with a domain-driven design, role-based access, row-level security and access auditing.',
        'Backend for embeddable widgets: allowed domains, signed iframe URLs and locked-down endpoints.',
        'React and TypeScript forms for authenticated flows, validated with Zod and TanStack Query.',
      ],
      stack: ['FastAPI', 'SQLModel', 'PostgreSQL', 'Alembic', 'React', 'TypeScript', 'Docker', 'GitLab CI'],
    },
    {
      slug: 'gear',
      title: 'GearTeeth',
      context: 'Airbus Helicopters',
      period: '2025–2026',
      domain: 'software',
      summary:
        'A desktop app that computes static strength and fatigue life of gear pinions from torque spectra.',
      details: [
        'Vectorised fatigue calculations, demonstrated and safe-margin fatigue curves, aggregation of test points.',
        'PyQt5 MVC architecture keeping pinions, test parts, test points and torque bands in sync with recalculation.',
        'Embedded Matplotlib plots, non-regression tests on calculation scenarios, Sphinx docs and a PyInstaller Windows build.',
      ],
      stack: ['Python', 'PyQt5', 'NumPy', 'Matplotlib', 'Sphinx', 'PyInstaller'],
    },
    {
      slug: 'rst',
      title: 'Release document generator',
      context: 'Airbus',
      period: '2026',
      domain: 'software',
      summary:
        'Turns GitLab issues and milestones into release notes, version description documents and test dossiers, as RST and PDF.',
      details: [
        'A GitLab layer that collects issues across projects, filters by milestone and classifies them by label.',
        'Tolerates inconsistent labels and partial configuration, with logging controlled by environment variables.',
      ],
      stack: ['Python', 'python-gitlab', 'Docutils', 'rst2pdf', 'Sphinx', 'Pandas'],
    },
    {
      slug: 'lpba',
      title: 'Loads and polar breakdown analyser',
      context: 'Airbus Helicopters, CRAFT',
      period: '2024',
      domain: 'software',
      summary:
        'Analyses forces and moments on each zone of a helicopter from CFD results, and compares flight configurations and aircraft.',
      details: [
        'Reads CFD point files, groups elementary zones, changes reference frames and transports moments.',
        'Saved workspaces and line, bar, 2D and 3D plots for comparing configurations.',
      ],
      stack: ['Python', 'PyQt5', 'NumPy', 'SciPy', 'Matplotlib'],
    },
    {
      slug: 'othello',
      title: 'OThelLo',
      context: 'Airbus Helicopters',
      period: '2024',
      domain: 'software',
      summary:
        'Helps engineers place equipment in helicopter compartments and check the thermal load against reference power and temperature margins.',
      details: ['Drag-and-drop layout of equipment, JSON projects and a generated summary report.'],
      stack: ['Python', 'PyQt5', 'PostgreSQL'],
    },
    {
      slug: 'deck',
      title: 'Deck5.0',
      context: 'Airbus',
      period: '2025',
      domain: 'software',
      summary:
        'A FastAPI service that runs engine “deck” models shipped as DLLs or executables, one process per session.',
      details: ['Session-based process lifecycle, 64-bit DLL support, and fixes for shared interfaces and file handling.'],
      stack: ['Python', 'FastAPI'],
    },
    {
      slug: 'scishare',
      title: 'SciShare',
      context: 'AViSTO internal',
      period: '2024',
      domain: 'software',
      summary:
        'A federated platform for sharing scientific data. I designed the architecture and built most of it.',
      details: ['Go and ASP.NET microservices behind an ASP.NET gateway, gRPC between services, Angular front end.'],
      stack: ['Go', 'ASP.NET', 'gRPC', 'Angular', 'PostgreSQL', 'Redis', 'Docker'],
    },
    {
      slug: 'pellenc',
      title: 'Waste-sorting machine control',
      context: 'Pellenc ST',
      period: '2023–2024',
      domain: 'software',
      summary:
        'The app operators use to drive and configure optical waste-sorting machines, built in a team of five.',
      details: ['Python backend over OPC UA, React and Electron interface, and the team’s unit and integration test setup.'],
      stack: ['Python', 'OPC UA', 'React', 'Electron', 'TypeScript', 'pytest', 'Jest'],
    },
    {
      slug: 'vibration',
      title: 'Vibration signal classification',
      context: 'IDETEC',
      period: '2022',
      domain: 'signal',
      summary:
        'Classifies vibrations measured on construction sites so the IoT platform can set alert thresholds automatically.',
      details: [
        'Wavelet and time-frequency features, scikit-learn and Keras classifiers, and a Tkinter tool to label signals.',
      ],
      stack: ['Python', 'SciPy', 'PyWavelets', 'scikit-learn', 'TensorFlow'],
    },
  ],
  earlier: [
    { title: 'VBA to Python translator', text: 'Converts Airbus VBA deck code into Python classes with inheritance and error checks.' },
    { title: 'LoRa IoT demo platform', text: 'Dragino gateways and C++ LoRaWAN nodes sending sensor data to The Things Network.' },
    { title: '4G LTE modem simulation', text: 'OFDM symbols, LTE frames and a multipath channel, in MATLAB.' },
    { title: 'Number-plate access control', text: 'Raspberry Pi, OpenCV and OCR reading plates at a gate.' },
    { title: 'Face-generating GAN', text: 'A GAN trained in TensorFlow on Colab.' },
  ],
  experience: {
    title: 'Experience',
    jobs: [
      {
        company: 'AViSTO',
        role: 'Software engineer, consultant',
        place: 'Aix-en-Provence',
        period: 'Nov 2022 – now',
        text: 'Projects for Airbus, Pellenc ST and Sigal, plus internal R&D in generative AI.',
      },
      {
        company: 'IDETEC',
        role: 'ML and signal processing engineer',
        place: 'Aix-en-Provence',
        period: 'Mar – Aug 2022',
        text: 'Vibration classification for an IoT monitoring platform.',
      },
      {
        company: 'OCP',
        role: 'Electrical engineering intern',
        place: 'Jorf Lasfar, Morocco',
        period: 'Jun – Aug 2021',
        text: 'Maintenance procedures for high-power variable speed drives.',
      },
    ],
    educationTitle: 'Education',
    education: [
      { school: 'ENIB, Brest', degree: 'Master’s in signal processing and telecommunications', year: '2022' },
      { school: 'ENSAM Meknès (Arts et Métiers)', degree: 'Engineering degree in electromechanical engineering', year: '2021' },
    ],
  },
  skills: {
    title: 'Skills',
    groups: [
      { name: 'Languages', items: ['Python', 'TypeScript', 'Go', 'SQL', 'JavaScript', 'Java'] },
      { name: 'LLMs', items: ['PyTorch', 'Transformers', 'PEFT / QLoRA', 'TRL', 'Unsloth', 'Claude Code'] },
      { name: 'Backend', items: ['FastAPI', 'Django', 'Flask', 'ASP.NET', 'gRPC', 'REST'] },
      { name: 'Frontend', items: ['React', 'Angular', 'Electron', 'TanStack Query', 'Zod'] },
      { name: 'Desktop & science', items: ['PyQt5', 'NumPy', 'SciPy', 'Pandas', 'Matplotlib', 'MATLAB'] },
      { name: 'Data & ops', items: ['PostgreSQL', 'Redis', 'Docker', 'GitLab CI', 'Linux', 'OPC UA'] },
      { name: 'Testing', items: ['pytest', 'pytest-bdd', 'unittest', 'Jest'] },
    ],
    languagesTitle: 'Spoken languages',
    languages: ['French, fluent', 'English, fluent', 'Arabic, native', 'Spanish, basic'],
  },
  contact: {
    title: 'Get in touch',
    body: 'I’m open to software and AI engineering roles in the south of France or remote.',
    email: 'brahimfilali758@gmail.com',
    location: 'Aix-en-Provence, France',
  },
  footer: 'Built with Astro. Hosted for free.',
  themeLabel: 'Switch theme',
};
