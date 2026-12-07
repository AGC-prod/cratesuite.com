export type IconKind = 'crate' | 'truenit' | 'reframe' | 'radon' | 'seshlog' | 'agc';

export type AppGroup = 'Flagship' | 'Film & Video' | 'Personal & Clinical' | 'Also';

export interface SuiteApp {
  slug: string;
  name: string;
  group: AppGroup;
  workingTitle?: boolean;
  summary: string;
  details: string[];
  features: string[];
  platform: string;
  status?: string;
  featured?: boolean;
  externalOnly?: boolean;
  externalUrl?: string;
  externalDomain?: string;
  accent: string;
  icon: IconKind;
}

export const STUDIO = {
  name: 'Crate Suite',
  description:
    'Crate is a boutique software development studio based in Los Angeles, CA.',
};

export const APP_GROUPS: { id: AppGroup; label: string }[] = [
  { id: 'Film & Video', label: 'Film & Video' },
  { id: 'Personal & Clinical', label: 'Personal & Clinical' },
  { id: 'Also', label: 'Also' },
];

export const APPS: SuiteApp[] = [
  {
    slug: 'crate',
    name: 'Crate',
    group: 'Flagship',
    summary:
      'Next-gen business and asset management software made especially for the film industry.',
    details: [
      'Crate is our flagship web platform—next-gen business and asset management software made especially for the film industry.',
      'It brings interactive billing, equipment inventory management, built-in document signatures, contractor management, and more into a single workspace.',
    ],
    features: [
      'Interactive billing, estimates, and invoicing',
      'Equipment and asset inventory management',
      'Built-in document signatures for agreements and deal memos',
      'Contractor and crew management',
    ],
    platform: 'Web',
    featured: true,
    externalUrl: 'https://trycrate.co',
    externalDomain: 'trycrate.co',
    accent: '#C48141',
    icon: 'crate',
  },
  {
    slug: 'truenit',
    name: 'TrueNit',
    group: 'Film & Video',
    summary:
      'A lightweight monitor calibration helper for on-set viewing.',
    details: [
      'TrueNit is a lightweight monitor calibration helper for on-set viewing.',
      'It measures your monitor with a colorimeter, builds a 3D LUT for its calibration slot, checks its own work, and keeps every LUT and report for every monitor you own.',
    ],
    features: [
      'Direct colorimeter measurement workflow',
      '3D LUT generation for monitor calibration slots',
      'Automated post-calibration verification pass',
      'Per-monitor archive of every LUT and report',
    ],
    platform: 'macOS',
    externalUrl: 'https://truenit.app',
    externalDomain: 'truenit.app',
    accent: '#007AFF',
    icon: 'truenit',
  },
  {
    slug: 'reframeengine',
    name: 'ReframeEngine',
    group: 'Film & Video',
    summary:
      'Drop a cut. Deliver every ratio. Create painless multi-aspect exports for every platform.',
    details: [
      'ReframeEngine takes a finished video and automatically reframes it for multiple aspect ratios—so delivering vertical, square, and portrait cuts doesn’t mean re-keyframing every shot by hand.',
    ],
    features: [
      'Subject-aware automatic reframing',
      'Multi-aspect-ratio delivery (16:9, 9:16, 4:5, 1:1)',
      'One-click export workflow',
    ],
    platform: 'macOS · iPadOS · iOS',
    status: 'In development',
    externalUrl: 'https://reframeengine.app',
    externalDomain: 'reframeengine.app',
    accent: '#059669',
    icon: 'reframe',
  },
  {
    slug: 'radon-m',
    name: 'RADON-M',
    group: 'Film & Video',
    summary:
      'Audio-synced CRT distortion and visual degradation effects and transitions plugin for OFX.',
    details: [
      'An OpenFX plugin for adding gritty, analog CRT distortion and visual degradation directly inside your NLE or compositor—driven by your audio track.',
      'Use it as a continuous look or as audio-reactive transitions between cuts.',
    ],
    features: [
      'Audio-synced distortion and modulation',
      'CRT scanline, chroma, and signal degradation effects',
      'Works as both effects and transitions in OFX hosts',
    ],
    platform: 'OFX Plugin',
    status: 'In development',
    accent: '#E11D48',
    icon: 'radon',
  },
  {
    slug: 'seshlog',
    name: 'Seshlog',
    group: 'Personal & Clinical',
    workingTitle: true,
    summary:
      'Track your practicum hours and auto-transcribe your therapy sessions directly into progress notes, securely on your device.',
    details: [
      'Seshlog (working title) helps trainees and clinicians log practicum hours and turn therapy session recordings into structured progress notes.',
      'Everything runs locally on your device so sensitive client audio and transcripts never leave your hardware.',
    ],
    features: [
      'Practicum hour tracking by category',
      'Automatic local transcription into progress notes',
      'Strictly on-device processing—no cloud uploads',
    ],
    platform: 'iOS · On-device',
    status: 'In development',
    accent: '#7C3AED',
    icon: 'seshlog',
  },
  {
    slug: 'a-good-cause',
    name: 'A Good Cause LLC',
    group: 'Also',
    externalOnly: true,
    summary:
      'Not an app. High-end video production and cinema equipment rentals.',
    details: [],
    features: [],
    platform: 'Los Angeles, CA',
    externalUrl: 'https://agoodcause.xyz',
    externalDomain: 'agoodcause.xyz',
    accent: '#EAB308',
    icon: 'agc',
  },
];
