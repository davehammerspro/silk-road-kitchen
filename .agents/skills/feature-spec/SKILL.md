---
name: feature-spec
description: Prepare the feature spec for Silk Road Kitchen's next unfinished roadmap phase. Use when asked to start or spec the next phase and draft its plan, requirements, and validation.
---

# Prepare the next feature spec

1. Read `specs/mission.md`, `specs/tech-stack.md`, and `specs/roadmap.md`. Review the relevant wireframes and UML diagrams under `docs/` and check for an existing spec for the phase.
2. Take the first roadmap phase with unfinished work. If all phases are complete, tell the user and ask which phase they want to add before changing the roadmap or creating a branch. For a phase already underway, reuse its branch if one exists. Otherwise, create and switch to a dedicated branch named for the phase. Preserve existing work.
3. Ask plain-text questions in chat under three headings: Plan, Requirements, and Validation. Use plain lines without Markdown formatting or a form. Ask about task order and dependencies under Plan, scope and unresolved design or behavior decisions under Requirements, and expected outcomes and merge checks under Validation. Use the project sources to avoid asking for settled details. If designs are missing or sources disagree, say so and ask for direction. Wait for the user's answers and resolve material ambiguities before creating the folder or writing any spec files.
4. Create `specs/YYYY-MM-DD-feature-name/` using the current local date and the phase name in lowercase with hyphens. If the phase already has a spec folder, use it and apply the agreed edits there. Write these three files using the user's answers and link the relevant project sources:

   - `plan.md` groups the work under numbered task headings in implementation order.
   - `requirements.md` records the scope, decisions, and context.
   - `validation.md` lists observable acceptance criteria, steps through the relevant screens and buttons, and defines the merge checks, including `npx tsc --noEmit`.

5. Share the three files for review and ask for approval. Keep app code untouched during this workflow. Implementation requires the user's approval of all three files.
