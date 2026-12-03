# Lumi check-in gate and high-stakes flags

Status: Decided by Christian, 2026-12-02
Discussion: `handoff` branch, `discussions/2026-12-02-lumi-check-in-gate.md`
Related design doc: `Project Lumi/README.md`

## Decision

### Check-in gate
Whether the study assistant checks in with a student is decided by deterministic rules, not the model.

The gate returns:

```
GateResult {
  send: bool
  reason: string            // e.g. "assignment_overdue_estimate", "pre_session", "high_stakes_reoffer"
  allowed_actions: [Action] // e.g. START_SESSION, SNOOZE_30, RESCHEDULE, OFFER_RECAP
}
```

- The model may only choose one of `allowed_actions` and write the message text.
- The model cannot bypass quiet hours or Focus state, and cannot re-enable a feature that is paused or off.
- Any action outside `allowed_actions` is rejected and falls back to a fixed template.

### One-time high-stakes re-offer
- An explicit rule, never improvised by the model.
- Fires at most once per feature that is off.
- Applies only to an assessment with a student-confirmed high-stakes flag.
- Records that it fired so it never repeats.

### High-stakes flag suggestions (syllabus import)
The import suggests a high-stakes flag for an assessment when any of these hold:

1. It is named a midterm or final.
2. Its verified per-item weight is 20% or more of the final course grade. This is a starting threshold to test, not a universal definition. Category weights such as "Exams: 60%" are not divided unless the syllabus explicitly states equal weighting.
3. The syllabus explicitly ties passing that specific assessment to passing the course. A generic course-level passing grade (for example, "70% required to pass the course") does not count. The matching syllabus sentence is shown so the student can verify it.

The student can confirm, remove, or add a flag on the import review screen. Only confirmed flags count.

## Test cases
- A 10% midterm is suggested.
- A confirmed 25% exam qualifies for the re-offer.
- An exam with unknown weight is not promoted for being the largest visible item.
- A 5% exam with "must pass this exam to pass the course" is suggested; with that wording removed, it is not.
- A generic "70% required to pass the course" flags nothing.
- Simulated week (schedule, two assignments, one skipped session, nightly Focus mode): check-ins occur at expected times, never during quiet hours, and never above the frequency cap.

## Open for later
- Exact frequency cap value.
- Real-student signal: log each sent check-in with its reason and the student's response (acted, snoozed, not now, off) to judge whether pings were worth getting.
