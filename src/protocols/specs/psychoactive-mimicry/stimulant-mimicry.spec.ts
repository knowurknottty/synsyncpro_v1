/**
 * SynSync Pro — Stimulant Mimicry Protocol Specs
 * =================================================
 * Category: stimulant_mimicry
 * Non-pharmacological protocols mimicking stimulant focus and motivation.
 * Beta-gamma entrainment for prefrontal activation without chemical crash.
 *
 * @version 2.0.0
 */

import type { ProtocolSpec } from '../../../audio/dsp/types';
import { phase } from '../../../audio/dsp/phase-builder';
import { CARRIERS, SOLFEGGIO } from '../../../audio/dsp/constants';

// ─── 2. Motivation Amplifier (Dopamine Drive) ──────────────────────
export const motivationDopamineDrive: ProtocolSpec = {
  id: 'motivation_dopamine_drive',
  name: 'Motivation Amplifier',
  category: 'stimulant_mimicry',
  version: '2.0.0',
  durationSeconds: 900,
  evidenceLevel: 'II',
  citations: [
    'Berridge, K.C. (2007) "The debate over dopamine\'s role in reward." Psychopharmacology',
    'Salamone, J.D. & Correa, M. (2012) "The mysterious motivational functions of mesolimbic dopamine." Neuron',
  ],
  usageGoal: 'Overcome procrastination without chemical rush. Targeted activation of nucleus accumbens motivation pathway.',
  algorithmDescription: '20Hz beta primary activation targeting ventral tegmental area → nucleus accumbens dopamine pathway. Harmonic stacking creates rich frequency environment for maximum dopaminergic drive. Multi-phase design: grounding → motivation ramp → sustained drive → action launch.',
  researchContext: 'Dopamine tone elevation in motivation circuits. 20Hz beta specifically activates the mesolimbic pathway responsible for "wanting" and goal-pursuit. Unlike stimulants, entrainment-based activation doesn\'t deplete dopamine stores.',
  targetBands: ['beta'],
  neurochemistryTargets: ['dopamine', 'norepinephrine'],
  phases: [
    phase(0, 'Intention Setting')
      .duration(120)
      .beat(10)
      .carrier(CARRIERS.warm)
      .noise('pink', 0.06)
      .noCarrierOctaves()
      .purpose('Brief alpha to set clear intention and goal before motivation activation')
      .build(),

    phase(1, 'Dopamine Ramp')
      .duration(180)
      .beat([10, 20])
      .carrier(CARRIERS.warm)
      .noise('pink', 0.04)
      .gentleCarrierOctaves()
      .harmonics()
      .spatial('rotate', 0.03)
      .purpose('Progressive beta ramp activating ventral tegmental → accumbens pathway')
      .build(),

    phase(2, 'Drive State')
      .duration(420)
      .beat(20)
      .carrier(CARRIERS.warm)
      .noise('pink', 0.03)
      .deepCarrierOctaves()
      .stochasticJitter(10)
      .harmonics()
      .spatial('rotate', 0.04)
      .purpose('Sustained 20Hz beta with full harmonic stack for maximum motivation drive')
      .build(),

    phase(3, 'Action Launch')
      .duration(180)
      .beat(20)
      .carrier(CARRIERS.bright)
      .noise('pink', 0.04)
      .gentleCarrierOctaves()
      .harmonics()
      .purpose('Maintain beta as session ends — launch directly into action without cooldown')
      .build(),
  ],
  breathwork: {
    name: 'Drive Breath',
    ratio: [2, 0, 2, 0],
    description: 'Sharp, energetic inhales. Short rapid cycles to activate sympathetic drive.',
    syncToBeat: false,
  },
  mantra: {
    phonetic: 'MOVE',
    pronunciation: 'moov (forceful)',
    tonality: 'commanding, energetic',
    meaning: 'Action potential — transform intention into movement NOW',
    repeatInterval: 10,
    delivery: 'internal',
  },
  contraindications: {
    absolute: ['Mania', 'Uncontrolled hypertension'],
    relative: ['Anxiety — energizing protocols may amplify', 'Cardiac conditions — sympathetic activation'],
    drugInteractions: ['Stimulants — additive', 'MAOIs — dopaminergic interaction'],
    specialPopulations: [],
  },
  expectedTimeline: 'Immediate: Motivation surge within 5 minutes. 3 weeks: Reliable anti-procrastination tool.',
  frequencyOfUse: 'As needed. Max 3 sessions/day.',
  masterGain: 0.82,
  sampleRate: 48000,
  bitDepth: 24,
  globalOctaveLayers: true,
};

// ─── Category Export ────────────────────────────────────────────────
export const STIMULANT_MIMICRY_SPECS: ProtocolSpec[] = [
  motivationDopamineDrive,
];
