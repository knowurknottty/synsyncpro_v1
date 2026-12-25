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

---

## Grading pass 2026-12-24 — the evidence join applied

**Authorized:** Kirk Brown, 2026-12-24 — merge the remediation, upgrade to
the latest scale revision, then run the big study. This pass consumes the
study's Seat 1 product; it does not re-research.
**Input:** `SYNSYNC-EVIDENCE-JOIN.md` (SynGold charter
`synsync-census-charter-20261224`, Seat 1): 89 of 221 canonical citations
verified identity-confirmed and reachable (live-resolved DOI/PMID); 96
citations now carry a resolved DOI/PMID; 59 of 107 protocols hold at
least one identity-confirmed citation; 5 hold at least three. This
supersedes the audit-era record this document was landed on (0/101
reachable), and with it the landing form of migration rules 1–2: a
citation in a protocol's own spec, identity-confirmed and resolved live
by the join, counts as attached + reachable for grading. The mechanical
DOI-attach into the spec files remains a separate step and is not
claimed here.

**Adjudication standard.** Each identity-confirmed citation was judged
against the protocol it is attached to, from the protocol's name-level
claim and the resolved paper's title:

- **Direct match** — the paper studies the protocol's own intervention
  class and its outcome domain. A review or meta-analysis counts as
  direct only when it evaluates that intervention class for that
  outcome domain.
- **Similar (adjacent)** — same mechanism, same phenomenon, or same
  outcome domain, but a different delivery or no intervention at all
  (mechanism and phenomenon papers land here). Similar evidence
  confirms Grade 1, never more.
- **Unrelated** — neither intervention nor outcome matches. Verified is
  not the same as supporting; unrelated citations confirm nothing.
- **Tier C never counts** (author-year-only matches; identity
  unproven), and neither do ambiguous matches with two candidate
  records.
- Where the record could not decide the call, the protocol is marked
  **ADJUDICATION-OPEN** rather than guessed.

**Outcome counts after this pass (107 canonical protocols)**

| New status | Count |
|---|---|
| Grade 3 — confirmed | 1 |
| Grade 2 — confirmed | 7 |
| Grade 1 — confirmed | 47 |
| Adjudication open | 7 |
| Ungraded — pending attachment (incl. 2 with adjudicated unrelated evidence) | 39 |
| Ungraded — placeholder citation | 4 |
| Functional — verified by measurement (no grade) | 2 |

This section supersedes the landing migration table's New Grade /
Status columns where they differ; the table above stands as the
landing record.

### Confirmed Grade 3 (1)

| Protocol | Direct-match evidence (identity-confirmed, reachable) |
|---|---|
| `rf_hrv` | Lehrer et al. 2003, HRV biofeedback increases baroreflex gain (10.1097/01.psy.0000089200.81962.19); Steffen et al. 2017, resonance-frequency breathing and HRV (10.3389/fpubh.2017.00222); Wheat & Larkin 2010, HRV biofeedback critical review (10.1007/s10484-010-9133-y) |

### Confirmed Grade 2 (7)

| Protocol | Direct-match evidence | Similar evidence / exclusions |
|---|---|---|
| `acsw` | Ngo et al. 2013, auditory closed-loop stimulation of the sleep slow oscillation (10.1016/j.neuron.2013.03.006); Papalambros et al. 2017 (cited 2020), acoustic enhancement of sleep slow oscillations (10.3389/fnhum.2017.00109) | Similar: Helfrich et al. 2019 (cited 2018), sleep dynamics mechanism (10.1038/s41467-019-11444-x) |
| `acute_stress_reset` | Garcia-Argibay et al. 2019, meta-analysis of binaural auditory beats including anxiety outcomes (10.1007/s00426-018-1066-8) | Excluded: Padmanabhan 2005 (Tier C, identity unproven) |
| `anxiety_relief_v4` | Chaieb et al. 2015, auditory beat stimulation and mood states (10.3389/fpsyt.2015.00070) | Excluded: Padmanabhan 2005 (Tier C); Garcia-Argibay 2019 (ambiguous, two candidate records) |
| `deep_sleep_v4` | Ngo et al. 2013, auditory closed-loop stimulation of sleep slow oscillations (10.1016/j.neuron.2013.03.006) | Similar: Marshall et al. 2006, electrical slow-oscillation stimulation in sleep (10.1038/nature05278) |
| `mgs_40` | Iaccarino et al. 2016, gamma frequency entrainment (10.1038/nature20587); Martorell et al. 2019, multi-sensory gamma stimulation (10.1016/j.cell.2019.02.014) | Similar: Garcia-Argibay et al. 2019 binaural-beats meta-analysis (10.1007/s00426-018-1066-8). Direct evidence is from Alzheimer-model animals, not human trials |
| `mood_elevator_v4` | Chaieb et al. 2015, auditory beat stimulation and mood states (10.3389/fpsyt.2015.00070) | — |
| `ti_pbm` | Grossman et al. 2017, noninvasive deep brain stimulation via temporally interfering electric fields (10.1016/j.cell.2017.05.024) | Similar: Cassano et al. 2018 (cited 2019), transcranial photobiomodulation for depression (10.1089/pho.2018.4490). No verified study tests the TI+PBM combination itself |

### Confirmed Grade 1 (47)

Similar-study evidence only — identity-confirmed and reachable, but no
direct-match study. Identifiers are DOI unless marked PMID.

| Protocol | Similar-study evidence | Note |
|---|---|---|
| `acute_craving` | Goldstein & Volkow 2011 (10.1038/nrn3119) | Addiction neurobiology review; no intervention. 1 of 2 citations verified |
| `anger_resolution` | Davidson 2000 (10.1126/science.289.5479.591) | Emotion-regulation circuitry; mechanism only. 1 of 2 verified |
| `atb_10` | Egner & Gruzelier 2003 (10.1097/01.wnr.0000081875.45938.d1) | Alpha-theta neurofeedback and musical performance; delivery differs. 1 of 4 verified |
| `cellular_cleansing` | Iaccarino et al. 2016 (10.1038/nature20587); Martorell et al. 2019 (10.1016/j.cell.2019.02.014) | Gamma entrainment clears amyloid in Alzheimer-model animals; the cleansing claim itself is untested |
| `cellular_regeneration` | Iaccarino et al. 2016 (10.1038/nature20587); Marzbani et al. 2016 (10.15412/j.bcn.03070208) | Neither study tests a regeneration outcome |
| `craving_interrupter` | Goldstein & Volkow 2011 (10.1038/nrn3119) | Mechanism review; no intervention |
| `creative_flow_inducer` | Fink & Benedek 2014 (10.1016/j.neubiorev.2012.12.002); Dietrich 2004 (10.3758/bf03196731) | Creativity neuroscience; no entrainment intervention |
| `cross_frequency_coupling` | Canolty & Knight 2010 (10.1016/j.tics.2010.09.001); Jensen & Colgin 2007 (10.1016/j.tics.2007.05.003) | Mechanism reviews of cross-frequency coupling |
| `deep_meditation_spiritual` | Cahn & Polich 2006 (10.1037/0033-2909.132.2.180); Lutz et al. 2004 (10.1073/pnas.0407401101) | Meditation neuroscience |
| `dmt_gateway` | Timmermann et al. 2019 (10.1038/s41598-019-51974-4) | Neural correlates of the actual DMT experience; the audio protocol is untested. 1 of 3 verified |
| `empathic_resonance` | Lutz et al. 2004 (10.1073/pnas.0407401101) | Gamma synchrony during compassion meditation. 1 of 2 verified |
| `empathy_expansion_gamma_coherence` | Lutz et al. 2004 (10.1073/pnas.0407401101); Singer & Lamm 2009 (10.1111/j.1749-6632.2009.04418.x) | Empathy/gamma mechanism and review |
| `entactic_warmth_love_frequency` | Lehrer et al. 2003 record (10.1097/01.psy.0000089200.81962.19; cited as Lehrer 2007) | HRV biofeedback; heart domain only. 1 of 2 verified |
| `fear_extinction` | Milad & Quirk 2012 (10.1146/annurev.psych.121208.131631); Phelps et al. 2004 (10.1016/j.neuron.2004.08.042) | Extinction-learning mechanism; no audio intervention |
| `flow_1_ignition` | Dietrich 2003 (10.1016/s1053-8100(02)00046-6) | Transient-hypofrontality mechanism of flow. 1 of 3 verified |
| `flow_3_release` | Dietrich 2003 (10.1016/s1053-8100(02)00046-6) | Same record as `flow_1_ignition`. 1 of 2 verified |
| `gamma_v4_flow_state_insight` | Canolty et al. 2006 (10.1126/science.1128115); Fell & Axmacher 2011 (10.1038/nrn2979) | Gamma/phase-synchrony mechanism. 2 of 3 verified |
| `gmu_15` | Vanhatalo et al. 2004 (10.1073/pnas.0305375101); Monto et al. 2008 (10.1523/jneurosci.1910-08.2008) | Infraslow-oscillation mechanism only; no intervention or outcome study |
| `gratitude_presence` | Emmons & McCullough 2003 (PMID 12585811); Fox et al. 2014 (10.1016/j.neubiorev.2014.03.016) | Gratitude-practice experiment (behavioral, not audio); meditation-structure meta-analysis |
| `hci_639` | McCraty & Zayas 2014 (10.3389/fpsyg.2014.01090); Lehrer et al. 2003 (10.1097/01.psy.0000089200.81962.19); Cysarz & Büssing 2005 (10.1007/s00421-005-1379-3) | HRV/coherence-domain studies; none tests isochronic delivery. 3 of 4 verified |
| `hyperfocus_ultimate_concentration` | Gruzelier 2009 (10.1007/s10339-008-0248-5); Egner & Gruzelier 2004 (10.1016/s1388-2457(03)00353-5) | Neurofeedback attention evidence; delivery differs |
| `infraslow_oscillation_research` | Palva & Palva 2012 (10.1016/j.neuroimage.2012.02.060); Monto et al. 2008 (10.1523/jneurosci.1910-08.2008) | Mechanism only; no training intervention tested |
| `interbrain_sync` | Dumas et al. 2010 (10.1371/journal.pone.0012166); Hasson et al. 2012 (10.1016/j.tics.2011.12.007) | Phenomenon/mechanism studies; no induction intervention |
| `introspection_insight_alpha_theta` | Gruzelier 2009 (10.1007/s10339-008-0248-5) | Alpha/theta neurofeedback theory; delivery differs. 1 of 2 verified |
| `iso_alertness_burst` | Arns et al. 2009 (10.1177/155005940904000311) | Neurofeedback ADHD meta-analysis; delivery differs |
| `iso_breathing_pacing` | Lehrer et al. 2003 record (10.1097/01.psy.0000089200.81962.19; cited as Lehrer & Gevirtz 2014) | HRV biofeedback; delivery differs |
| `iso_distraction_relief` | Huang & Charyton 2008 (PMID 18780583) | Brainwave-entrainment review |
| `iso_energy_hype` | Lutz et al. 2004 (10.1073/pnas.0407401101) | Gamma synchrony in meditators; mechanism only |
| `iso_focus_block` | Vernon et al. 2003 (10.1016/s0167-8760(02)00091-0) | Neurofeedback training and cognition; delivery differs |
| `iso_meditation_anchor` | Cahn & Polich 2006 (10.1037/0033-2909.132.2.180) | Meditation neuroscience review; no audio intervention |
| `iso_settle_calm` | Huang & Charyton 2008 (PMID 18780583) | Brainwave-entrainment review |
| `iso_sleep_onset` | Jirakittayakorn & Wongsawat 2017 (10.3389/fnins.2017.00365) | EEG responses to a 6-Hz binaural beat; physiology only, delivery differs. Record corrected — see Corrections |
| `lucid_dream_induction` | Voss et al. 2014 (10.1038/nn.3719) | Frontal gamma stimulation induces lucid dreaming, but electrically (tACS); audio delivery untested. 1 of 2 verified |
| `motivation_dopamine_drive` | Berridge 2007 (10.1007/s00213-006-0578-x); Salamone & Correa 2012 (10.1016/j.neuron.2012.10.021) | Dopamine-motivation mechanism reviews |
| `motivation_rebuilder` | Salamone & Correa 2012 (10.1016/j.neuron.2012.10.021) | Mechanism review |
| `muscle_tension_release` | Sterman 1996 (10.1007/bf02214147) | SMR self-regulation foundations; delivery differs. 1 of 2 verified |
| `musical_inspiration` | Limb & Braun 2008 (10.1371/journal.pone.0001679) | Neural substrates of improvisation; no intervention |
| `pineal_resonance_963` | Baconnier et al. 2002 (10.1002/bem.10053) | Establishes pineal calcite microcrystals (the premise) only; no intervention or outcome evidence. 1 of 2 verified |
| `remote_viewing` | Targ & Puthoff 1974 (10.1038/251602a0) | Studies the claimed phenomenon itself; no audio intervention tested. 1 of 2 verified |
| `reward_circuit_reset` | Volkow et al. 2010 (cited 2011; 10.1002/bies.201000042); Goldstein & Volkow 2011 (10.1038/nrn3119) | Reward-circuit mechanism reviews |
| `smr_mu` | Egner & Gruzelier 2004 (10.1016/s1388-2457(03)00353-5); Arns et al. 2009 (10.1177/155005940904000311) | SMR neurofeedback; delivery differs. 2 of 4 verified |
| `speaker_focus_isochronic` | Huang & Charyton 2008 (PMID 18780583) | Entrainment review generally; not specific to focus outcomes |
| `speaker_relaxation_isochronic` | Wahbeh et al. 2007 (10.1089/acm.2006.6196) | Binaural-beat pilot; delivery differs. The citation does not discriminate between this record and its companion (10.1089/acm.2006.6201); counted once |
| `sustained_focus_activator` | Arns et al. 2009 (10.1177/155005940904000311); Vernon et al. 2003 (10.1016/s0167-8760(02)00091-0) | Neurofeedback attention evidence; delivery differs |
| `tg_cfc` | Lisman & Jensen 2013 (10.1016/j.neuron.2013.03.007); Canolty & Knight 2010 (10.1016/j.tics.2010.09.001); Shirvalkar et al. 2006 (cited 2010; 10.1073/pnas.0604811103) | Theta-gamma mechanism; the one intervention study is invasive thalamic stimulation, not audio. 3 of 4 verified |
| `vagus_nerve_reset` | Breit et al. 2018 (10.3389/fpsyt.2018.00044) | Vagus-nerve mechanism review. 1 of 2 verified |
| `withdrawal_support` | Scott et al. 2005 (10.1081/ada-200056807) | EEG biofeedback in a substance-abusing population; delivery differs. 1 of 2 verified |

### Adjudicated but not graded

- `deep_relaxation_theta` — both citations are now identity-confirmed
  and reachable, but adjudicated **unrelated**: Katona & Freund 2012,
  endocannabinoid signaling (10.1146/annurev-neuro-062111-150420), and
  Colgin et al. 2009, hippocampal gamma routing (10.1038/nature08573),
  study neither a theta-relaxation intervention nor its outcome.
- `social_ease_delta_theta` — one citation identity-confirmed and
  reachable, adjudicated **unrelated**: Phan et al. 2008, cannabinoid
  modulation of amygdala reactivity (10.1523/jneurosci.5603-07.2008),
  is a pharmacology study, not evidence for a delta-theta audio
  protocol. Its second citation remains unverified.
- `iapf_detection` — the join verified its citation (Klimesch 1999,
  10.1016/s0165-0173(98)00056-3); calibration/Setup protocols carry no
  evidence grade under the rubric, so it stays Functional.

### Open adjudications (7)

| Protocol | What is open | What settles it |
|---|---|---|
| `communication_clarity` | Tier C only: Beauchene et al. 2016 by author-year (pile record 10.1371/journal.pone.0166630); the cited title (gamma tACS, verbal fluency) describes different work — identity unproven | Original bibliography recovery, or Kirk adjudicating the intended paper |
| `confidence_builder` | Tier C only: Beauchene et al. 2016 (same pile record); cited title (40 Hz gamma tACS, self-efficacy) describes different work | Same |
| `confidence_rebuild` | Tier C: Beauchene et al. 2016 (same pile record); second citation unverified | Same |
| `deep_sleep_delta` | Join verified none of its spec citations (0 of 2). Its evidence-registry DOIs sit outside the join — and one of them, 10.1038/nature05278 (Marshall et al. 2006), was verified by the join as a citation of `deep_sleep_v4`, not of this protocol: a possible registry misassignment (corrected 2026-12-24 — see Corrections this pass records). The other (10.1038/s41598-024-76059-9) is not covered by the join | A verification pass over `protocol-evidence-registry.ts` |
| `focus_v5_professional` | Tier C only: Beauchene et al. 2016 (same pile record); plus its evidence-registry DOI (10.3390/brainsci11020217) outside the join | Bibliography recovery / evidence-registry verification pass |
| `neuro_analgesia` | Tier C only: Ecsy et al. 2017 by author-year (pile record 10.1002/ejp.960, alpha stimulation and pain perception); the cited title (Neural Mechanisms of Chronic Pain) does not corroborate it | Same |
| `neuro_focus_12` | Its one verified citation, Blanke & Mohr 2005 on out-of-body experience neurology (PMID 16019077), cannot be matched to the protocol's claim from the grading inputs — the name asserts focus, the paper concerns OBEs | Adjudication against the spec claim text |

Non-blocking open item: `anxiety_relief_v4`'s evidence-registry DOI
(10.1523/ENEURO.0232-19.2020) was outside the join and remains
unadjudicated; its Grade 2 rests on Chaieb 2015 and does not depend on
it.

**Candidate resolution.** All 9 landing candidates are resolved: 5
confirm (`acute_stress_reset` → Grade 2, `anxiety_relief_v4` → Grade 2,
`mood_elevator_v4` → Grade 2, `iso_sleep_onset` → Grade 1,
`speaker_relaxation_isochronic` → Grade 1) and 4 return to open
(`focus_v5_professional`, `communication_clarity`,
`confidence_builder`, `neuro_analgesia` — Tier C only). Of the 3
evidence-registry DOI protocols named in migration rule 6,
`anxiety_relief_v4` confirms on join evidence; `focus_v5_professional`
and `deep_sleep_delta` stay open.

### Corrections this pass records

- `iso_sleep_onset`: the earlier catalog basis named the 40-Hz
  Jirakittayakorn record (10.1016/j.ijpsycho.2017.07.010). The join
  ruled that record out — the cited title specifies 6-Hz and resolves
  to 10.3389/fnins.2017.00365. The registry basis is corrected.
- `anxiety_relief_v4` / `mood_elevator_v4`: the earlier catalog basis
  DOI (10.1111/ejn.12760) was not confirmed by the join for either
  protocol; both grades rest on Chaieb 2015 (10.3389/fpsyt.2015.00070).
- `deep_sleep_delta`: possible evidence-registry misassignment of
  Marshall et al. 2006 — see Open adjudications. **Corrected
  2026-12-24 (Kirk decision, batch item 4 — "Correct in registry"):**
  the Marshall et al. 2006 source (DOI 10.1038/nature05278) was removed
  from `deep_sleep_delta`'s entry in `protocol-evidence-registry.ts`,
  with the correction recorded in that entry, and stands reassigned to
  `deep_sleep_v4`, whose spec citation the join verified it to be
  (PMID 17086200); `deep_sleep_v4`'s Grade 2 basis (Ngo 2013 direct +
  Marshall 2006 similar) is unchanged. `deep_sleep_delta` remains
  adjudication-open: its own 2 spec citations are unverified (0 of 2)
  and its remaining registry DOI (10.1038/s41598-024-76059-9) is not
  covered by the join.
- `gratitude_presence`: the join records the Emmons & McCullough DOI
  with a doubled slash (10.1037//0022-3514.84.2.377); the grade cites
  PMID 12585811. Fix the DOI string at attach time.
- Five spec citations carry wrong years (Helfrich, Papalambros,
  Cassano, Shirvalkar, Volkow — join Finding 3); grades cite the
  records by their correct years.

**What did not change.** The remaining 42 protocols had no verified
citation of any kind in the join and keep their landing status
verbatim. Spec `evidenceLevel` fields are untouched. No citation was
fabricated and none was attached by this pass; the join's identifiers
are recorded in the registry basis text as the grade evidence.

**Verification note.** This pass was applied through the GitHub
connector and verified by read-back (branch head, 107 registry
entries, spot checks). Under the standing execution-risk restriction
no local clone content was executed: `npm test`,
`npm run type-check`, and `npm run validate:protocols` remain
**unrun** and are still owed before merge. This branch is **not
merged** — Kirk reviews first.
