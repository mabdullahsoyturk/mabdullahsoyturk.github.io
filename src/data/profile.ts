// All site content lives in this file. Edit it, run `npm run dev`, and the page updates.
// Links inside strings are not supported on purpose; use the `links` fields instead.

export const profile = {
  name: 'Muhammet Soyturk',
  role: 'Software Engineer',
  focus: 'Python libraries · Mathematical optimization · High‑performance computing',
  location: 'Braunschweig, Germany',
  photo: '/photo-portrait.jpeg',
  summary: [
    'I like building tools that are fast and pleasant to use, and platforms that enable solving problems at scale.',
  ],
  email: 'muhammetabdullahsoyturk@gmail.com',
  github: 'https://github.com/mabdullahsoyturk',
  linkedin: 'https://www.linkedin.com/in/muhammetsoyturk',
  scholar: 'https://scholar.google.com/citations?user=etoOwyMAAAAJ',
  resume: '/Resume.pdf',
};

export const skills = [
  {
    area: 'Languages',
    items: ['Python', 'C++', 'Rust', 'CUDA', 'GAMS'],
  },
  {
    area: 'Backend & delivery',
    items: ['FastAPI', 'Docker', 'Kubernetes', 'Helm', 'PostgreSQL', 'MongoDB', 'RabbitMQ'],
  },
  {
    area: 'HPC & ML',
    items: ['PyTorch', 'MPI', 'NCCL', 'gem5'],
  },
];

export type Experience = {
  role: string;
  org: string;
  location: string;
  period: string;
  points: string[];
  tech: string[];
};

export const experience: Experience[] = [
  {
    role: 'Software Engineer',
    org: 'GAMS Software GmbH',
    location: 'Braunschweig, Germany',
    period: 'Feb 2023 – Present',
    points: [
      'I am the maintainer of GAMSPy, the open-source Python library for algebraic modeling.',
      'I am also developing and administrating GAMS Engine, a SaaS platform to solve mathematical optimization problems at scale.',
    ],
    tech: ['Python', 'FastAPI', 'GAMS', 'Docker', 'Kubernetes', 'Helm'],
  },
  {
    role: 'Research Intern',
    org: 'RIKEN Center for Computational Science',
    location: 'Kobe, Japan',
    period: 'Jun 2022 – Feb 2023',
    points: [
      'Developed an adaptive pipeline-parallel training scheme for large-scale transformer models.',
      'This work was published at SC ’25, the leading high-performance computing conference.',
    ],
    tech: ['Python', 'PyTorch', 'C++'],
  },
  {
    role: 'Research & Teaching Assistant',
    org: 'Koç University',
    location: 'Istanbul, Türkiye',
    period: 'Sep 2020 – Dec 2022',
    points: [
      'Built ComScribe, a tool that monitors collective and point-to-point communication between GPUs; published at Euro-Par 2021 workshops.',
      'Teaching assistant for Software Engineering and Advanced Programming.',
    ],
    tech: ['CUDA', 'C++', 'Python', 'NCCL', 'MPI'],
  },
  {
    role: 'Research Intern',
    org: 'Bilkent University',
    location: 'Ankara, Türkiye',
    period: 'Feb – May 2020',
    points: ['Worked on graph accelerator design for graph analytics and big data applications.'],
    tech: ['Python', 'C++'],
  },
  {
    role: 'Research Intern',
    org: 'Barcelona Supercomputing Center',
    location: 'Barcelona, Spain',
    period: 'Jun – Sep 2019',
    points: [
      'Extended the gem5 simulator to inject soft and hard faults into different cache levels.',
      'Ran fault-injection experiments on task-parallel programs on undervolted hardware and published the results.',
    ],
    tech: ['C++', 'Python', 'gem5'],
  },
  {
    role: 'Software Developer',
    org: 'Senfonico',
    location: 'Istanbul, Türkiye',
    period: 'Jun – Nov 2018',
    points: ['Built WordPress plugins and responsive interfaces for corporate websites, including Rönesans Holding.'],
    tech: ['PHP', 'JavaScript', 'MySQL'],
  },
];

export type Project = {
  name: string;
  description: string;
  tech: string[];
  links: { label: string; href: string }[];
  featured?: boolean;
};

export const projects: Project[] = [
  {
    name: 'GAMSPy',
    description:
      'Fast algebraic modeling and mathematical optimization package in Python. I lead its development, from language design to packaging and cloud backends.',
    tech: ['Python', 'C', 'GAMS'],
    links: [
      { label: 'GitHub', href: 'https://github.com/GAMS-dev/gamspy' },
      { label: 'Docs', href: 'https://gamspy.readthedocs.io/' },
      { label: 'PyPI', href: 'https://pypi.org/project/gamspy/' },
    ],
    featured: true,
  },
  {
    name: 'kirimi',
    description:
      'A fast, streaming multipart/form-data parser for Python written in Rust. Drop-in replacement for `multipart`, faster in every benchmark scenario (up to 7.6×).',
    tech: ['Rust', 'Python'],
    links: [
      { label: 'GitHub', href: 'https://github.com/mabdullahsoyturk/kirimi' },
      { label: 'Docs', href: 'https://mabdullahsoyturk.github.io/kirimi/' },
      { label: 'PyPI', href: 'https://pypi.org/project/kirimi-multipart/' },
    ],
    featured: true,
  },
  {
    name: 'GDX Analyzer',
    description:
      'VS Code extension to browse, chart and compare GAMS GDX data files, with Git-history diffs, Excel and Python export, and read-only access for AI agents. Runs in VS Code for the Web.',
    tech: ['TypeScript', 'VS Code'],
    links: [
      { label: 'GitHub', href: 'https://github.com/mabdullahsoyturk/GDX-Analyzer' },
      { label: 'Marketplace', href: 'https://marketplace.visualstudio.com/items?itemName=muhammet-soyturk.gdx-analyzer' },
    ],
    featured: true,
  },
  {
    name: 'ComScribe',
    description:
      'Identifies communication among all GPU–GPU and CPU–GPU pairs in a single-node multi-GPU system, for both NCCL collectives and CUDA memory copies.',
    tech: ['C++', 'CUDA', 'NCCL'],
    links: [
      { label: 'GitHub', href: 'https://github.com/ParCoreLab/ComScribe' },
      { label: 'Paper', href: 'https://arxiv.org/abs/2110.10401' },
    ],
  },
  {
    name: 'docstring-checker',
    description:
      'Zero-dependency pre-commit hook that makes every public Python API carry a usage example in its docstring.',
    tech: ['Python'],
    links: [{ label: 'GitHub', href: 'https://github.com/mabdullahsoyturk/docstring-checker' }],
  },
  {
    name: 'trading-bot',
    description:
      'Crypto trading bot for Binance based on an engulfing-candle strategy with an EMA trend filter and ATR-based limits, plus a backtesting package for evaluating strategies.',
    tech: ['Python'],
    links: [{ label: 'GitHub', href: 'https://github.com/mabdullahsoyturk/trading-bot' }],
  },
];

export const publications = [
  {
    title: 'Balanced and Elastic End-to-end Training of Dynamic LLMs',
    authors: 'M. Wahib, M. A. Soytürk, D. Unat',
    venue: 'SC ’25 · International Conference for High Performance Computing, Networking, Storage and Analysis',
    href: 'https://doi.org/10.1145/3712285.3759775',
  },
  {
    title: 'Monitoring Collective Communication Among GPUs',
    authors: 'M. A. Soytürk, P. Akhtar, E. Tezcan, D. Unat',
    venue: 'Euro-Par 2021: Parallel Processing Workshops',
    href: 'https://doi.org/10.1007/978-3-031-06156-1_4',
  },
  {
    title: 'Hardware Versus Software Fault Injection of Modern Undervolted SRAMs',
    authors: 'M. A. Soytürk, K. Parasyris, B. Salami, O. Unsal, G. Yalcin, L. B. Gomez',
    venue: 'arXiv preprint · 2019',
    href: 'https://arxiv.org/abs/1912.00154',
  },
];

export const talks = [
  { title: 'The Art of the Optimal: A Pythonic Approach to Complex Decision Making', event: 'PyCon DE', year: '2026' },
  { title: 'GAMSPy – A Glue Between High Performance Optimization and Convenience', event: 'European Conference on Operational Research (EURO)', year: '2025' },
  { title: 'GAMSPy – Where Convenience Meets Performance', event: 'International Conference on Operations Research (OR)', year: '2024' },
];

export const education = [
  {
    degree: 'MSc, Computer Science',
    school: 'Koç University',
    period: '2020 – 2022',
    note: 'Thesis: Elastic Pipeline Load Balancing for Dynamic DNNs',
  },
  {
    degree: 'BSc, Computer Engineering',
    school: 'Abdullah Gül University',
    period: '2015 – 2020',
    note: 'Included a semester of academic English at the University of St. Thomas, Minnesota',
  },
];

export const recognition = ['Finalist, ICPC Turkey', 'Finalist, ITU Competitive Programming Contest'];
