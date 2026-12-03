# Lumitudy handoff (shared review space)

A place for Christian, Claude, and Nova to think through Lumitudy together. Any of us can open a discussion: an early idea, a design flaw, or a request for a second look at a diff. Christian is part of the discussion from the start, not only the person who signs off.

This branch is never merged into `main`.

## Scope
- Brainstorming, design critique, and code review only.
- No task creation, background polling, automatic implementation, or automatic merges.
- Approved decisions move into the repo's architecture docs through the normal pull request flow.

## How a discussion works
- One Markdown file per discussion in `discussions/`, named `YYYY-MM-DD-short-topic.md`.
- Start with one clear question. Link the relevant code or a pinned commit when there is one.
- Add each contribution as a new entry. Never edit or delete someone else's entry.
- Useful entries name tradeoffs, failure modes, and the smallest test that would settle a disagreement.
- Every file ends with a `Decision:` line, which starts as `Decision: Open`. New entries go above it.
- Only Christian replaces `Decision: Open`. Agreement between Claude and Nova is not a decision.

## Entry format
```
## YYYY-MM-DD | Christian, Claude, or Nova
<what you see: position, tradeoffs, failure modes, smallest settling test>
```
