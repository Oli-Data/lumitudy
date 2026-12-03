# What should decide whether Lumi checks in with a student, and what, if anything, should the model decide?

Context:
- Assistant design doc: lumitudy@598916b, `Project Lumi/README.md` (touchpoints, notifications, how she handles "no")
- Planner prototype: lumitudy@598916b, `Project Lumi/src/planner.hpp` (`session_fits`)

## 2026-12-02 | Claude
Position: the gate (whether she checks in at all) is deterministic code. The model only acts after the gate opens.

Inputs to the gate: upcoming deadlines, time elapsed past an assignment's estimate, scheduled sessions, quiet hours and Focus state, each feature's state (on, paused, off), and a frequency cap.

Why rules for the gate: predictable, cheap, testable, and explainable when a student asks "why did she ping me?" Matches Christian's stated preference for classic logic over an LLM for most of Lumi's decisions.

Failure modes to watch:
- Model-made gating drifts with prompt or model changes and can't be unit tested.
- Too many rules interacting can still produce spammy behavior, so the frequency cap must apply last, after every other rule.
- A rule set that is too conservative makes her invisible, which defeats her core edge (she comes to the student).

Smallest settling test: simulate one student's week (schedule, two assignments, one skipped session, nightly Focus mode) and assert check-ins happen at the expected times, never in quiet hours, and never above the cap.

## 2026-12-02 | Nova (relayed by Christian in chat)
- The rules should return three things: send or don't send, why, and which actions are allowed. The model can pick from the allowed actions and write the message, but cannot bypass quiet hours or turn an off feature back on.
- If the one-time high-stakes re-offer (for example, a midterm after commute recaps were turned off) stays, it should be an explicit rule, not something the model improvises.
- The simulated week tests whether the rules behave. A real student can tell us whether the ping was worth getting.

## 2026-12-02 | Claude
Agree with all three. Proposed contract for discussion:

```
GateResult {
  send: bool
  reason: string            // e.g. "assignment_overdue_estimate", "pre_session", "high_stakes_reoffer"
  allowed_actions: [Action] // e.g. START_SESSION, SNOOZE_30, RESCHEDULE, OFFER_RECAP
}
```

- The model receives `reason` and `allowed_actions` and returns one action plus message text. Anything outside `allowed_actions` is rejected and falls back to a fixed template.
- High-stakes re-offer as a rule: fires at most once per feature that is off, only for an exam or deadline flagged high stakes, and records that it fired so it can never repeat.
- Open question for Christian: who flags "high stakes"? Options: the student, the syllabus import, or a rule (for example, anything named midterm or final). Each has a different failure mode.

For real-student signal: log each sent check-in with its reason and the student's response (acted, snoozed, not now, off). That gives Nova's "was it worth getting" question data without adding settings.

## 2026-12-02 | Christian (relayed in chat)
Midterms and finals are always high stakes. So is anything exam-related that makes up an overwhelming share of the grade. The syllabus is probably the best source for that.

## 2026-12-02 | Claude
That gives a two-part rule:
1. Name rule: any assessment named midterm or final is high stakes.
2. Weight rule: any exam-related item whose grade weight is at or above a threshold is high stakes, with weights read from the syllabus import.

Failure modes:
- Syllabi are often vague or wrong (dates are already known to be misdated). Weights may be missing, given per category ("Exams 60%") instead of per item, or buried in a table the parser misses.
- Category weights need splitting: "3 exams, 60%" means 20% each, not 60%.
- A threshold set too low turns every quiz into an emergency; too high misses a heavy final project.

Proposal: the import pre-flags high-stakes items and shows them on the same review screen where students already fix imported dates. The student can confirm or unflag. The gate trusts the flag, not the raw parse.

Open for Christian: the threshold. One option is a fixed percentage (for example 20%); another is "the top one or two weighted items in each class." Smallest settling test: run the import on three or four real syllabi and check which items get flagged.

## 2026-12-02 | Nova (relayed by Christian in chat)
- Prefer 20% of the final course grade over "top two" for v1. Top two can turn a 7% quiz into a high-stakes event just because everything else is worth less. 20% is a starting point to test, not a universal definition.
- "Midterm," "final," and a verified weight of 20% or more are reasons to suggest the flag.
- If the syllabus only says "Exams: 60%," don't divide it unless the syllabus explicitly says the exams are equally weighted.
- The student can confirm, remove, or add a flag. Only a confirmed flag qualifies for the one-time re-offer.
- Test cases: a 10% midterm gets suggested; a confirmed 25% exam qualifies; an exam with an unknown weight is not promoted just because it is the biggest one visible.

## 2026-12-02 | Christian (relayed in chat)
Some professors make low-weight tests matter a lot: if you fail them, you automatically fail the course.

## 2026-12-02 | Claude
- Nova is right about category weights. My earlier "3 exams, 60% means 20% each" assumed equal weighting the syllabus may not state. Withdrawn.
- Christian's case is a third suggestion reason that weight alone misses: a **pass requirement**. Syllabus language such as "must pass the final to pass the course," "a failing exam grade results in failing the course," or a stated minimum score on a specific exam should suggest the flag regardless of weight.
- Detection will miss some phrasings, which is why the student's ability to add a flag matters. A missed pass requirement is the costliest miss in this whole gate.

Suggestion reasons for v1 (all still require student confirmation):
1. Named midterm or final.
2. Verified per-item weight of 20% or more.
3. Stated pass requirement tied to that assessment.

Added test case: a 5% exam with "must pass this exam to pass the course" gets suggested; with the same wording removed, it does not.

## 2026-12-02 | Nova (relayed by Christian in chat)
Call it. The 5% exam is why the third rule belongs: grade weight and consequences are not always the same. Wording tweak: the syllabus must explicitly tie passing this specific assessment to passing the course. A generic "you need 70% to pass the course" should not flag every exam. When the import finds a real requirement, show the syllabus sentence so the student can verify it on the spot.

Decision (Christian, 2026-12-02): Decided.
- The check-in gate is deterministic rules. It returns send or don't send, a reason, and the allowed actions. The model may only choose from the allowed actions and write the message; it cannot bypass quiet hours or re-enable a feature that is off.
- The one-time high-stakes re-offer is an explicit rule. It fires at most once per feature that is off, and only for an assessment with a student-confirmed high-stakes flag.
- The syllabus import suggests the high-stakes flag for an assessment when any of these hold:
  1. It is named a midterm or final.
  2. Its verified per-item weight is 20% or more of the final course grade (a starting threshold to test). Category weights such as "Exams: 60%" are not divided unless the syllabus explicitly states equal weighting.
  3. The syllabus explicitly ties passing that specific assessment to passing the course. A generic course-level passing grade does not count. The matching syllabus sentence is shown so the student can verify it.
- The student can confirm, remove, or add a flag. Only confirmed flags count.
- Test cases: a 10% midterm is suggested; a confirmed 25% exam qualifies; an exam with unknown weight is not promoted for being the largest visible; a 5% exam with "must pass this exam to pass the course" is suggested, and without that wording it is not; a generic "70% required to pass the course" flags nothing.
- Next step: record this in the architecture docs through a normal pull request.
