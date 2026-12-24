# Scale Revision — ONE Public Grade 1–3 Scale

**Landed:** 2026-12-24, branch `synmuse/scale-revision-20261224`, off merged main
`c7cee347` (evidence-band remediation merge, PR #2).
**Authorized:** Kirk Brown, 2026-12-24 — "upgrade to the latest scale revision."
**Rubric stamped:** Kirk Brown, 2026-12-21 (`STAMP-DISPOSITION-20261221.md`,
SynSync evidence audit run 2026-12-16). **Ground truth:** that audit's
`AUDIT-REPORT.md` + `registry.csv` (101 protocols) joined to the canonical
PWA specs (107 protocols) read from merged main.

## The canonical scale (the only public scale)

| Grade | Meaning |
|---|---|
| **Grade 1** | Similar-study confidence it should work (Kirk's Grade I, 2026-12-16). |
| **Grade 2** | ≥1 directly-matching peer-reviewed study **attached + reachable**. |
| **Grade 3** | ≥3 peer-reviewed studies **attached + reachable**, pointing to effectiveness and efficiency (Kirk's Grade III). |
| *(no grade)* | **Functional — verified by measurement**: calibration/Setup protocols carry no evidence grade. |
| *(no grade)* | **Ungraded**: the evidence is not attached yet. Stated plainly, never dressed up. |

Public surfaces show **Grade 1–3 + the speculative flag** only. Arabic
numerals, ascending in strength.

## Reconciliation — how the conflicting scales were resolved

Three systems coexisted and contradicted each other:

1. **Level I–V** (`evidenceLevel` in the specs; `src/labels.ts`): I = strongest
   ("Multiple high-quality RCTs"), V = exploratory. Roman, descending numerals.
2. **October public 3-band mapping** (`constants-evidence.ts`, landed with the
   2026-10-21 remediation): I–II research-backed / III–IV experimental /
   V exploratory. A re-bucketing of the same legacy Levels — it relabeled
   assertions; it never measured whether any evidence was actually attached.
3. **Kirk's Grade I–III** (2026-12-16): Grade I = similar-study confidence;
   Grade III = ≥3 peer-reviewed studies. Roman, **ascending** — the opposite
   direction from Level I–V, and a different instrument: Kirk-III is a count
   threshold on attached studies, Kirk-I is a similarity judgment. Level III
   ("Moderate") and Kirk-III (≥3 studies) are not the same claim at all.

**Resolution (stamped 2026-12-21, applied here):** keep ONE public scale —
Arabic Grade 1–3, ascending — built from Kirk's two definitions with one
interpolation (Grade 2 = ≥1 attached + reachable study, the audit's
interpolation, adopted in the stamp). The Roman collision is killed by
retiring the Roman direction, not by picking a winner. The October bands are
superseded as the public scale (retained in code as a legacy derivation
during migration). `evidenceGrade` A–D is **retired**: it was perfectly
correlated with Level (I=A, II=B, III=C, IV/V=D) — a second scale carrying
no information. Level I–V becomes an **internal legacy field** during
migration; it is preserved in the registry below for traceability and is
not a public claim.

## Migration rules applied

1. A grade confirms only from **attached + reachable** evidence in the record.
   Prose citations without a DOI/URL are unreachable and confirm nothing.
2. **No protocol was upgraded.** Confirmed Grade 1–3 at landing: **none** —
   attachment in the audited record is 0/101 reachable, and no protocol has
   ≥3 attached studies, so Grade 3 is empty by evidence, not by caution.
3. The audit's provisional re-grade is the migration baseline, unchanged:
   candidate-Grade-1 ×9, ungraded-pending ×86, ungraded (placeholder) ×4,
   functional ×2 — plus the 6 PWA-only protocols, ungraded-pending per
   Decision 3 of the stamp.
4. Calibration/Setup protocols (`stereo_verify_test`, `iapf_detection`) are
   **functional — verified by measurement**, no evidence grade. (In the
   canonical spec, `stereo_verify_test` literally carries
   `evidenceLevel: 'Setup'`; the audit crosswalk had carried it as II.)
5. Speculative flag = legacy Levels IV–V (the audit's category definition),
   carried forward as a flag, not a grade.
6. Reachable DOIs that exist in `src/specs/protocol-evidence-registry.ts`
   (deep_sleep_delta ×2; anxiety_relief_v4 ×1; focus_v5_professional ×1) are
   recorded in the registry basis text as evidence toward Grade 2 — **not**
   counted as Grade 2 until direct-match adjudication is done.
7. Zero citations were fabricated, and no citation was attached by this
   migration. DOI-attach remains gated on the bibliography root grant
   (Decision 5, 2026-12-21).

## Outcome counts (107 canonical protocols)

| New status | Count |
|---|---|
| Grade 1 / 2 / 3 — confirmed | **0** |
| Grade 1 candidate — pending attachment + similarity adjudication | 9 |
| Ungraded — pending attachment | 92 |
| Ungraded — placeholder citation | 4 |
| Functional — verified by measurement (no grade) | 2 |

## What changed in code

- **Added** `src/specs/protocol-grade-registry.ts` — the canonical registry:
  rubric, per-protocol grade/status/speculative flag/basis for all 107.
- **Added** this file — rationale, reconciliation, and the full table below.
- `src/labels.ts` — **additive only**: `GRADE_LABELS`, `getGradeLabel`,
  `UNGRADED_EVIDENCE_LABEL`, `FUNCTIONAL_EVIDENCE_LABEL` appended beside the
  legacy `EVIDENCE_LABELS`. No existing export changed.
- `constants-evidence.ts` — **comment + type only**: the October bands are
  marked superseded as the public scale; `EvidenceGrade` type added. The
  `PUBLIC_EVIDENCE_BANDS` behavior is unchanged during migration.
- Spec files' `evidenceLevel` fields are **untouched** (internal legacy).

## Follow-on queue (not done here)

- DOI-attach for the 221 canonical citations (seed: the 9 catalog matches);
  blocked beyond the seed set on the bibliography root grant.
- Similarity adjudication for the 9 Grade 1 candidates; direct-match
  adjudication for the 3 evidence-registry DOI protocols.
- Evidence-registry id drift to fix: `neurorecovery_peniston` (spec id:
  `neuro_recovery`), `neuroshiver_gamma` and `schumann_resonance_7_83`
  (no canonical spec ids; nearest spec id: `schumann_sync`).
- Remove the retired `evidenceGrade: 'A'` field from the
  `deep_sleep_delta` entry in `constants-evidence.ts` (type change — separate pass).
- Regenerate the Studio dataset from the canonical specs (Astra lane,
  sequenced after the remediation merge — which has now landed).
- Verification note: this branch was authored through the GitHub connector
  and verified by read-back. Run `npm test`, `npm run type-check`, and
  `npm run validate:protocols` before merging this branch.

## Full migration table — old → new, every protocol

| Protocol | Name | Legacy Level (internal) | New Grade | Status | Basis |
|---|---|---|---|---|---|
| `acsw` | ACSW — Adaptive Closed-Loop Slow-Wave Sleep Enhancement | II | — | Ungraded (pending attachment) | Prose citation only, unreachable (no DOI/URL). |
| `acute_craving` | Acute Craving Intervention | III | — | Ungraded (pending attachment) | Prose citation only, unreachable (no DOI/URL). |
| `acute_stress_reset` | Acute Stress Reset | II | — | Grade 1 candidate (pending) | Catalog DOI match in synsync-studies pile; attach + similarity adjudication required. |
| `adhd_v5_focus` | ADHD Focus Protocol v5.0 | II | — | Ungraded (pending attachment) | Prose citation only, unreachable (no DOI/URL). |
| `anger_resolution` | Anger Resolution Protocol | II | — | Ungraded (pending attachment) | Prose citation only, unreachable (no DOI/URL). |
| `anxiety_relief_v4` | Anxiety Relief v4 (Theta Relaxation) | II | — | Grade 1 candidate (pending) | Catalog DOI match in synsync-studies pile; attach + similarity adjudication required. |
| `atb_10` | ATB-10 — Alpha-Theta Bridge Creative Flow | II | — | Ungraded (pending attachment) | Prose citation only, unreachable (no DOI/URL). |
| `athletic_confidence` | Athletic Confidence Amplifier | II | — | Ungraded (pending attachment) | Prose citation only, unreachable (no DOI/URL). |
| `baroreflex_sensitivity` | Baroreflex Sensitivity Enhancement Protocol v5.0 | II | — | Ungraded (pending attachment) | PWA-only protocol; no reachable DOI. |
| `cellular_cleansing` | Cellular Cleansing | III | — | Ungraded (pending attachment) | Prose citation only, unreachable (no DOI/URL). |
| `cellular_regeneration` | Cellular Regeneration Activator | III | — | Ungraded (pending attachment) | Prose citation only, unreachable (no DOI/URL). |
| `circadian_master` | Circadian Rhythm Master | II | — | Ungraded (pending attachment) | Prose citation only, unreachable (no DOI/URL). |
| `circadian_reset` | Circadian Rhythm Reset Protocol | III | — | Ungraded (pending attachment) | Prose citation only, unreachable (no DOI/URL). |
| `communication_clarity` | Communication Clarity | II | — | Grade 1 candidate (pending) | Catalog DOI match in synsync-studies pile; attach + similarity adjudication required. |
| `confidence_builder` | Confidence Builder | II | — | Grade 1 candidate (pending) | Catalog DOI match in synsync-studies pile; attach + similarity adjudication required. |
| `confidence_rebuild` | Confidence Rebuilding | II | — | Ungraded (pending attachment) | Prose citation only, unreachable (no DOI/URL). |
| `craving_interrupter` | Craving Interrupter | III | — | Ungraded (pending attachment) | Prose citation only, unreachable (no DOI/URL). |
| `creative_flow_inducer` | Creative Flow Inducer | III | — | Ungraded (pending attachment) | Prose citation only, unreachable (no DOI/URL). |
| `cross_frequency_coupling` | Cross-Frequency Coupling | IV | — | Ungraded (pending attachment) | Prose citation only, unreachable (no DOI/URL). |
| `deep_meditation_spiritual` | Deep Meditation | II | — | Ungraded (pending attachment) | Prose citation only, unreachable (no DOI/URL). |
| `deep_relaxation_theta` | Sensory Enhancement Deep | II | — | Ungraded (pending attachment) | Prose citation only, unreachable (no DOI/URL). |
| `deep_sleep_delta` | Deep Sleep Delta Protocol | I | — | Ungraded (pending attachment) | Prose citation unreachable; 2 reachable DOIs in evidence registry, adjudication pending. |
| `deep_sleep_v4` | Deep Sleep Optimization v4 | II | — | Ungraded (pending attachment) | Prose citation only, unreachable (no DOI/URL). |
| `dmt_gateway` | DMT Gateway (40Hz Gamma & Infrasound) | V | — | Ungraded (pending attachment) | Prose citation only, unreachable (no DOI/URL). |
| `ego_boundary_softener` | Ego Boundary Softening | III | — | Ungraded (pending attachment) | Prose citation only, unreachable (no DOI/URL). |
| `emotional_openness_portal` | Emotional Openness Portal | II | — | Ungraded (pending attachment) | Prose citation only, unreachable (no DOI/URL). |
| `emotional_processing` | Emotional Processing & Release | II | — | Ungraded (pending attachment) | Prose citation only, unreachable (no DOI/URL). |
| `empathic_resonance` | Empathic Resonance | III | — | Ungraded (pending attachment) | Prose citation only, unreachable (no DOI/URL). |
| `empathy_deepener` | Empathy Deepener | II | — | Ungraded (pending attachment) | Prose citation only, unreachable (no DOI/URL). |
| `empathy_expansion_gamma_coherence` | Empathy Amplifier | II | — | Ungraded (pending attachment) | Prose citation only, unreachable (no DOI/URL). |
| `endurance_enhancer` | Endurance Enhancer | II | — | Ungraded (pending attachment) | Prose citation only, unreachable (no DOI/URL). |
| `entactic_warmth_love_frequency` | Entactic Warmth & Heart Opening | III | — | Ungraded (pending attachment) | Prose citation only, unreachable (no DOI/URL). |
| `fear_extinction` | Fear Extinction | II | — | Ungraded (pending attachment) | Prose citation only, unreachable (no DOI/URL). |
| `flow_1_ignition` | Flow 1: Ignition — Beta Warm-Up | III | — | Ungraded (pending attachment) | Prose citation only, unreachable (no DOI/URL). |
| `flow_2_struggle` | Flow 2: Struggle — Focused Load | III | — | Ungraded (pending attachment) | Prose citation only, unreachable (no DOI/URL). |
| `flow_3_release` | Flow 3: Release — Alpha-Theta Drop | III | — | Ungraded (pending attachment) | Prose citation only, unreachable (no DOI/URL). |
| `flow_4_flow` | Flow 4: Flow — Gamma Sustain | III | — | Ungraded (pending attachment) | Prose citation only, unreachable (no DOI/URL). |
| `flow_5_harvest` | Flow 5: Harvest — Integration | II | — | Ungraded (pending attachment) | Prose citation only, unreachable (no DOI/URL). |
| `focus_v5_professional` | Professional Focus Protocol v5.0 | II | — | Grade 1 candidate (pending) | Catalog DOI match in synsync-studies pile; attach + similarity adjudication required. |
| `gamma_v4_flow_state_insight` | Gamma v4: Flow State Insight | II | — | Ungraded (pending attachment) | Prose citation only, unreachable (no DOI/URL). |
| `geometric_visual_gateway` | Geometric Visual Gateway | III | — | Ungraded (pending attachment) | Prose citation only, unreachable (no DOI/URL). |
| `gmu_15` | GMU-1.5 — Grounding & Manifestation Ultra-Low Frequency | III | — | Ungraded (pending attachment) | Prose citation only, unreachable (no DOI/URL). |
| `gratitude_presence` | Gratitude & Presence | III | — | Ungraded (pending attachment) | Prose citation only, unreachable (no DOI/URL). |
| `hci_639` | HCI-639 — Heart-Centered Coherence Isochronic | III | — | Ungraded (pending attachment) | Prose citation only, unreachable (no DOI/URL). |
| `hrv_boost` | HRV Boost Optimizer Protocol v5.0 | II | — | Ungraded (pending attachment) | PWA-only protocol; no reachable DOI. |
| `hyperfocus_ultimate_concentration` | Hyperfocus State | III | — | Ungraded (pending attachment) | Prose citation only, unreachable (no DOI/URL). |
| `iapf_detection` | Individual Alpha Peak Frequency (IAPF) Detection | II | — | Functional — no grade | Calibration/Setup — verified by measurement. |
| `infraslow_oscillation_research` | Infraslow Oscillation Training | IV | — | Ungraded (pending attachment) | Prose citation only, unreachable (no DOI/URL). |
| `interbrain_sync` | Interbrain Synchronization | II | — | Ungraded (pending attachment) | Prose citation only, unreachable (no DOI/URL). |
| `introspection_insight_alpha_theta` | Introspection & Self-Discovery | II | — | Ungraded (pending attachment) | Prose citation only, unreachable (no DOI/URL). |
| `iso_alertness_burst` | ISO: Alertness Burst | II | — | Ungraded (pending attachment) | Prose citation only, unreachable (no DOI/URL). |
| `iso_breathing_pacing` | ISO: Breathing Support | II | — | Ungraded (pending attachment) | Prose citation only, unreachable (no DOI/URL). |
| `iso_distraction_relief` | ISO: Discomfort Relief | II | — | Ungraded (pending attachment) | Prose citation only, unreachable (no DOI/URL). |
| `iso_energy_hype` | ISO: Energy Hype | II | — | Ungraded (pending attachment) | Prose citation only, unreachable (no DOI/URL). |
| `iso_focus_block` | ISO: Focus Block | II | — | Ungraded (pending attachment) | Prose citation only, unreachable (no DOI/URL). |
| `iso_meditation_anchor` | ISO: Meditation Anchor | II | — | Ungraded (pending attachment) | Prose citation only, unreachable (no DOI/URL). |
| `iso_settle_calm` | ISO: Settle & Calm | II | — | Ungraded (pending attachment) | Prose citation only, unreachable (no DOI/URL). |
| `iso_sleep_onset` | ISO: Sleep Onset | II | — | Grade 1 candidate (pending) | Catalog DOI match in synsync-studies pile; attach + similarity adjudication required. |
| `learning_v5_deep` | Learning Consolidation Protocol v5.0 | II | — | Ungraded (pending attachment) | Prose citation only, unreachable (no DOI/URL). |
| `liver_detox_vibration` | Liver Detox Resonance | III | — | Ungraded (pending attachment) | Prose citation only, unreachable (no DOI/URL). |
| `lucid_dream_induction` | Lucid Dream Induction | III | — | Ungraded (pending attachment) | Prose citation only, unreachable (no DOI/URL). |
| `meditation_v4` | Meditation Deepening v4 | II | — | Ungraded (pending attachment) | Prose citation only, unreachable (no DOI/URL). |
| `meta_learning_v5` | Meta-Learning Prime Protocol v5.0 | II | — | Ungraded (placeholder citation) | Citation is a topic label, not an identifiable paper. |
| `mgs_40` | MGS-40 — Multimodal Gamma Synchrony (40 Hz) | II | — | Ungraded (pending attachment) | Prose citation only, unreachable (no DOI/URL). |
| `mood_elevator_v4` | Mood Elevator v4 (Depression Countermeasures) | II | — | Grade 1 candidate (pending) | Catalog DOI match in synsync-studies pile; attach + similarity adjudication required. |
| `motivation_dopamine_drive` | Motivation Amplifier | II | — | Ungraded (pending attachment) | Prose citation only, unreachable (no DOI/URL). |
| `motivation_rebuilder` | Motivation Rebuilder | II | — | Ungraded (pending attachment) | Prose citation only, unreachable (no DOI/URL). |
| `muscle_tension_release` | Muscle Tension Release | II | — | Ungraded (pending attachment) | Prose citation only, unreachable (no DOI/URL). |
| `musical_inspiration` | Musical Inspiration | IV | — | Ungraded (pending attachment) | Prose citation only, unreachable (no DOI/URL). |
| `mystical_experience_generator` | Mystical Experience Mimicry Protocol | III | — | Ungraded (pending attachment) | Prose citation only, unreachable (no DOI/URL). |
| `mystical_experience_protocol` | Mystical Experience Protocol | V | — | Ungraded (pending attachment) | Prose citation only, unreachable (no DOI/URL). |
| `nap_optimizer_20min` | 20-Minute Power Nap Optimizer | II | — | Ungraded (pending attachment) | Prose citation only, unreachable (no DOI/URL). |
| `neuro_analgesia` | NeuroAnalgesia (Chronic Pain Management) | II | — | Grade 1 candidate (pending) | Catalog DOI match in synsync-studies pile; attach + similarity adjudication required. |
| `neuro_focus_10` | NeuroFocus 10 | IV | — | Ungraded (pending attachment) | Prose citation only, unreachable (no DOI/URL). |
| `neuro_focus_12` | NeuroFocus 12 | IV | — | Ungraded (pending attachment) | Prose citation only, unreachable (no DOI/URL). |
| `neuro_focus_15` | NeuroFocus 15 | IV | — | Ungraded (pending attachment) | Prose citation only, unreachable (no DOI/URL). |
| `neuro_recovery` | NeuroRecovery (Addiction & Trauma Processing) | II | — | Ungraded (pending attachment) | Prose citation only, unreachable (no DOI/URL). |
| `neuroimmune_integration` | Neuroimmune Integration Protocol v5.0 | II | — | Ungraded (pending attachment) | PWA-only protocol; no reachable DOI. |
| `parasympathetic_dominance` | Parasympathetic Dominance Protocol v5.0 | II | — | Ungraded (pending attachment) | PWA-only protocol; no reachable DOI. |
| `pattern_recognition_v5` | Pattern Recognition Accelerator v5.0 | II | — | Ungraded (placeholder citation) | Citation is a topic label, not an identifiable paper. |
| `pineal_resonance_963` | Pineal Resonance (963Hz Activation) | V | — | Ungraded (pending attachment) | Prose citation only, unreachable (no DOI/URL). |
| `reaction_time_sharpener` | Reaction Time Sharpener | II | — | Ungraded (pending attachment) | Prose citation only, unreachable (no DOI/URL). |
| `recovery_accelerator` | Recovery Accelerator | II | — | Ungraded (pending attachment) | Prose citation only, unreachable (no DOI/URL). |
| `rem_sleep_enhancer` | REM Sleep Enhancement Protocol | II | — | Ungraded (pending attachment) | Prose citation only, unreachable (no DOI/URL). |
| `remote_viewing` | Remote Viewing Activation | IV | — | Ungraded (pending attachment) | Prose citation only, unreachable (no DOI/URL). |
| `reward_circuit_reset` | Dopamine Reset (Impulse Control) | III | — | Ungraded (pending attachment) | Prose citation only, unreachable (no DOI/URL). |
| `rf_hrv` | RF-HRV — Resonance Frequency HRV Biofeedback | I | — | Ungraded (pending attachment) | Prose citation only, unreachable (no DOI/URL). |
| `schumann_sync` | Schumann Sync | III | — | Ungraded (pending attachment) | Prose citation only, unreachable (no DOI/URL). |
| `shamanic_theta_journey` | Shamanic Theta Journey | IV | — | Ungraded (pending attachment) | Prose citation only, unreachable (no DOI/URL). |
| `sleep_maintenance` | Sleep Maintenance Protocol | III | — | Ungraded (placeholder citation) | Citation is a topic label, not an identifiable paper. |
| `smr_mu` | SMR-Mu — Sensorimotor Rhythm + Mu Suppression | II | — | Ungraded (pending attachment) | Prose citation only, unreachable (no DOI/URL). |
| `social_confidence_builder` | Social Confidence Builder | III | — | Ungraded (pending attachment) | Prose citation only, unreachable (no DOI/URL). |
| `social_ease_delta_theta` | Social Ease Protocol | II | — | Ungraded (pending attachment) | Prose citation only, unreachable (no DOI/URL). |
| `speaker_focus_isochronic` | Speaker Focus (Isochronic) | III | — | Ungraded (pending attachment) | Prose citation only, unreachable (no DOI/URL). |
| `speaker_relaxation_isochronic` | Speaker Relaxation (Isochronic) | III | — | Grade 1 candidate (pending) | Catalog DOI match in synsync-studies pile; attach + similarity adjudication required. |
| `stereo_verify_test` | Stereo Verification Test | Setup | — | Functional — no grade | Calibration/Setup — verified by measurement. |
| `sustained_focus_activator` | Sustained Focus (Stimulant Mimic) | II | — | Ungraded (pending attachment) | Prose citation only, unreachable (no DOI/URL). |
| `sympathetic_reset` | Sympathetic Reset Protocol v5.0 | III | — | Ungraded (pending attachment) | PWA-only protocol; no reachable DOI. |
| `tg_cfc` | TG-CFC — Theta-Gamma Cross-Frequency Coupling | II | — | Ungraded (pending attachment) | Prose citation only, unreachable (no DOI/URL). |
| `theta_meditation_deep` | Theta Deep Meditation | II | — | Ungraded (pending attachment) | Prose citation only, unreachable (no DOI/URL). |
| `ti_pbm` | TI-PBM — Temporal Interference + Photobiomodulation Hybrid | IV | — | Ungraded (pending attachment) | Prose citation only, unreachable (no DOI/URL). |
| `transcendental_gamma` | Transcendental Gamma Meditation | II | — | Ungraded (pending attachment) | Prose citation only, unreachable (no DOI/URL). |
| `vagal_tone_enhancement` | Vagal Tone Enhancement Protocol v5.0 | II | — | Ungraded (pending attachment) | PWA-only protocol; no reachable DOI. |
| `vagus_nerve_reset` | Vagus Nerve Reset | II | — | Ungraded (pending attachment) | Prose citation only, unreachable (no DOI/URL). |
| `vipassana_theta_alpha` | Vipassana Insight Meditation | II | — | Ungraded (pending attachment) | Prose citation only, unreachable (no DOI/URL). |
| `withdrawal_support` | Withdrawal Support Protocol | II | — | Ungraded (pending attachment) | Prose citation only, unreachable (no DOI/URL). |
| `working_memory_v5` | Working Memory Expansion Protocol v5.0 | II | — | Ungraded (placeholder citation) | Citation is a topic label, not an identifiable paper. |

*Generated from the canonical PWA specs on merged main `c7cee347` joined to
the 2026-12-16 evidence-audit registry. The machine-readable form of this
table is `src/specs/protocol-grade-registry.ts` (PROTOCOL_GRADES).*
