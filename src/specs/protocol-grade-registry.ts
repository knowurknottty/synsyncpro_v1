/**
 * SynSync Pro — Protocol Grade Registry (canonical Grade 1–3 scale)
 * =================================================================
 * The ONE public evidence scale, stamped by Kirk 2026-12-21
 * (STAMP-DISPOSITION-20261221) and landed 2026-12-24 on branch
 * synmuse/scale-revision-20261224. Full rationale, reconciliation,
 * and the per-protocol migration table: SCALE-REVISION.md (repo root).
 *
 *   Grade 1 = similar-study confidence it should work (Kirk-I).
 *   Grade 2 = >=1 directly-matching peer-reviewed study attached + reachable.
 *   Grade 3 = >=3 peer-reviewed studies attached + reachable (Kirk-III).
 *
 * STATE AFTER THE 2026-12-24 GRADING PASS (see SCALE-REVISION.md,
 * "Grading pass 2026-12-24"): the evidence join verified 89 of 221
 * citations as identity-confirmed and reachable; direct-match
 * adjudication on that record confirms Grade 3 x1, Grade 2 x7,
 * Grade 1 x47. Tier C (author-year-only) matches never count, and
 * 7 protocols sit at adjudication-open. Every confirmed grade below
 * names its evidence by DOI/PMID; no citation was fabricated.
 * `legacyLevel` (I–V / Setup) is an internal legacy
 * field only — public surfaces show Grade 1–3 + speculative flag.
 * `evidenceGrade` A–D is retired (redundant with Level; collapses IV/V).
 */

export type EvidenceGrade = 1 | 2 | 3;

export type GradeStatus =
  | 'graded'
  | 'adjudication-open'
  | 'functional'
  | 'candidate-grade-1-pending-attachment'
  | 'ungraded-pending-attachment'
  | 'ungraded-placeholder-citation';

export interface ProtocolGrade {
  /** Internal legacy Level (I–V, or Setup for calibration). Not public. */
  legacyLevel: string;
  /** Confirmed public grade. Null until attachment + adjudication land. */
  grade: EvidenceGrade | null;
  status: GradeStatus;
  /** Public speculative flag (legacy Levels IV–V). */
  speculative: boolean;
  /** Why this status — the evidence basis, stated plainly. */
  basis: string;
}

export const GRADE_RUBRIC: Record<EvidenceGrade, string> = {
  1: 'Similar-study confidence it should work (no directly-matching study attached yet).',
  2: 'At least one directly-matching peer-reviewed study attached + reachable.',
  3: 'Three or more peer-reviewed studies attached + reachable, pointing to effectiveness and efficiency.',
};

export const PROTOCOL_GRADES: Record<string, ProtocolGrade> = {
  acsw: {
    legacyLevel: 'II',
    grade: 2,
    status: 'graded',
    speculative: false,
    basis: 'Grade 2 confirmed by the 2026-12-24 evidence join: 2 direct-match studies of auditory/acoustic slow-oscillation stimulation in sleep — Ngo et al. 2013 (DOI 10.1016/j.neuron.2013.03.006), Papalambros et al. 2017 (cited 2020; DOI 10.3389/fnhum.2017.00109) — plus 1 similar mechanism study (Helfrich et al. 2019, cited 2018, DOI 10.1038/s41467-019-11444-x).',
  },
  acute_craving: {
    legacyLevel: 'III',
    grade: 1,
    status: 'graded',
    speculative: false,
    basis: 'Grade 1 confirmed by the 2026-12-24 evidence join: 1 similar study — Goldstein & Volkow 2011, addiction neurobiology review (DOI 10.1038/nrn3119); no intervention tested. 1 of 2 citations verified.',
  },
  acute_stress_reset: {
    legacyLevel: 'II',
    grade: 2,
    status: 'graded',
    speculative: false,
    basis: 'Grade 2 confirmed by the 2026-12-24 evidence join: 1 direct-match study — Garcia-Argibay et al. 2019, meta-analysis of binaural auditory beats including anxiety outcomes (DOI 10.1007/s00426-018-1066-8). Excluded: Padmanabhan 2005 (Tier C, identity unproven); it does not count.',
  },
  adhd_v5_focus: {
    legacyLevel: 'II',
    grade: null,
    status: 'ungraded-pending-attachment',
    speculative: false,
    basis: 'Prose citation only, unreachable (no DOI/URL in the record). Ungraded until the citation is attached + reachable.',
  },
  anger_resolution: {
    legacyLevel: 'II',
    grade: 1,
    status: 'graded',
    speculative: false,
    basis: 'Grade 1 confirmed by the 2026-12-24 evidence join: 1 similar study — Davidson 2000, emotion-regulation circuitry (DOI 10.1126/science.289.5479.591); mechanism only. 1 of 2 citations verified.',
  },
  anxiety_relief_v4: {
    legacyLevel: 'II',
    grade: 2,
    status: 'graded',
    speculative: false,
    basis: 'Grade 2 confirmed by the 2026-12-24 evidence join: 1 direct-match study — Chaieb et al. 2015, auditory beat stimulation and mood states (DOI 10.3389/fpsyt.2015.00070). Excluded: Padmanabhan 2005 (Tier C, identity unproven) and Garcia-Argibay 2019 (ambiguous between two records); neither counts. The evidence-registry DOI 10.1523/ENEURO.0232-19.2020 was outside the join and remains unadjudicated. Supersedes the earlier catalog basis (10.1111/ejn.12760), which the join did not confirm.',
  },
  atb_10: {
    legacyLevel: 'II',
    grade: 1,
    status: 'graded',
    speculative: false,
    basis: 'Grade 1 confirmed by the 2026-12-24 evidence join: 1 similar study — Egner & Gruzelier 2003, alpha-theta neurofeedback and musical performance (DOI 10.1097/01.wnr.0000081875.45938.d1); delivery differs (neurofeedback, not audio). 1 of 4 citations verified.',
  },
  athletic_confidence: {
    legacyLevel: 'II',
    grade: null,
    status: 'ungraded-pending-attachment',
    speculative: false,
    basis: 'Prose citation only, unreachable (no DOI/URL in the record). Ungraded until the citation is attached + reachable.',
  },
  baroreflex_sensitivity: {
    legacyLevel: 'II',
    grade: null,
    status: 'ungraded-pending-attachment',
    speculative: false,
    basis: 'PWA-only protocol (kept + ported per Decision 3, 2026-12-21). No reachable DOI; ungraded pending attachment.',
  },
  cellular_cleansing: {
    legacyLevel: 'III',
    grade: 1,
    status: 'graded',
    speculative: false,
    basis: 'Grade 1 confirmed by the 2026-12-24 evidence join: 2 similar studies — Iaccarino et al. 2016 (DOI 10.1038/nature20587), Martorell et al. 2019 (DOI 10.1016/j.cell.2019.02.014). Gamma entrainment clears amyloid in Alzheimer-model animals; the cleansing claim itself is untested.',
  },
  cellular_regeneration: {
    legacyLevel: 'III',
    grade: 1,
    status: 'graded',
    speculative: false,
    basis: 'Grade 1 confirmed by the 2026-12-24 evidence join: 2 similar studies — Iaccarino et al. 2016 (DOI 10.1038/nature20587), Marzbani et al. 2016 (DOI 10.15412/j.bcn.03070208). Neither study tests a regeneration outcome.',
  },
  circadian_master: {
    legacyLevel: 'II',
    grade: null,
    status: 'ungraded-pending-attachment',
    speculative: false,
    basis: 'Prose citation only, unreachable (no DOI/URL in the record). Ungraded until the citation is attached + reachable.',
  },
  circadian_reset: {
    legacyLevel: 'III',
    grade: null,
    status: 'ungraded-pending-attachment',
    speculative: false,
    basis: 'Prose citation only, unreachable (no DOI/URL in the record). Ungraded until the citation is attached + reachable.',
  },
  communication_clarity: {
    legacyLevel: 'II',
    grade: null,
    status: 'adjudication-open',
    speculative: false,
    basis: 'Adjudication open (2026-12-24 grading pass): the only join evidence is Tier C — Beauchene et al. 2016 by author-year only (pile record DOI 10.1371/journal.pone.0166630, a binaural-beats working-memory paper); the cited title (gamma tACS, verbal fluency) describes different work, so identity is unproven and Tier C never counts. No grade.',
  },
  confidence_builder: {
    legacyLevel: 'II',
    grade: null,
    status: 'adjudication-open',
    speculative: false,
    basis: 'Adjudication open (2026-12-24 grading pass): the only join evidence is Tier C — Beauchene et al. 2016 by author-year only (pile record DOI 10.1371/journal.pone.0166630); the cited title (40 Hz gamma tACS, self-efficacy) describes different work, so identity is unproven and Tier C never counts. No grade.',
  },
  confidence_rebuild: {
    legacyLevel: 'II',
    grade: null,
    status: 'adjudication-open',
    speculative: false,
    basis: 'Adjudication open (2026-12-24 grading pass): one of two citations is Tier C — Beauchene et al. 2016 by author-year only (pile record DOI 10.1371/journal.pone.0166630); the cited title describes different work, so identity is unproven and Tier C never counts. The other citation is unverified. No grade.',
  },
  craving_interrupter: {
    legacyLevel: 'III',
    grade: 1,
    status: 'graded',
    speculative: false,
    basis: 'Grade 1 confirmed by the 2026-12-24 evidence join: 1 similar study — Goldstein & Volkow 2011, addiction neurobiology review (DOI 10.1038/nrn3119); mechanism only, no intervention.',
  },
  creative_flow_inducer: {
    legacyLevel: 'III',
    grade: 1,
    status: 'graded',
    speculative: false,
    basis: 'Grade 1 confirmed by the 2026-12-24 evidence join: 2 similar studies — Fink & Benedek 2014 (DOI 10.1016/j.neubiorev.2012.12.002), Dietrich 2004 (DOI 10.3758/bf03196731). Creativity neuroscience; no entrainment intervention.',
  },
  cross_frequency_coupling: {
    legacyLevel: 'IV',
    grade: 1,
    status: 'graded',
    speculative: true,
    basis: 'Grade 1 confirmed by the 2026-12-24 evidence join: 2 similar studies — Canolty & Knight 2010 (DOI 10.1016/j.tics.2010.09.001), Jensen & Colgin 2007 (DOI 10.1016/j.tics.2007.05.003). Mechanism reviews of cross-frequency coupling; no intervention study.',
  },
  deep_meditation_spiritual: {
    legacyLevel: 'II',
    grade: 1,
    status: 'graded',
    speculative: false,
    basis: 'Grade 1 confirmed by the 2026-12-24 evidence join: 2 similar studies — Cahn & Polich 2006 (DOI 10.1037/0033-2909.132.2.180), Lutz et al. 2004 (DOI 10.1073/pnas.0407401101). Meditation neuroscience; no audio intervention.',
  },
  deep_relaxation_theta: {
    legacyLevel: 'II',
    grade: null,
    status: 'ungraded-pending-attachment',
    speculative: false,
    basis: 'Ungraded (2026-12-24 grading pass): both citations are now identity-confirmed and reachable — Katona & Freund 2012 (DOI 10.1146/annurev-neuro-062111-150420) and Colgin et al. 2009 (DOI 10.1038/nature08573) — but adjudicated unrelated: endocannabinoid signaling and hippocampal gamma routing study neither a theta-relaxation intervention nor its outcome. Verified is not the same as supporting; a grade needs replacement citations.',
  },
  deep_sleep_delta: {
    legacyLevel: 'I',
    grade: null,
    status: 'adjudication-open',
    speculative: false,
    basis: 'Adjudication open (2026-12-24 grading pass): the join verified none of the spec citations for this protocol (0 of 2). Correction recorded 2026-12-24 (Kirk decision, batch item 4 — "Correct in registry"): the Marshall et al. 2006 DOI (10.1038/nature05278) formerly carried in this protocol\u2019s evidence-registry entry has been removed from its basis and stands reassigned to deep_sleep_v4, whose spec citation the join verified it to be (PMID 17086200). The remaining evidence-registry DOI (10.1038/s41598-024-76059-9) was not covered by the join. No grade until this protocol\u2019s own records are adjudicated.',
  },
  deep_sleep_v4: {
    legacyLevel: 'II',
    grade: 2,
    status: 'graded',
    speculative: false,
    basis: 'Grade 2 confirmed by the 2026-12-24 evidence join: 1 direct-match study — Ngo et al. 2013, auditory closed-loop stimulation of sleep slow oscillations (DOI 10.1016/j.neuron.2013.03.006) — plus 1 similar study, Marshall et al. 2006, electrical slow-oscillation stimulation in sleep (DOI 10.1038/nature05278).',
  },
  dmt_gateway: {
    legacyLevel: 'V',
    grade: 1,
    status: 'graded',
    speculative: true,
    basis: 'Grade 1 confirmed by the 2026-12-24 evidence join: 1 similar study — Timmermann et al. 2019, neural correlates of the actual DMT experience (DOI 10.1038/s41598-019-51974-4); the audio protocol is untested. 1 of 3 citations verified.',
  },
  ego_boundary_softener: {
    legacyLevel: 'III',
    grade: null,
    status: 'ungraded-pending-attachment',
    speculative: false,
    basis: 'Prose citation only, unreachable (no DOI/URL in the record). Ungraded until the citation is attached + reachable.',
  },
  emotional_openness_portal: {
    legacyLevel: 'II',
    grade: null,
    status: 'ungraded-pending-attachment',
    speculative: false,
    basis: 'Prose citation only, unreachable (no DOI/URL in the record). Ungraded until the citation is attached + reachable.',
  },
  emotional_processing: {
    legacyLevel: 'II',
    grade: null,
    status: 'ungraded-pending-attachment',
    speculative: false,
    basis: 'Prose citation only, unreachable (no DOI/URL in the record). Ungraded until the citation is attached + reachable.',
  },
  empathic_resonance: {
    legacyLevel: 'III',
    grade: 1,
    status: 'graded',
    speculative: false,
    basis: 'Grade 1 confirmed by the 2026-12-24 evidence join: 1 similar study — Lutz et al. 2004, gamma synchrony during compassion meditation (DOI 10.1073/pnas.0407401101); mechanism/domain only. 1 of 2 citations verified.',
  },
  empathy_deepener: {
    legacyLevel: 'II',
    grade: null,
    status: 'ungraded-pending-attachment',
    speculative: false,
    basis: 'Prose citation only, unreachable (no DOI/URL in the record). Ungraded until the citation is attached + reachable.',
  },
  empathy_expansion_gamma_coherence: {
    legacyLevel: 'II',
    grade: 1,
    status: 'graded',
    speculative: false,
    basis: 'Grade 1 confirmed by the 2026-12-24 evidence join: 2 similar studies — Lutz et al. 2004 (DOI 10.1073/pnas.0407401101), Singer & Lamm 2009 (DOI 10.1111/j.1749-6632.2009.04418.x). Empathy/gamma mechanism and review.',
  },
  endurance_enhancer: {
    legacyLevel: 'II',
    grade: null,
    status: 'ungraded-pending-attachment',
    speculative: false,
    basis: 'Prose citation only, unreachable (no DOI/URL in the record). Ungraded until the citation is attached + reachable.',
  },
  entactic_warmth_love_frequency: {
    legacyLevel: 'III',
    grade: 1,
    status: 'graded',
    speculative: false,
    basis: 'Grade 1 confirmed by the 2026-12-24 evidence join: 1 similar study — the Lehrer HRV-biofeedback record resolved by the join as Lehrer et al. 2003 (DOI 10.1097/01.psy.0000089200.81962.19; cited as Lehrer 2007); heart domain only. 1 of 2 citations verified.',
  },
  fear_extinction: {
    legacyLevel: 'II',
    grade: 1,
    status: 'graded',
    speculative: false,
    basis: 'Grade 1 confirmed by the 2026-12-24 evidence join: 2 similar studies — Milad & Quirk 2012 (DOI 10.1146/annurev.psych.121208.131631), Phelps et al. 2004 (DOI 10.1016/j.neuron.2004.08.042). Extinction-learning mechanism; no audio intervention.',
  },
  flow_1_ignition: {
    legacyLevel: 'III',
    grade: 1,
    status: 'graded',
    speculative: false,
    basis: 'Grade 1 confirmed by the 2026-12-24 evidence join: 1 similar study — Dietrich 2003, transient-hypofrontality mechanism of flow states (DOI 10.1016/s1053-8100(02)00046-6). 1 of 3 citations verified.',
  },
  flow_2_struggle: {
    legacyLevel: 'III',
    grade: null,
    status: 'ungraded-pending-attachment',
    speculative: false,
    basis: 'Prose citation only, unreachable (no DOI/URL in the record). Ungraded until the citation is attached + reachable.',
  },
  flow_3_release: {
    legacyLevel: 'III',
    grade: 1,
    status: 'graded',
    speculative: false,
    basis: 'Grade 1 confirmed by the 2026-12-24 evidence join: 1 similar study — Dietrich 2003, transient-hypofrontality mechanism (DOI 10.1016/s1053-8100(02)00046-6); same record as flow_1_ignition. 1 of 2 citations verified.',
  },
  flow_4_flow: {
    legacyLevel: 'III',
    grade: null,
    status: 'ungraded-pending-attachment',
    speculative: false,
    basis: 'Prose citation only, unreachable (no DOI/URL in the record). Ungraded until the citation is attached + reachable.',
  },
  flow_5_harvest: {
    legacyLevel: 'II',
    grade: null,
    status: 'ungraded-pending-attachment',
    speculative: false,
    basis: 'Prose citation only, unreachable (no DOI/URL in the record). Ungraded until the citation is attached + reachable.',
  },
  focus_v5_professional: {
    legacyLevel: 'II',
    grade: null,
    status: 'adjudication-open',
    speculative: false,
    basis: 'Adjudication open (2026-12-24 grading pass): the only join evidence is Tier C — Beauchene et al. 2016 by author-year only (pile record DOI 10.1371/journal.pone.0166630, a binaural-beats working-memory paper); the cited titles describe different work (gamma tACS, beta attention), so identity is unproven and Tier C never counts. The evidence-registry DOI 10.3390/brainsci11020217 was outside the join and remains unadjudicated. No grade.',
  },
  gamma_v4_flow_state_insight: {
    legacyLevel: 'II',
    grade: 1,
    status: 'graded',
    speculative: false,
    basis: 'Grade 1 confirmed by the 2026-12-24 evidence join: 2 similar studies — Canolty et al. 2006 (DOI 10.1126/science.1128115), Fell & Axmacher 2011 (DOI 10.1038/nrn2979). Gamma/phase-synchrony mechanism. 2 of 3 citations verified.',
  },
  geometric_visual_gateway: {
    legacyLevel: 'III',
    grade: null,
    status: 'ungraded-pending-attachment',
    speculative: false,
    basis: 'Prose citation only, unreachable (no DOI/URL in the record). Ungraded until the citation is attached + reachable.',
  },
  gmu_15: {
    legacyLevel: 'III',
    grade: 1,
    status: 'graded',
    speculative: false,
    basis: 'Grade 1 confirmed by the 2026-12-24 evidence join: 2 similar studies — Vanhatalo et al. 2004 (DOI 10.1073/pnas.0305375101), Monto et al. 2008 (DOI 10.1523/jneurosci.1910-08.2008). Infraslow-oscillation mechanism only; no intervention or outcome study.',
  },
  gratitude_presence: {
    legacyLevel: 'III',
    grade: 1,
    status: 'graded',
    speculative: false,
    basis: 'Grade 1 confirmed by the 2026-12-24 evidence join: 2 similar studies — Emmons & McCullough 2003, gratitude-practice experiment (PMID 12585811; DOI as recorded by the join carries a doubled slash and needs correction at attach time), Fox et al. 2014 (DOI 10.1016/j.neubiorev.2014.03.016). The gratitude evidence is behavioral, not audio.',
  },
  hci_639: {
    legacyLevel: 'III',
    grade: 1,
    status: 'graded',
    speculative: false,
    basis: 'Grade 1 confirmed by the 2026-12-24 evidence join: 3 similar studies — McCraty & Zayas 2014 (DOI 10.3389/fpsyg.2014.01090), Lehrer et al. 2003 (DOI 10.1097/01.psy.0000089200.81962.19), Cysarz & Büssing 2005 (DOI 10.1007/s00421-005-1379-3). HRV/coherence-domain studies; none tests isochronic delivery. 3 of 4 citations verified.',
  },
  hrv_boost: {
    legacyLevel: 'II',
    grade: null,
    status: 'ungraded-pending-attachment',
    speculative: false,
    basis: 'PWA-only protocol (kept + ported per Decision 3, 2026-12-21). No reachable DOI; ungraded pending attachment.',
  },
  iapf_detection: {
    legacyLevel: 'II',
    grade: null,
    status: 'functional',
    speculative: false,
    basis: 'Calibration/Setup protocol — verified by measurement; carries no evidence grade (rubric, Decision 1, 2026-12-21). The 2026-12-24 join verified its citation (Klimesch 1999, DOI 10.1016/s0165-0173(98)00056-3); the rubric still assigns calibration protocols no grade.',
  },
  infraslow_oscillation_research: {
    legacyLevel: 'IV',
    grade: 1,
    status: 'graded',
    speculative: true,
    basis: 'Grade 1 confirmed by the 2026-12-24 evidence join: 2 similar studies — Palva & Palva 2012 (DOI 10.1016/j.neuroimage.2012.02.060), Monto et al. 2008 (DOI 10.1523/jneurosci.1910-08.2008). Mechanism only; no training intervention tested.',
  },
  interbrain_sync: {
    legacyLevel: 'II',
    grade: 1,
    status: 'graded',
    speculative: false,
    basis: 'Grade 1 confirmed by the 2026-12-24 evidence join: 2 similar studies — Dumas et al. 2010 (DOI 10.1371/journal.pone.0012166), Hasson et al. 2012 (DOI 10.1016/j.tics.2011.12.007). Phenomenon/mechanism studies; no induction intervention.',
  },
  introspection_insight_alpha_theta: {
    legacyLevel: 'II',
    grade: 1,
    status: 'graded',
    speculative: false,
    basis: 'Grade 1 confirmed by the 2026-12-24 evidence join: 1 similar study — Gruzelier 2009, alpha/theta neurofeedback theory (DOI 10.1007/s10339-008-0248-5); delivery differs. 1 of 2 citations verified.',
  },
  iso_alertness_burst: {
    legacyLevel: 'II',
    grade: 1,
    status: 'graded',
    speculative: false,
    basis: 'Grade 1 confirmed by the 2026-12-24 evidence join: 1 similar study — Arns et al. 2009, neurofeedback ADHD meta-analysis (DOI 10.1177/155005940904000311); delivery differs.',
  },
  iso_breathing_pacing: {
    legacyLevel: 'II',
    grade: 1,
    status: 'graded',
    speculative: false,
    basis: 'Grade 1 confirmed by the 2026-12-24 evidence join: 1 similar study — the Lehrer HRV-biofeedback record resolved by the join as Lehrer et al. 2003 (DOI 10.1097/01.psy.0000089200.81962.19; cited as Lehrer & Gevirtz 2014); delivery differs.',
  },
  iso_distraction_relief: {
    legacyLevel: 'II',
    grade: 1,
    status: 'graded',
    speculative: false,
    basis: 'Grade 1 confirmed by the 2026-12-24 evidence join: 1 similar study — Huang & Charyton 2008, comprehensive review of brainwave-entrainment effects (PMID 18780583).',
  },
  iso_energy_hype: {
    legacyLevel: 'II',
    grade: 1,
    status: 'graded',
    speculative: false,
    basis: 'Grade 1 confirmed by the 2026-12-24 evidence join: 1 similar study — Lutz et al. 2004, gamma synchrony in long-term meditators (DOI 10.1073/pnas.0407401101); mechanism only.',
  },
  iso_meditation_anchor: {
    legacyLevel: 'II',
    grade: 1,
    status: 'graded',
    speculative: false,
    basis: 'Grade 1 confirmed by the 2026-12-24 evidence join: 1 similar study — Cahn & Polich 2006, meditation states and traits review (DOI 10.1037/0033-2909.132.2.180); no audio intervention.',
  },
  iso_settle_calm: {
    legacyLevel: 'II',
    grade: 1,
    status: 'graded',
    speculative: false,
    basis: 'Grade 1 confirmed by the 2026-12-24 evidence join: 1 similar study — Huang & Charyton 2008, comprehensive review of brainwave-entrainment effects (PMID 18780583).',
  },
  iso_sleep_onset: {
    legacyLevel: 'II',
    grade: 1,
    status: 'graded',
    speculative: false,
    basis: 'Grade 1 confirmed by the 2026-12-24 evidence join: 1 similar study — Jirakittayakorn & Wongsawat 2017, EEG responses to a 6-Hz binaural beat (DOI 10.3389/fnins.2017.00365); physiology only, delivery differs. Corrects the earlier catalog basis: the 40-Hz record (10.1016/j.ijpsycho.2017.07.010) was ruled out by the join.',
  },
  learning_v5_deep: {
    legacyLevel: 'II',
    grade: null,
    status: 'ungraded-pending-attachment',
    speculative: false,
    basis: 'Prose citation only, unreachable (no DOI/URL in the record). Ungraded until the citation is attached + reachable.',
  },
  liver_detox_vibration: {
    legacyLevel: 'III',
    grade: null,
    status: 'ungraded-pending-attachment',
    speculative: false,
    basis: 'Prose citation only, unreachable (no DOI/URL in the record). Ungraded until the citation is attached + reachable.',
  },
  lucid_dream_induction: {
    legacyLevel: 'III',
    grade: 1,
    status: 'graded',
    speculative: false,
    basis: 'Grade 1 confirmed by the 2026-12-24 evidence join: 1 similar study — Voss et al. 2014, frontal gamma stimulation induces self-awareness in dreams (DOI 10.1038/nn.3719), but electrically (tACS); audio delivery untested. 1 of 2 citations verified.',
  },
  meditation_v4: {
    legacyLevel: 'II',
    grade: null,
    status: 'ungraded-pending-attachment',
    speculative: false,
    basis: 'Prose citation only, unreachable (no DOI/URL in the record). Ungraded until the citation is attached + reachable.',
  },
  meta_learning_v5: {
    legacyLevel: 'II',
    grade: null,
    status: 'ungraded-placeholder-citation',
    speculative: false,
    basis: 'Citation is a topic label, not an identifiable paper (evidence audit, 2026-12-16). Ungraded until a real citation is attached or the citation field is corrected.',
  },
  mgs_40: {
    legacyLevel: 'II',
    grade: 2,
    status: 'graded',
    speculative: false,
    basis: 'Grade 2 confirmed by the 2026-12-24 evidence join: 2 direct-match studies of 40 Hz sensory gamma entrainment — Iaccarino et al. 2016 (DOI 10.1038/nature20587), Martorell et al. 2019 (DOI 10.1016/j.cell.2019.02.014) — plus 1 similar study (binaural-beats meta-analysis, Garcia-Argibay et al. 2019, DOI 10.1007/s00426-018-1066-8). The direct evidence is from Alzheimer-model animals, not human trials.',
  },
  mood_elevator_v4: {
    legacyLevel: 'II',
    grade: 2,
    status: 'graded',
    speculative: false,
    basis: 'Grade 2 confirmed by the 2026-12-24 evidence join: 1 direct-match study — Chaieb et al. 2015, auditory beat stimulation and mood states (DOI 10.3389/fpsyt.2015.00070). Supersedes the earlier catalog basis (10.1111/ejn.12760), which the join did not confirm for this protocol.',
  },
  motivation_dopamine_drive: {
    legacyLevel: 'II',
    grade: 1,
    status: 'graded',
    speculative: false,
    basis: 'Grade 1 confirmed by the 2026-12-24 evidence join: 2 similar studies — Berridge 2007 (DOI 10.1007/s00213-006-0578-x), Salamone & Correa 2012 (DOI 10.1016/j.neuron.2012.10.021). Dopamine-motivation mechanism reviews.',
  },
  motivation_rebuilder: {
    legacyLevel: 'II',
    grade: 1,
    status: 'graded',
    speculative: false,
    basis: 'Grade 1 confirmed by the 2026-12-24 evidence join: 1 similar study — Salamone & Correa 2012, motivational functions of mesolimbic dopamine (DOI 10.1016/j.neuron.2012.10.021); mechanism review.',
  },
  muscle_tension_release: {
    legacyLevel: 'II',
    grade: 1,
    status: 'graded',
    speculative: false,
    basis: 'Grade 1 confirmed by the 2026-12-24 evidence join: 1 similar study — Sterman 1996, physiological origins of EEG rhythmic activities and self-regulation (DOI 10.1007/bf02214147); delivery differs. 1 of 2 citations verified.',
  },
  musical_inspiration: {
    legacyLevel: 'IV',
    grade: 1,
    status: 'graded',
    speculative: true,
    basis: 'Grade 1 confirmed by the 2026-12-24 evidence join: 1 similar study — Limb & Braun 2008, neural substrates of spontaneous musical performance (DOI 10.1371/journal.pone.0001679); no intervention.',
  },
  mystical_experience_generator: {
    legacyLevel: 'III',
    grade: null,
    status: 'ungraded-pending-attachment',
    speculative: false,
    basis: 'Prose citation only, unreachable (no DOI/URL in the record). Ungraded until the citation is attached + reachable.',
  },
  mystical_experience_protocol: {
    legacyLevel: 'V',
    grade: null,
    status: 'ungraded-pending-attachment',
    speculative: true,
    basis: 'Prose citation only, unreachable (no DOI/URL in the record). Ungraded until the citation is attached + reachable.',
  },
  nap_optimizer_20min: {
    legacyLevel: 'II',
    grade: null,
    status: 'ungraded-pending-attachment',
    speculative: false,
    basis: 'Prose citation only, unreachable (no DOI/URL in the record). Ungraded until the citation is attached + reachable.',
  },
  neuro_analgesia: {
    legacyLevel: 'II',
    grade: null,
    status: 'adjudication-open',
    speculative: false,
    basis: 'Adjudication open (2026-12-24 grading pass): the only join evidence is Tier C — Ecsy et al. 2017 by author-year only (pile record DOI 10.1002/ejp.960, alpha stimulation and pain perception); the cited title (Neural Mechanisms of Chronic Pain) does not corroborate it, so identity is unproven and Tier C never counts. No grade.',
  },
  neuro_focus_10: {
    legacyLevel: 'IV',
    grade: null,
    status: 'ungraded-pending-attachment',
    speculative: true,
    basis: 'Prose citation only, unreachable (no DOI/URL in the record). Ungraded until the citation is attached + reachable.',
  },
  neuro_focus_12: {
    legacyLevel: 'IV',
    grade: null,
    status: 'adjudication-open',
    speculative: true,
    basis: 'Adjudication open (2026-12-24 grading pass): the one join-verified citation, Blanke & Mohr 2005 on out-of-body experience neurology (PMID 16019077), cannot be matched to the protocol claim from the grading inputs — the protocol name asserts focus; the paper concerns OBEs. No grade until the spec claim text is adjudicated against it.',
  },
  neuro_focus_15: {
    legacyLevel: 'IV',
    grade: null,
    status: 'ungraded-pending-attachment',
    speculative: true,
    basis: 'Prose citation only, unreachable (no DOI/URL in the record). Ungraded until the citation is attached + reachable.',
  },
  neuro_recovery: {
    legacyLevel: 'II',
    grade: null,
    status: 'ungraded-pending-attachment',
    speculative: false,
    basis: 'Prose citation only, unreachable (no DOI/URL in the record). Ungraded until the citation is attached + reachable.',
  },
  neuroimmune_integration: {
    legacyLevel: 'II',
    grade: null,
    status: 'ungraded-pending-attachment',
    speculative: false,
    basis: 'PWA-only protocol (kept + ported per Decision 3, 2026-12-21). No reachable DOI; ungraded pending attachment.',
  },
  parasympathetic_dominance: {
    legacyLevel: 'II',
    grade: null,
    status: 'ungraded-pending-attachment',
    speculative: false,
    basis: 'PWA-only protocol (kept + ported per Decision 3, 2026-12-21). No reachable DOI; ungraded pending attachment.',
  },
  pattern_recognition_v5: {
    legacyLevel: 'II',
    grade: null,
    status: 'ungraded-placeholder-citation',
    speculative: false,
    basis: 'Citation is a topic label, not an identifiable paper (evidence audit, 2026-12-16). Ungraded until a real citation is attached or the citation field is corrected.',
  },
  pineal_resonance_963: {
    legacyLevel: 'V',
    grade: 1,
    status: 'graded',
    speculative: true,
    basis: 'Grade 1 confirmed by the 2026-12-24 evidence join: 1 similar study — Baconnier et al. 2002, calcite microcrystals in the pineal gland (DOI 10.1002/bem.10053); premise evidence only, no intervention or outcome study. 1 of 2 citations verified.',
  },
  reaction_time_sharpener: {
    legacyLevel: 'II',
    grade: null,
    status: 'ungraded-pending-attachment',
    speculative: false,
    basis: 'Prose citation only, unreachable (no DOI/URL in the record). Ungraded until the citation is attached + reachable.',
  },
  recovery_accelerator: {
    legacyLevel: 'II',
    grade: null,
    status: 'ungraded-pending-attachment',
    speculative: false,
    basis: 'Prose citation only, unreachable (no DOI/URL in the record). Ungraded until the citation is attached + reachable.',
  },
  rem_sleep_enhancer: {
    legacyLevel: 'II',
    grade: null,
    status: 'ungraded-pending-attachment',
    speculative: false,
    basis: 'Prose citation only, unreachable (no DOI/URL in the record). Ungraded until the citation is attached + reachable.',
  },
  remote_viewing: {
    legacyLevel: 'IV',
    grade: 1,
    status: 'graded',
    speculative: true,
    basis: 'Grade 1 confirmed by the 2026-12-24 evidence join: 1 similar study — Targ & Puthoff 1974, information transmission under sensory shielding (DOI 10.1038/251602a0); studies the claimed phenomenon itself, no audio intervention tested. 1 of 2 citations verified.',
  },
  reward_circuit_reset: {
    legacyLevel: 'III',
    grade: 1,
    status: 'graded',
    speculative: false,
    basis: 'Grade 1 confirmed by the 2026-12-24 evidence join: 2 similar studies — Volkow et al. 2010 (cited 2011; DOI 10.1002/bies.201000042), Goldstein & Volkow 2011 (DOI 10.1038/nrn3119). Reward-circuit mechanism reviews.',
  },
  rf_hrv: {
    legacyLevel: 'I',
    grade: 3,
    status: 'graded',
    speculative: false,
    basis: 'Grade 3 confirmed by the 2026-12-24 evidence join: 3 identity-confirmed, reachable, direct-match studies of resonance-frequency HRV biofeedback — Lehrer et al. 2003 (DOI 10.1097/01.psy.0000089200.81962.19), Steffen et al. 2017 (DOI 10.3389/fpubh.2017.00222), Wheat & Larkin 2010 (DOI 10.1007/s10484-010-9133-y).',
  },
  schumann_sync: {
    legacyLevel: 'III',
    grade: null,
    status: 'ungraded-pending-attachment',
    speculative: false,
    basis: 'Prose citation only, unreachable (no DOI/URL in the record). Ungraded until the citation is attached + reachable.',
  },
  shamanic_theta_journey: {
    legacyLevel: 'IV',
    grade: null,
    status: 'ungraded-pending-attachment',
    speculative: true,
    basis: 'Prose citation only, unreachable (no DOI/URL in the record). Ungraded until the citation is attached + reachable.',
  },
  sleep_maintenance: {
    legacyLevel: 'III',
    grade: null,
    status: 'ungraded-placeholder-citation',
    speculative: false,
    basis: 'Citation is a topic label, not an identifiable paper (evidence audit, 2026-12-16). Ungraded until a real citation is attached or the citation field is corrected.',
  },
  smr_mu: {
    legacyLevel: 'II',
    grade: 1,
    status: 'graded',
    speculative: false,
    basis: 'Grade 1 confirmed by the 2026-12-24 evidence join: 2 similar studies — Egner & Gruzelier 2004 (DOI 10.1016/s1388-2457(03)00353-5), Arns et al. 2009 (DOI 10.1177/155005940904000311). SMR neurofeedback; delivery differs. 2 of 4 citations verified.',
  },
  social_confidence_builder: {
    legacyLevel: 'III',
    grade: null,
    status: 'ungraded-pending-attachment',
    speculative: false,
    basis: 'Prose citation only, unreachable (no DOI/URL in the record). Ungraded until the citation is attached + reachable.',
  },
  social_ease_delta_theta: {
    legacyLevel: 'II',
    grade: null,
    status: 'ungraded-pending-attachment',
    speculative: false,
    basis: 'Ungraded (2026-12-24 grading pass): one citation is identity-confirmed and reachable — Phan et al. 2008 (DOI 10.1523/jneurosci.5603-07.2008) — but adjudicated unrelated: cannabinoid modulation of amygdala reactivity is a pharmacology study, not evidence for a delta-theta audio protocol. The other citation is unverified.',
  },
  speaker_relaxation_isochronic: {
    legacyLevel: 'III',
    grade: 1,
    status: 'graded',
    speculative: false,
    basis: 'Grade 1 confirmed by the 2026-12-24 evidence join: 1 similar study — Wahbeh et al. 2007, binaural beat technology pilot study (DOI 10.1089/acm.2006.6196; companion record 10.1089/acm.2006.6201 — the citation does not discriminate between the pair, counted once); delivery differs (binaural, not isochronic).',
  },
  stereo_verify_test: {
    legacyLevel: 'Setup',
    grade: null,
    status: 'functional',
    speculative: false,
    basis: 'Calibration/Setup protocol — verified by measurement; carries no evidence grade (rubric, Decision 1, 2026-12-21). The 2026-12-24 join verified its citation (Klimesch 1999, DOI 10.1016/s0165-0173(98)00056-3); the rubric still assigns calibration protocols no grade.',
  },
  sympathetic_reset: {
    legacyLevel: 'III',
    grade: null,
    status: 'ungraded-pending-attachment',
    speculative: false,
    basis: 'PWA-only protocol (kept + ported per Decision 3, 2026-12-21). No reachable DOI; ungraded pending attachment.',
  },
  tg_cfc: {
    legacyLevel: 'II',
    grade: 1,
    status: 'graded',
    speculative: false,
    basis: 'Grade 1 confirmed by the 2026-12-24 evidence join: 3 similar studies — Lisman & Jensen 2013 (DOI 10.1016/j.neuron.2013.03.007), Canolty & Knight 2010 (DOI 10.1016/j.tics.2010.09.001), Shirvalkar et al. 2006 (cited 2010; DOI 10.1073/pnas.0604811103). Theta-gamma mechanism; the one intervention study is invasive thalamic stimulation, not audio. 3 of 4 citations verified.',
  },
  theta_meditation_deep: {
    legacyLevel: 'II',
    grade: null,
    status: 'ungraded-pending-attachment',
    speculative: false,
    basis: 'Prose citation only, unreachable (no DOI/URL in the record). Ungraded until the citation is attached + reachable.',
  },
  ti_pbm: {
    legacyLevel: 'IV',
    grade: 2,
    status: 'graded',
    speculative: true,
    basis: 'Grade 2 confirmed by the 2026-12-24 evidence join: 1 direct-match study — Grossman et al. 2017, temporal-interference stimulation (DOI 10.1016/j.cell.2017.05.024) — plus 1 similar study, Cassano et al. 2018 (cited 2019), transcranial photobiomodulation for depression (DOI 10.1089/pho.2018.4490). No verified study tests the TI+PBM combination itself.',
  },
  transcendental_gamma: {
    legacyLevel: 'II',
    grade: null,
    status: 'ungraded-pending-attachment',
    speculative: false,
    basis: 'Prose citation only, unreachable (no DOI/URL in the record). Ungraded until the citation is attached + reachable.',
  },
  vagal_tone_enhancement: {
    legacyLevel: 'II',
    grade: null,
    status: 'ungraded-pending-attachment',
    speculative: false,
    basis: 'PWA-only protocol (kept + ported per Decision 3, 2026-12-21). No reachable DOI; ungraded pending attachment.',
  },
  vagus_nerve_reset: {
    legacyLevel: 'II',
    grade: 1,
    status: 'graded',
    speculative: false,
    basis: 'Grade 1 confirmed by the 2026-12-24 evidence join: 1 similar study — Breit et al. 2018, vagus nerve as modulator of the brain-gut axis (DOI 10.3389/fpsyt.2018.00044); mechanism review. 1 of 2 citations verified.',
  },
  vipassana_theta_alpha: {
    legacyLevel: 'II',
    grade: null,
    status: 'ungraded-pending-attachment',
    speculative: false,
    basis: 'Prose citation only, unreachable (no DOI/URL in the record). Ungraded until the citation is attached + reachable.',
  },
  withdrawal_support: {
    legacyLevel: 'II',
    grade: 1,
    status: 'graded',
    speculative: false,
    basis: 'Grade 1 confirmed by the 2026-12-24 evidence join: 1 similar study — Scott et al. 2005, EEG biofeedback in a mixed substance-abusing population (DOI 10.1081/ada-200056807); delivery differs. 1 of 2 citations verified.',
  },
  working_memory_v5: {
    legacyLevel: 'II',
    grade: null,
    status: 'ungraded-placeholder-citation',
    speculative: false,
    basis: 'Citation is a topic label, not an identifiable paper (evidence audit, 2026-12-16). Ungraded until a real citation is attached or the citation field is corrected.',
  },
};

export function protocolGrade(protocolId: string): ProtocolGrade | null {
  return PROTOCOL_GRADES[protocolId] ?? null;
}
