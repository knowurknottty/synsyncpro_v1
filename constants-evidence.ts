import type { ProtocolEvidenceSpec } from './src/types/spec-protocol-evidence';

export const PROTOCOL_EVIDENCE: Record<string, ProtocolEvidenceSpec> = {
  deep_sleep_delta: {
    protocolId: 'deep_sleep_delta',
    primaryOutcome: 'Shorter sleep latency and increased deep sleep (N3) duration',
    secondaryOutcomes: ['Improved next-day alertness'],
    mechanismSummary:
      'Low-frequency delta entrainment plus slow oscillation modulation intended to support slow-wave sleep dynamics.',
    evidenceLevel: 'I',
    evidenceGrade: 'A',
    sources: [
      // Fill from real citations only, e.g. Marshall et al. slow-wave sleep work.
      // { id: 'marshall-2006-sws', type: 'RCT', citation: 'Marshall et al. 2006, Nature', doiOrUrl: 'https://doi.org/...' }
    ],
    claimGuardrails: [
      {
        id: 'deep-sleep',
        claim: 'Improves deep sleep',
        allowedWording: [
          'may increase time spent in deep sleep',
          'may help you fall asleep faster',
          'may support more restorative sleep'
        ],
        forbiddenWording: [
          'guarantees cure for insomnia',
          'replaces medical treatment for sleep apnea',
          'cures all sleep disorders'
        ],
        rationale: 'Avoid over-claiming beyond published delta/slow-wave sleep entrainment literature.',
      },
    ],
    flags: {
      mixedEvidence: false,
      speculativeMechanism: false,
      offLabel: false,
    },
    validatedPopulations: ['adults with insomnia symptoms', 'healthy adults with sleep difficulties'],
    excludedPopulations: ['untreated sleep apnea without medical care', 'children without clinician oversight'],
    // effectSizeEstimates and doseResponseNotes intentionally omitted until populated from real data.
  },

  // anxiety_relief_v4, focus_v5_professional, etc. to be added in later batches.
};

/**
 * Public evidence bands — the 3-band taxonomy the landing page promises.
 * Internal Levels I–V remain the fine-grained scale; every public surface
 * must label protocols with these bands so landing and app agree
 * (evidence-band audit Finding 1, remediated 2026-10-21).
 *   Levels I–II  → research-backed
 *   Levels III–IV → experimental
 *   Level V      → exploratory
 */
export type PublicEvidenceBand = 'research-backed' | 'experimental' | 'exploratory';

export const PUBLIC_EVIDENCE_BANDS: Record<string, PublicEvidenceBand> = {
  I: 'research-backed',
  II: 'research-backed',
  III: 'experimental',
  IV: 'experimental',
  V: 'exploratory',
};

export function publicEvidenceBand(level?: string | null): PublicEvidenceBand | null {
  if (!level) return null;
  return PUBLIC_EVIDENCE_BANDS[level] ?? null;
}

/**
 * SUPERSEDED as the public scale (2026-12-24, SCALE-REVISION.md):
 * the canonical public scale is now Grade 1–3 (Arabic, ascending),
 * stamped 2026-12-21 — Grade 1 = similar-study confidence; Grade 2 =
 * >=1 directly-matching peer-reviewed study attached + reachable;
 * Grade 3 = >=3 attached + reachable. PUBLIC_EVIDENCE_BANDS remains
 * as a legacy derivation over internal Levels I–V during migration
 * only; per-protocol grades live in
 * src/specs/protocol-grade-registry.ts. No protocol currently holds a
 * confirmed Grade 1–3 — attachment is 0/101 reachable in the audited
 * record and adjudication is pending. See SCALE-REVISION.md for the
 * full per-protocol migration table.
 */
export type EvidenceGrade = 1 | 2 | 3;
