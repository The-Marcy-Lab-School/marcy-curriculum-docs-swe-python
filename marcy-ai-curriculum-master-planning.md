# The AI-Powered Software Engineer

- [Master Curriculum Design Document — F26 Transition Year](#master-curriculum-design-document--f26-transition-year)
- [Executive Summary](#executive-summary)
  - [How to use this document](#how-to-use-this-document)
- [1. Goal and Constraints](#1-goal-and-constraints)
- [2. Fellowship Arc](#2-fellowship-arc)
  - [Q1 (Start of School to Christmas): Computational Thinking and Responsible Use of AI](#q1-start-of-school-to-christmas-computational-thinking-and-responsible-use-of-ai)
  - [Q2 (New Year to Spring Break): Fullstack and AI-Assisted Development](#q2-new-year-to-spring-break-fullstack-and-ai-assisted-development)
  - [Q3 (Late March to Memorial Day): AI-Led Project Building and Exposure to Systems Design](#q3-late-march-to-memorial-day-ai-led-project-building-and-exposure-to-systems-design)
  - [Q4 (Early June to Graduation in August): Capstone — Real Stakeholder](#q4-early-june-to-graduation-in-august-capstone--real-stakeholder)
- [3. Skill Taxonomy](#3-skill-taxonomy)
  - [Group 1: Technical Reasoning](#group-1-technical-reasoning)
  - [Group 2: Implementation](#group-2-implementation)
  - [Group 3: Problem Framing and Product Judgment](#group-3-problem-framing-and-product-judgment)
  - [Group 4: Architecture and Design](#group-4-architecture-and-design)
  - [Group 5: Delegation and Context Engineering](#group-5-delegation-and-context-engineering)
  - [Group 6: Verification and Quality Control](#group-6-verification-and-quality-control)
  - [Group 7: Systems, Operations and Constraints](#group-7-systems-operations-and-constraints)
  - [Group 8: Handoff and Communication](#group-8-handoff-and-communication)
  - [Group 9: Leadership and Development](#group-9-leadership-and-development)
- [4. Developmental Ladders](#4-developmental-ladders)
  - [4.1 The Taste and Discernment Ladder](#41-the-taste-and-discernment-ladder)
    - [Q1 — Recognize obvious quality differences](#q1--recognize-obvious-quality-differences)
    - [Q2 — Justify local choices](#q2--justify-local-choices)
    - [Q3 — Evaluate tradeoffs across a system](#q3--evaluate-tradeoffs-across-a-system)
  - [Q4 — Exercise independent discernment under ambiguity](#q4--exercise-independent-discernment-under-ambiguity)
  - [4.2 The Debugging Ladder](#42-the-debugging-ladder)
    - [Q1 — Orient without panic](#q1--orient-without-panic)
    - [Q2 — Form and test local hypotheses](#q2--form-and-test-local-hypotheses)
    - [Q3 — Trace across boundaries](#q3--trace-across-boundaries)
    - [Q4 — Repair minimally and preserve intent](#q4--repair-minimally-and-preserve-intent)
- [5. Skill-to-Quarter Mapping](#5-skill-to-quarter-mapping)
  - [Q1 — Substrate](#q1--substrate)
  - [Q2 — Delegation Under Supervision](#q2--delegation-under-supervision)
  - [Q3 — AI-Led Systems Exposure](#q3--ai-led-systems-exposure)
  - [Q4 — Capstone](#q4--capstone)
- [6. Assessment Mode Catalogue](#6-assessment-mode-catalogue)
  - [Low cost, high frequency](#low-cost-high-frequency)
  - [Medium cost](#medium-cost)
  - [High cost, use sparingly](#high-cost-use-sparingly)
- [7. Assessment Calendar](#7-assessment-calendar)
  - [Q1](#q1)
  - [Q2](#q2)
  - [Q3](#q3)
  - [Q4](#q4)
- [8. Gates and Transitions](#8-gates-and-transitions)
  - [The Q1→Q2 gate](#the-q1q2-gate)
  - [Handling the Q1 AI policy](#handling-the-q1-ai-policy)
- [9. Build Order for This Year](#9-build-order-for-this-year)
  - [Build now — before Q1 starts](#build-now--before-q1-starts)
  - [Build during Q1 — for Q2](#build-during-q1--for-q2)
  - [Build during Q2 — for Q3](#build-during-q2--for-q3)
  - [Additional build items — from this revision](#additional-build-items--from-this-revision)
  - [Defer — decide with evidence](#defer--decide-with-evidence)
  - [Instrument while building](#instrument-while-building)
- [10. Known Risks](#10-known-risks)

## Master Curriculum Design Document — F26 Transition Year

> **This document is the initial draft of our intentions for F26.** We wrote it before the year began, and we built [the F26 scope and sequence](scope-and-sequence.md) from it. Where the two disagree, the scope and sequence describes what is taught this year and when. Three items in this draft will not happen this year, because the scope and sequence has no session for them and F26 has no Lab block to hold them: the Q1 endgame critique unit (§5 and §8), and the regression hunt and harder salted code review that §7 schedules every two weeks in Q2.

---

## Executive Summary

If the fellowship is moving from hand-coded full-stack implementation toward AI-assisted product engineering, the curriculum needs to shift from measuring whether fellows can produce code to measuring whether they can frame problems, direct AI, read and critique generated code, verify correctness, and defend technical decisions. This document names the competencies behind that shift and proposes an assessment model that identifies genuine understanding and repeatable engineering process, rather than mistaking polished AI-assisted output for engineering competence.

**The Problem.** The entire software industry is currently struggling with the Juniors-with-AI Paradox. Generative tooling lets early-career engineers ship polished code on day one, while simultaneously masking whether they understand what they built, how to debug it when it breaks, or why specific architectural tradeoffs were made.

**The Marcy Differentiator.** While traditional CS programs double down on abstract theory and bootcamps continue teaching mechanical syntax generation — which AI is rapidly automating — Marcy trains and certifies autonomous engineering judgment. By evaluating prediction before execution, ownership without authorship, and defensible technical reasoning, Marcy produces the rarest and most valuable profile in today's hiring market: junior engineers who can direct, critique, and debug AI-accelerated output with the discernment of engineers years ahead of them.

_Ownership without authorship, in plain language: a fellow remains responsible for every line of code in a project even if they didn't personally write every line of it._

---

### How to use this document

This merges two source documents: the **Curriculum Transition Plan** (vision, constraints, fellowship arc) and the **AI-Assisted Software Engineering Skills** framework (skill taxonomy, assessment modes). It is a design reference, not a syllabus. Sections 1–4 are stable and should change slowly. Sections 5–8 are working design specs for this year. Section 9 is the build queue.

**Integration notes — decisions made in merging, open to revision:**

1. The skills framework was originally written against a PERN/JavaScript assumption. All language-specific content needs to be converted to Python/Flask.
2. The taste-and-discernment progression has been promoted from a sub-note to its own section (§4.1). It is the clearest developmental ladder in the taxonomy, and other skill groups should be calibrated against it rather than assessed as binary have/have-not. As of this revision, debugging has a parallel ladder at §4.2 — §4 as a whole is titled "Developmental Ladders" to hold both.
3. A build-order queue (§9) has been added to reflect the transition plan's staging constraint.
4. Quarter labels are consistent throughout: **Q1** runs from the start of school to Christmas, **Q2** from New Year to spring break in March, **Q3** from late March to Memorial Day, and **Q4** (capstone) from early June to graduation in August. [The scope and sequence](scope-and-sequence.md) gives the exact dates.
5. **Revision pass:** Q3 has been restructured from four full-quarter specialization tracks into a rotating systems-module design ("AI-Led Project Building and Exposure to Systems Design"). Technical Interview Prep now threads through Q1–Q3 rather than being absent from the arc. This changes §2, §5 (Q3), §6, §7 (Q1–Q3), §9, and §10 (the DSA-gap risk). Where the restructure resolves or changes a previously flagged risk, that's noted inline rather than silently removed, so the reasoning stays visible.
6. An Executive Summary has been added above this section as an external-facing framing layer — it argues the case for the shift (the "Juniors-with-AI Paradox" and the Marcy differentiator); Sections 1–10 remain the internal design reference.
7. **Second revision pass:** added the Debugging Ladder (§4.2), a direct behavioral definition of "ownership without authorship" for Q4 — see the cross-reference there. Also added two open design questions (Group 3's reframe-as-strength question in §3, Group 5's token-cost-as-standing-expense question in §3) and one build item (§9) generalizing the Q3 cost-module funding question into a program-wide policy question.

---

## 1. Goal and Constraints

**Goal.** Produce fellows fluent in Python and capable of using AI-assisted coding tools to solve ambiguous business problems, owning the full product development process from inception through implementation to iteration.

**Constraints.**

The current program is optimized for a different language and a different end goal, and transition time is limited. Three principles follow:

- **Coherence before perfection.** The first-year plan creates a teachable transition path — meaningful Python fluency, responsible introduction of AI-assisted development, and room for instructors to run experiments and gather evidence about what a Python-native, AI-assisted product engineering program actually requires.
- **Decisions in stages.** The immediate design priority is the first units — Command Line Interface, Computational Thinking, and Object-Oriented Programming — because they determine whether fellows can succeed in everything downstream. Later units get redesigned with evidence from fellow progress and instructor experience.
- **Scope of the first step, not scope of the ambition.** We are not lowering the target. We are managing the first move, using existing curriculum as raw material and letting real constraints force creative, evidence-generating choices.

**The premise underneath all of it.** _Writing code by hand_ is decreasingly necessary as a description of daily work. _Being able to_ write code by hand remains necessary, because the skills in Groups 1 and 3–6 of §3 are verification and judgment skills, and judgment is residue from having built things badly a few times. The curriculum's central problem is manufacturing that residue on a compressed timeline.

---

## 2. Fellowship Arc

### Q1 (Start of School to Christmas): Computational Thinking and Responsible Use of AI

**Python topics:** CLI, Git & GitHub · Python syntax · Python ecosystem (pip, venv, requirements.txt — _confirm this is still the right stack to teach, or whether a modern, more abstracted tool like `uv` now serves the pedagogical goal better_) · OOP (everything is an object)

**AI topics:** Basic AI fluency — how prediction engines work · Prompting · Risks, ecological and ethical implications · Academic impact of reliance · Marcy's AI usage and academic honesty policy

**Technical Interview Prep:** Solving level-1 GCF-style problems using Python's built-in list methods · Array, string, and dictionary manipulation. By the end of the Python unit, instructors should have identified which fellows need targeted support with computational thinking fluency.

**Outcomes.** Fellows can build a CLI application with organized file structure, separation of concerns, and consistent abstraction levels. Fellows can leverage AI as a sparring partner to push their learning and understanding of code — not to generate it for them, and not to shortcut to a quick answer.

**Design intent:** This is the only quarter where hand-writing is the default, which makes it the only quarter that reliably builds _expectation_. Everything in Q2 depends on fellows arriving with a predictive model of what correct code looks like.

**Open questions carried from this design pass:**

- What are the actual operational norms for AI use in Q1 — what does "sparring partner, not generator" look like moment to moment, not just as a policy statement?
- How can AI be used to teach classes and OOP specifically? Fellows need to grasp the basic shape of a class without getting lost in syntax, and need to be able to identify when an implementation is missing something from that shape. Does AI help build that recognition, or does it let fellows skip past the confusion that would otherwise build it?
- How do we deliberately expose fellows to the pain of a poorly designed class, given they won't be hand-writing enough broken ones to feel it by accident at this pace?
- What's the fast, low-noise way to identify who's struggling with computational fluency during Technical Interview Prep, and what precisely they're struggling with? Willingness to talk through an idea out loud may be a better early signal than correctness.

### Q2 (New Year to Spring Break): Fullstack and AI-Assisted Development

**Format:** Given a list of problems, fellows choose one and build a fullstack solution to it — the first quarter where the problem isn't fully handed to them.

**Topics:** HTML & CSS · APIs · Servers (Flask) and Server-Side Rendering · Databases (Postgres, SQL)

**AI topics:** Model selection and evaluation · What AI is good at and bad at · Token and context window management · Skills and memory · AI-assisted workflow (research → plan → implement → test → refine → iterate)

**Technical Interview Prep:** Big O · Algorithm patterns (sliding window, two pointers, binary search, sorting) · Abstract data types (linked lists, stacks, queues, trees, recursion).

**Outcomes.** Fellows can build a fullstack SSR application using Flask, HTML/CSS, and Postgres for a stakeholder (_simulated or real — TBD, see §9_). They can create thorough documentation and application architecture and leverage AI to implement their plans. They can communicate technical and product decisions to teammates and their engineering manager. They can form preferences and speak intelligently about their AI workflow. They take ownership over their AI-assisted work product.

**Design intent:** The mode inverts here — AI moves from tutor to implementer. The failure mode inverts with it (see §3, Group 6).

### Q3 (Late March to Memorial Day): AI-Led Project Building and Exposure to Systems Design

**Reframed from a four-track specialization quarter into a systems-exposure quarter.** Fellows no longer commit to one of four tracks for the full quarter. Instead, they're given a functioning full-stack CRUD application and asked to leverage AI to quickly assess options and implement a solution across a rotation of systems constraints:

- **Deployment & environments** — get it running somewhere real, and configure environment variables correctly across environments. This module runs first, so that every later module presents against a running application rather than a local server.
- **Security** — implement an auth strategy that actually protects the application.
- **Testing** — add 10 new features without breaking existing functionality.
- **Cost** — given a fixed budget (e.g. $30 in Anthropic API credits), build a feature that calls the Claude API for recommendations, and refine the approach to minimize cost.
- **Bottlenecks & sandboxing** — safely execute third-party or untrusted code.

**Goals.** Move from exposure to ideas (in seminar) to tangible experience (in the build). The skill being drilled is the same across all five modules: develop a mental model of the constraint fast enough to make a decision, articulate that decision, communicate it to AI so it can implement it, and communicate it to a stakeholder to validate it.

**Other general areas to explore.** These four areas are no longer full-quarter commitments — they're domain contexts a fellow can choose to frame their systems-module work within:

1. **Business Applications** — deployed software tools solving operational or stakeholder problems, using whatever stack fits.
2. **Data & Automation Systems** — Python workflows that move, transform, connect, or automate information across systems.
3. **Cloud & Production Systems** — deployment, infrastructure, and reliability practices that make tools usable by real people.
4. **AI-Enabled Products** — applications and workflows using AI/ML capabilities to solve business problems, without assuming fellows become data scientists.

**Structure.** Ideas are introduced in seminar; the assessment requires fellows to demonstrate the skill directly (see Essential Skill below), not just discuss it.

**Essential skill — the 24-hour spec loop.** State the problem → interrogate the stakeholder about requirements → return in 24 hours with a spec → get feedback → return in 24 hours with the tools/approach → implement → present.

**Technical Interview Prep:** Live interview practice.

**Outcomes.** Fellows can follow a systematic process toward a detailed understanding of a problem. They can explore a new domain area and learn a new set of skills in order to articulate a solution. They can communicate technical and product decisions effectively to teammates, engineering managers, and external stakeholders, both technical and non-technical.

**Stakeholder.** Mentors who have solved the problem in the real world and can give direct, experienced feedback: Did you pick the right stack? What mistakes did you make using that stack — file organization, abstraction levels, and so on?

**Design intent.** This still builds ecosystem literacy and the failure catalogue (§3, Groups 4 and 6) — but now through repeated, tight loops across systems constraints rather than three months embedded in one domain. It also substantially changes the track-equity risk raised in the original design (see §5): a fellow no longer bets a full quarter, and their income, on which track they picked.

### Q4 (Early June to Graduation in August): Capstone — Real Stakeholder

**Design intent:** The first time requirements are genuinely ambiguous and shifting, because a real stakeholder supplies them. Problem framing (§3, Group 3) becomes the primary load.

---

## 3. Skill Taxonomy

This section copies section 2 of [the skills taxonomy](skills-taxonomy.md), the list of skills the learning management system reads. When the two documents disagree, the skills taxonomy is correct. The equity notes, developmental notes, open question and organizational consideration under the groups belong to this planning document alone.

Nine groups. Column meanings: **Group** is the top level the Fellows grid shows. **Canonical Skill ID** is a stable kebab-case identifier. **Skill Definition** names an observable capability and starts with a verb. **Evidence and recurrence** names the assignment types that carry the tag and how many data points a year they give.

### Group 1: Technical Reasoning

Saying what code does, why it was written that way, what a concept means, and what an approach costs. The short responses live here, as do the exit tickets and the prediction exercises. The line between this group and Verification and Quality Control is that this group reasons about code to say what it does and why, and Verification judges whether it is right.

| Canonical Skill ID            | Skill Name                  | Skill Definition                                                                                                                                                                                  | Evidence and recurrence                                                                                                                                                                          |
| ----------------------------- | --------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `reading-and-predicting-code` | Reading and Predicting Code | Read code you did not write, build a model of its intent from its names and structure, and predict its output or final state for a given input.                                                   | Short response prediction questions weekly in Q1 (about 12), prediction-before-execution exercises weekly in Q1, the reading-unfamiliar-code unit, case studies, salted reviews. Over 20 a year. |
| `explaining-a-concept`        | Explaining a Concept        | Explain a programming concept accurately in plain language, using its correct terminology and an example or analogy.                                                                              | Short response explanation questions weekly in Q1 and Q2 (about 15), the Mod 1 project reflection, the onboarding blog, the teaching demo. Over 15 a year.                                       |
| `justifying-a-design-choice`  | Justifying a Design Choice  | Explain, in writing or aloud, why one piece of code or one sub-problem was solved one way rather than another, naming what the choice buys and what it costs, using concepts from the curriculum. | Short response "why was it written this way" questions (about 6 in Q1, more in Q2), case study exit tickets, architecture defense, mentor stack review. About 10 a year.                         |
| `algorithmic-complexity`      | Algorithmic Complexity      | Reason about how an approach's runtime or memory grows with input size, including the cost of each operation on a data structure, and choose between approaches on that basis.                    | Mod 1 lists work on the cost of `insert` versus `append`, Technical Interview Prep in Q1 and Q2, the DSA unit, the Q3 bottlenecks module. About 6 a year.                                        |

**Equity note.** Prior exposure buys the most advantage here, and AI most convincingly papers over its absence. A fellow can ship a working Flask app with none of this. Detection has to be deliberate and early.

### Group 2: Implementation

Writing code that satisfies a specification, shown by passing its tests, passing a visual check, or meeting its listed requirements. One row per layer of the stack or paradigm, so that a fellow who is strong in Python logic and weak in SQL shows as two figures rather than one average.

| Canonical Skill ID               | Skill Name                     | Skill Definition                                                                                                                                                                | Evidence and recurrence                                                                                                  |
| -------------------------------- | ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| `python-programming`             | Python Programming             | Write Python that represents data with the built-in types, expresses logic with functions, conditionals and iteration, handles input and errors, and is organized into modules. | Every Q1 coding assignment, the Mod 1 project, proctored hand-coding, and every later quarter's Python. Weekly all year. |
| `object-oriented-programming`    | Object-Oriented Programming    | Model data and behavior with classes, using encapsulation, inheritance and polymorphism where they fit.                                                                         | Mod 2, the Postgres-backed models in Q2, project models, the capstone. About 6 a year.                                   |
| `algorithms-and-data-structures` | Algorithms and Data Structures | Implement a solution to an algorithmic problem using the right data structure and a known pattern, within a stated complexity.                                                  | Technical Interview Prep in Q1 to Q3, the DSA unit, live interview practice. Ongoing all year.                           |
| `markup-and-styling`             | Markup and Styling             | Build an accessible, responsive page with HTML, CSS and a templating language.                                                                                                  | Mod 3 and its portfolio project, every project's interface, the capstone. About 8 a year.                                |
| `server-side-development`        | Server-Side Development        | Build a server that handles requests, renders responses, consumes external APIs, and organizes its routes, models and views.                                                    | Mod 5, the Flask CRUD application, the Q2 project, every Q3 module, the capstone. About 12 a year.                       |
| `data-persistence-and-querying`  | Data Persistence and Querying  | Create tables, write queries with joins and aggregates, and connect an application to its database.                                                                             | Mod 6, the Q2 project, every Q3 module, the capstone. About 10 a year.                                                   |

### Group 3: Problem Framing and Product Judgment

Turning a vague ask into something buildable. Assessed by plan review on every project and by the Q3 spec loop.

| Canonical Skill ID                | Skill Name                      | Skill Definition                                                                                                                            | Evidence and recurrence                                                                                                                       |
| --------------------------------- | ------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| `requirement-elicitation`         | Requirement Elicitation         | Ask a stakeholder the questions that reveal the real constraints behind a request, and record the requirements that result.                 | Session 1 of each Q3 module loop (5), the Q2 project's problem selection, the capstone's stakeholder requirement translation. About 7 a year. |
| `scope-definition`                | Scope Definition                | State what the first version must do and what it will not, separate must-have from nice-to-have, and say what "done" means before building. | Plan review on the Q2 project, each Q3 module spec (5), the capstone spec, the capstone learning plan's success criteria. About 8 a year.     |
| `prioritization-under-constraint` | Prioritization Under Constraint | Order the work by importance, dependency and available time, and explain the order.                                                         | Project plans (about 7), the 24-hour loop's build days, the Mod 1 project's feature-at-a-time rule. About 8 a year.                           |
| `user-empathy`                    | User Empathy                    | Describe who the software is for and what they will actually do with it, and let that description decide the design.                        | The product spec's "what, who, why" overview on each project (about 7), the capstone learning plan. About 8 a year.                           |

**Equity note.** Fellows managing work and family obligations often have _more_ real-world experience with constrained decision-making than CS graduates do. This is a group where they can lead. Name that to them explicitly rather than hoping they infer it.

**Open question.** How do we help fellows name this as a strength rather than experience it as something embarrassing, or as a struggle unique to them? The framing needs to be built into how the group is taught — a slide or a one-time pep talk won't hold against months of fellows privately comparing themselves to an imagined "normal" CS background.

### Group 4: Architecture and Design

Where the boundaries go and why. The decisions most expensive to reverse.

| Canonical Skill ID        | Skill Name              | Skill Definition                                                                                                                                                                                                                                          | Evidence and recurrence                                                                                                                                                                             |
| ------------------------- | ----------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `code-organization`       | Code Organization       | Organize code into modules and layers that each have one responsibility, and keep each function at one level of abstraction.                                                                                                                              | The Mod 1 project's code organization criteria, the case study, Flask MVC and blueprints, the Q2 project, every later project's structure criterion. About 10 a year.                               |
| `data-modeling`           | Data Modeling           | Represent an application's data with the shape that fits it, from a list of dictionaries in a command-line program to a normalized relational schema with its relationships, and justify the shape against the operations the application performs on it. | Mod 1 lists and dictionaries work, the Mod 1 project's data structure, the Postgres unit's schema design session and assignments, the Q2 project's ERD, the capstone ERD. About 11 a year.          |
| `interface-design`        | Interface Design        | Design the routes, request and response shapes and error behavior of a server so that a client can rely on them.                                                                                                                                          | The Flask CRUD application, the Q2 project, the Q3 modules. About 4 a year.                                                                                                                         |
| `extensibility`           | Extensibility           | Design so that the next change is cheap, and add a feature to an existing codebase without breaking what it already does.                                                                                                                                 | The Q3 testing module ("add features without breaking existing functionality"), extension-under-constraint assessments, the capstone's second iteration. About 3 a year. Flagged: at the threshold. |
| `technology-selection`    | Technology Selection    | Choose the tool or approach that fits this problem from the options available, and justify the choice against the alternatives.                                                                                                                           | Session 3 of each Q3 module loop (5), the mentor stack review, the capstone learning plan's tech stack. About 7 a year.                                                                             |
| `evaluating-code-quality` | Evaluating Code Quality | Judge a piece of code or a proposed solution for readability, simplicity and fit for its purpose, and justify the judgment with curriculum concepts.                                                                                                      | Short response "is this a good solution" questions, salted reviews' architectural tier, code review in Q2 and Q3, the taste ladder's spine questions. About 10 a year.                              |

**Developmental note.** Evaluating Code Quality is the gradable form of taste and discernment, which has its own four-stage progression across the quarters — see §4.1.

### Group 5: Delegation and Context Engineering

Directing a model. Nothing in Q1 grades it; from Q2 the spec artifact submission grades it on every project.

| Canonical Skill ID                  | Skill Name                        | Skill Definition                                                                                                                                        | Evidence and recurrence                                                                                                                                  |
| ----------------------------------- | --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `spec-writing-for-models`           | Spec Writing for Models           | Write an instruction precise enough that a model produces the intended artifact, naming the task, the constraints, the context and the expected output. | Spec artifact submission on every project from Q2 (about 7), the Q2 opening session's workflow. About 8 a year.                                          |
| `task-decomposition-for-delegation` | Task Decomposition for Delegation | Break a piece of work into units a model can execute reliably, and say why that unit size.                                                              | The research-plan-implement workflow on every project (about 7), the Q3 build days. About 7 a year.                                                      |
| `context-management`                | Context Management                | Decide what a model receives, what persists across sessions and what is left out, and recognize when a session has degraded and needs a reset.          | The Q2 context windows session, the context-management exercise (once), the spec artifacts' context sections. About 3 a year. Flagged: at the threshold. |
| `scope-containment`                 | Scope Containment                 | Detect when generated output exceeds what was asked, and reject the excess rather than accept it.                                                       | The Q2 scope containment session, salted reviews from Q2 (about 8), the Q3 module reviews. About 10 a year.                                              |
| `iterative-correction`              | Iterative Correction              | Steer wrong output toward right output without restarting, and recognize when restarting or typing it yourself is cheaper.                              | Spec artifact submissions that show the correction history (about 7), the AI-interaction transcript reviews. About 7 a year.                             |

**Equity note.** Access stratification bites hardest here, because frontier tooling costs money. Whatever we teach must degrade to free tiers, and we should say out loud which capabilities are paid-tier — so fellows entering the workforce advocate for tooling budgets rather than assuming they're personally behind.

**Organizational consideration.** To what extent should token and API costs simply be treated as a cost of doing business for Marcy — the same category of expense as laptops or software, baked into each fellow's cost of attendance — rather than something fellows absorb individually or go without? This is a program-budget decision, not a curriculum one, but it determines whether the equity note above is aspirational or actually true. It also generalizes the Q3-specific funding question already raised in §5 and §9 (the $30 API-credit module) into a standing policy rather than a one-quarter patch.

### Group 6: Verification and Quality Control

If output is nearly free, this group is most of the job. The salted review and the regression hunt are its instruments.

**Developmental note.** Methodical Debugging has its own four-stage progression across the quarters, parallel to taste in Group 4 — see §4.2.

| Canonical Skill ID          | Skill Name                     | Skill Definition                                                                                                                                              | Evidence and recurrence                                                                                                                                          |
| --------------------------- | ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `detecting-plausible-wrong` | Detecting Plausible-Wrong Code | Find the defects in generated code that is well named, well formatted and subtly incorrect, at the obvious, subtle and architectural tiers.                   | Salted code review biweekly in Q1 and Q2 (about 11), the constraint-specific reviews in Q3 (5), the Q1 endgame critique unit. About 17 a year.                   |
| `reading-a-traceback`       | Reading a Traceback            | Read a traceback from the bottom up to name the error type, the failing line and the call that supplied the value, and state the cause.                       | Short response debugging questions weekly in Q1 (about 8), the Mod 1 objectives on tracebacks across modules. About 8 a year, nearly all in Q1.                  |
| `methodical-debugging`      | Methodical Debugging           | Reproduce a failure in code you did not write, form a hypothesis, isolate the cause with a targeted check, and repair it minimally while preserving the rest. | Regression hunts biweekly in Q2 (about 5), the longitudinal debugging log in Q1, the "debugging code you did not write" session, the Q3 modules. About 8 a year. |
| `requirement-verification`  | Requirement Verification       | Judge whether a piece of code satisfies a stated requirement, and name what is missing or extra.                                                              | Short response "does this meet the requirement" questions, the acceptance step of every delegated task, salted reviews' architectural tier. About 8 a year.      |
| `testing-strategy`          | Testing Strategy               | Decide what to test and at what level, write tests that prove it, and say what a passing test does and does not show.                                         | The Mod 1 TDD unit and its assignment, the Mod 1 project's tests, the Q3 testing module, the capstone's regression tests. About 5 a year.                        |
| `edge-case-reasoning`       | Edge-Case Reasoning            | Identify the empty, missing, oversized and malformed inputs a function or a program will receive, and handle each one.                                        | The Mod 1 project's input validation criteria, the Flask forms session, the Q3 security module, test suites. About 6 a year.                                     |

Three rows here and in Group 4 are judgments about code the fellow did not write, told apart by the question each answers: Evaluating Code Quality asks whether the code is good, Detecting Plausible-Wrong asks whether it is wrong, and Requirement Verification asks whether it is complete. A salted review divided into its three tiers tags one row per tier. A review graded as a single section has no default tag: the instructor chooses the row most relevant to what that review asked for, and a model assigning the tag chooses by the same relevance rather than by a fixed rule.

**Equity note.** Under the old model, a struggling fellow shipped visibly broken code and we caught it in week two. Now they ship deployed, running, subtly broken code — and the feedback signal is _positive_. Early-warning infrastructure has to be rebuilt around this group specifically, and it has to key on process artifacts rather than output inspection.

### Group 7: Systems, Operations and Constraints

The Q3 modules, each a seven-session loop against a shared application, plus Git from Mod 0 and configuration from Flask.

| Canonical Skill ID            | Skill Name                  | Skill Definition                                                                                                                                                           | Evidence and recurrence                                                                                                                                      |
| ----------------------------- | --------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `version-control`             | Version Control             | Work from the command line to keep a readable history with small commits and clear messages, work on a branch, open and merge pull requests, and resolve a merge conflict. | The Mod 0 command line and collaboration assignments, every project's commit and branch criteria (about 8). About 10 a year.                                 |
| `security`                    | Security                    | Implement authentication and authorization, reject hostile input, and manage secrets so that the application resists the common attacks on its stack.                      | The Q2 passwords and authorization sessions and their assignments, the Q3 security module, the sandboxing half of the Q3 bottlenecks module. About 5 a year. |
| `deployment-and-environments` | Deployment and Environments | Run the application somewhere real and configure it correctly across development and production with environment variables.                                                | The Flask configuration session, the Q3 deployment module, the capstone deployment. About 4 a year.                                                          |
| `scalability-reasoning`       | Scalability Reasoning       | Identify where a system will break as load, data or users grow, and tell the actual bottleneck from the one that feels likely.                                             | The Q3 bottlenecks module, constraint-shift redesign assessments. About 3 a year. Flagged: at the threshold.                                                 |
| `cost-awareness`              | Cost Awareness              | Estimate what a design costs to run, including service and token costs, and reduce it without losing what the feature is for.                                              | The Q3 cost module and its paired cost-and-failure audit. About 2 a year. Flagged: below the threshold.                                                      |

### Group 8: Handoff and Communication

Writing and speaking so that the work survives changing hands.

| Canonical Skill ID          | Skill Name                | Skill Definition                                                                                                                                           | Evidence and recurrence                                                                                                                                                                                                                                   |
| --------------------------- | ------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `technical-writing`         | Technical Writing         | Write prose that is clear, organized, free of spelling and grammar errors, and rendered as intended.                                                       | The writing section of every short response (about 25 a year), README and reflection criteria on every project, the onboarding blog. Over 30 a year.                                                                                                      |
| `code-readability`          | Code Readability          | Name, structure and comment code so that a reader can follow what it does and why, following the language's style conventions.                             | Every project's craftsmanship criterion (about 8), the Q1 case study, code review in Q2 and Q3. About 10 a year. The weekly coding assignments do not count here: the model scores style inside each exercise's one score, never as a section of its own. |
| `documentation`             | Documentation             | Write a README, setup instructions and decision notes that let someone else, or a fresh model session, set up, run and extend the project.                 | Every project's README criterion (about 8), the capstone handoff test and cold-context handoff. About 10 a year.                                                                                                                                          |
| `architecture-articulation` | Architecture Articulation | Explain and defend the design of an entire system, in writing or aloud, to a technical audience that has not seen it, including decisions made by a model. | Architecture defense at Q2 module ends, each Q3 module presentation (5), the mentor stack review, Yoodli project questions. About 9 a year.                                                                                                               |
| `stakeholder-presentation`  | Stakeholder Presentation  | Present what was built, for whom and why to a non-technical audience, and translate technical constraints into their terms.                                | Q3 presentations to mentors, the capstone engineering fair, the teaching demo. About 4 a year.                                                                                                                                                            |
| `interview-communication`   | Interview Communication   | Answer a technical or behavioral interview question aloud with a clear structure and specific evidence from your own work.                                 | Yoodli assignments, live interview practice in Q3, behavioral interview recordings in Q4. Frequency depends on the Yoodli cadence; at least 10 a year in Q4 alone.                                                                                        |

**Equity note.** This is the strongest differentiator our fellows have against CS graduates, and the group most directly aligned with the existing five competencies. Weight it accordingly.

### Group 9: Leadership and Development

The skills the Leadership & Development course assesses, derived from the criteria on its assignments on the live LMS. Completion criteria ("Completion & Effort", "Completion & Focus", "Complete Outline") map to no skill, because they record that work was handed in rather than how well.

| Canonical Skill ID             | Skill Name                   | Skill Definition                                                                                                                                          | Evidence and recurrence                                                                                                                                                                                                           |
| ------------------------------ | ---------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `self-reflection`              | Self-Reflection              | Connect an experience, reading, film or discussion to your own identity, values and growth, with specific evidence from your life.                        | The "Reflection & Insight", "Thoughtfulness & Self-Reflection" and "Self-Awareness & Identity" criteria, roughly weekly in each unit; the Mod 1 project reflection. Over 10 a year.                                               |
| `applying-leadership-concepts` | Applying Leadership Concepts | Apply a named concept from the leadership curriculum, such as social identity, intersectionality or socialization, accurately to a case or an experience. | The "Application of Course Concepts", "Understanding of Intersectionality", "Unit 1 Connections" and "Socialization & Intersectionality" criteria, roughly weekly. Over 10 a year.                                                |
| `evidence-based-reasoning`     | Evidence-Based Reasoning     | Support a claim with specific evidence and a line of reasoning the reader can follow.                                                                     | The "Development & Evidence" and "Communication & Evidence-Based Reasoning" criteria, roughly weekly. Over 10 a year.                                                                                                             |
| `ethical-reasoning`            | Ethical Reasoning            | Reason about equity, power and responsibility in a workplace situation and propose a recommendation someone could act on.                                 | The "Systems, Equity & Ethical Reasoning", "Actionable Workplace Recommendations" and "Professional Responsibility" criteria on the film reflection and the closeout assessment. About 4 a year.                                  |
| `storytelling`                 | Storytelling                 | Craft a narrative with a throughline, a structure that guides the reader, and development from one part to the next.                                      | The "Story Development", "Meaning & Throughline", "Storytelling & Development" and "Organization & Cohesion" criteria across the Mosaic of Me sequence. About 5 a year.                                                           |
| `writing-conventions`          | Writing Conventions          | Write with correct grammar, spelling and punctuation in a leadership assignment.                                                                          | The "Clarity & Writing Conventions" criterion on the Mosaic final and the closeout assessment. About 3 a year. Flagged: at the threshold. A separate row from Technical Writing because the two courses grade writing separately. |
| `professional-identity`        | Professional Identity        | Articulate your strengths, values and professional identity, and connect them to the career you are preparing for.                                        | The "Strengths, Values & Professional Identity" criterion, the capstone learning plan's motivation, behavioral interview preparation. About 4 a year.                                                                             |
| `career-materials`             | Career Materials             | Produce a resume, cover letter or profile tailored to one specific employer or audience.                                                                  | Resume and cover letter assignments, the GitHub profile and README guide, the published blog. Frequency depends on the career curriculum; at least 3 a year.                                                                      |

Forty-eight rows in nine groups. Five are flagged for recurrence: Extensibility, Context Management, Scalability Reasoning and Writing Conventions sit at three data points a year, and Cost Awareness at two. Their figures are read as grades rather than trends.

---

## 4. Developmental Ladders

Two skills in the taxonomy have a clean four-stage developmental arc that maps to the quarters: taste & discernment (Evaluating Code Quality, §3, Group 4) and debugging (Methodical Debugging, §3, Group 6). Use both as calibration spines — when defining outcomes for skills in either group, ask which rung of the relevant ladder the fellow is standing on, rather than treating the skill as binary have/have-not.

### 4.1 The Taste and Discernment Ladder

#### Q1 — Recognize obvious quality differences

Fellows are not yet expected to have mature taste. The goal is exposure and contrast. They should be able to say:

- "This code is easier to read than that code."
- "This function is doing too many things."
- "This variable name helps me predict what the value is."
- "This AI output looks polished, but I don't fully understand it."
- "This solution works, but I can't explain why."

Taste at the level of **noticing.**

**Spine question:** _Can you distinguish understandable from confusing, simple from overcomplicated, and explained from merely working?_

#### Q2 — Justify local choices

Taste becomes more than preference. Fellows explain why one local implementation choice beats another — two function names, two ways to structure a route handler, two data shapes, two test cases, two AI-generated solutions. The move is from "I like this better" to "this is better because it makes the next change easier / exposes the edge case / separates responsibilities / reduces duplication / makes state easier to track."

Taste at the level of **justified local judgment.**

**Spine question:** _Can you give a reason for a design choice using concepts from the curriculum?_

#### Q3 — Evaluate tradeoffs across a system

Fellows reason about consequences across files, features, and users:

- "If we put this logic in the view, it's faster now but harder to test later."
- "This schema works for the first feature but will fight us when we add roles."
- "This abstraction is premature."
- "This duplication is acceptable for now because the second case may diverge."
- "This AI-generated refactor is too broad for the bug we asked it to fix."

Taste at the level of **tradeoff reasoning.**

**Spine question:** _Can you explain what a choice buys, what it costs, and when that tradeoff is acceptable?_

### Q4 — Exercise independent discernment under ambiguity

Not picking the right answer from known options — making a defensible call when the problem is underspecified. Fellows can reject an AI solution that works but is misaligned, choose between competing architectures, identify when a feature request should be narrowed, decide when _not_ to abstract, decide when to rewrite vs. patch, and articulate what they'd monitor or revisit.

Taste at the level of **independent professional judgment.**

**Spine question:** _Can you make and defend a context-sensitive decision when there is no single correct answer?_

### 4.2 The Debugging Ladder

**The spine:** orient → hypothesize → isolate → repair → explain.

Debugging is the second skill in the taxonomy with a clean four-stage developmental arc — distinct from taste, but calibrated against the same quarters. It matters on its own schedule: "debugging code you didn't write" only becomes the dominant daily activity once AI starts implementing, which is Q2 onward.

#### Q1 — Orient without panic

At Q1, the goal isn't independent debugging. The goal is to avoid thrashing. A fellow entering unfamiliar code should be able to answer basic orientation questions:

- What is this app supposed to do?
- Where does the broken behavior show up?
- What files seem relevant?
- What did I try?
- What did I observe?
- What do I know versus what am I guessing?

Debugging at the level of **orientation and observation.**

**Spine question:** _Can you slow down, reproduce the issue, identify the relevant surface area, and describe the failure in concrete terms?_

This matters because novice debugging often collapses into random edits — and in AI-assisted work, that gets worse: random prompting, random patching, asking the model to "fix it," accepting a plausible change, and losing track of what changed. Q1 should reward disciplined observation before intervention.

#### Q2 — Form and test local hypotheses

By Q2, fellows debug with hypotheses instead of vibes. They should be able to say:

- "I think this bug is happening because this value is undefined before render."
- "I expect this route handler to receive this parameter."
- "I'm going to log here because this is the boundary between frontend and backend."
- "If my hypothesis is right, this test/log/output should show X."
- "That didn't happen, so I'm narrowing elsewhere."

Debugging at the level of **local causal reasoning.**

**Spine question:** _Can you form a plausible hypothesis, choose a targeted check, and update your theory based on evidence?_

This is where debugging code you didn't write starts to become meaningfully different from debugging your own. Fellows can't rely on memory of what they meant — they have to infer intent from artifacts alone.

#### Q3 — Trace across boundaries

By Q3, fellows debug across multiple files or layers:

- UI → event handler → API call → route → database query
- test failure → implementation → dependency → fixture
- model output → generated diff → regression
- state update → render behavior → async timing

Debugging at the level of **system tracing.**

**Spine question:** _Can you trace a bug across boundaries, isolate the layer where the actual mismatch occurs, and avoid over-fixing unrelated code?_

This matters especially in AI-assisted development, because models often "fix" by broadening scope. A fellow needs to know whether the problem is a wrong data shape, a wrong assumption, a wrong state lifetime, wrong async sequencing, a wrong boundary contract, a wrong test, or a wrong abstraction. At Q3, fellows should also start recognizing when the first visible error is a symptom, not the cause.

#### Q4 — Repair minimally and preserve intent

By Q4, a fellow can debug unfamiliar code with professional restraint. They can:

- infer the original design intention
- identify the smallest safe change
- avoid rewriting just because they dislike the style
- preserve existing behavior outside the bug
- add a regression test or verification step
- explain the root cause and why the fix is appropriate
- decide when the code is too unclear and needs refactoring, not just patching

Debugging at the level of **ownership without authorship** — the fellow remains accountable for the correctness of code they didn't originally write, in exactly the sense the Executive Summary uses that phrase.

**Spine question:** _Can you make a minimal, justified repair in unfamiliar code while preserving the system's intent and preventing recurrence?_

This is the concrete, behavioral version of what the Executive Summary names abstractly. If "ownership without authorship" ever needs a rubric rather than a slogan, Q4 of this ladder is it.

---

## 5. Skill-to-Quarter Mapping

### Q1 — Substrate

| Group                                   | Load                                                                                                            |
| --------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| **1, 2 — Reasoning and implementation** | **Primary.** Only quarter where hand-writing is the default; the only quarter that reliably builds expectation. |
| **4 — Architecture (partial)**          | File structure, separation of concerns, abstraction levels. Already in the Q1 outcomes; transfers directly.     |
| **5 — Delegation (foundations)**        | Prompting and AI-as-tutor. Not yet delegation.                                                                  |
| **7 — Ops (partial)**                   | Git/GitHub, venv, requirements.txt. Environment reasoning starts here.                                          |
| **8 — Communication**                   | Code readability, naming, comments. Must habituate now — Q2 output is unreadable otherwise.                     |

**Additions needed:**

- **Reading unfamiliar code** as an explicit, taught Q1 skill — not incidental. Fellows should read code they didn't write, including AI-generated code they're forbidden from using, by roughly week 4. Q2 makes this the dominant daily activity.
- **A Q1 endgame unit** (final two weeks): fellows generate code _specifically in order to critique it_, with no requirement to use it. This eliminates the policy cliff (see §8) and delivers fellows into Q2 already skeptical — which is the disposition the entire second half depends on.

### Q2 — Delegation Under Supervision

| Group                            | Load                                                                                                         |
| -------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| **5 — Delegation & context**     | **Primary.** Context windows, skills/memory, the research→plan→implement→test→refine loop. Already explicit. |
| **6 — Verification**             | **Should be co-primary and currently isn't.** See additions.                                                 |
| **4 — Architecture**             | Data modeling, API design, technology selection. Postgres makes schema design real.                          |
| **8 — Communication**            | Documentation, architecture articulation to teammates and EM. Already explicit.                              |
| **3 — Product judgment (light)** | Emerges through the EM relationship.                                                                         |

**Additions needed:**

- **Plausible-wrong detection as a named unit.** Build a Flask/Postgres-specific defect taxonomy fellows can name by sight: hallucinated library methods, silently swallowed exceptions, N+1 queries through an ORM, string-concatenated SQL, mutable default arguments, missing input validation. Naming a defect class is what makes it findable.
- **Debugging code you didn't write**, explicitly taught. Q2 makes this most of the job and it is currently unlisted.
- **Scope containment.** A fellow asks for a route handler and gets a restructured blueprint. Accepting that silently is how architecture ownership evaporates.
- **Security earlier than feels natural.** Flask + Postgres + AI generation reliably produces confidently insecure code. Input validation and secret management belong in Q2, and the Q3 Security module, which every fellow takes, hardens what Q2 establishes.

### Q3 — AI-Led Systems Exposure

| Group                                             | Load                                                                                                                                                                                                    |
| ------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **7 — Systems & ops**                             | **Primary, by design this time.** Security, testing, cost, sandboxing, and deployment are now named modules every fellow rotates through, rather than something implied by whichever track they picked. |
| **5 — Delegation & context**                      | "Leverage AI to quickly assess options and implement a solution" is Group 5 under real time pressure — the compressed timeline is the point.                                                            |
| **3 — Problem framing**                           | The 24-hour spec loop (interrogate stakeholder → spec → feedback → tools → implement → present) is a direct, repeated rep of requirement elicitation and success definition.                            |
| **8 — Communication**                             | Presenting to a real-world mentor and defending stack and architecture choices.                                                                                                                         |
| **4, 6 — Ecosystem literacy & failure catalogue** | Still built here, but now through five tight constraint-specific loops rather than one long domain immersion.                                                                                           |

**What this resolves from the prior design.** The "shared ops floor" gap is closed by construction — security, testing, cost, sandboxing, and deployment are no longer something only the Cloud track guaranteed; every fellow does all five. The track cash-barrier risk is also substantially reduced, because Business Applications / Data & Automation / Cloud & Production / AI-Enabled Products are no longer full-quarter bets a fellow's income rides on — they're now framing contexts for the systems-module work.

**What's still open:**

- **Is the cost module ($30 in API credits) funded per fellow, or does it come out of pocket?** If Marcy-funded, the cash-barrier risk from the original design is fully closed for this quarter. If any fellow is expected to supplement it, the risk returns in miniature.
- **Can the "AI-Enabled Products" framing context silently reintroduce the cash-barrier risk** if a fellow chooses to frame multiple modules within it — e.g. running both the cost module and the security module against the same paid model API? Worth checking whether framing choice can stack cost even though tracks are no longer full commitments.
- **Mentor availability.** The Q3 stakeholder is now "mentors who have solved the problem in the real world" — an external recruiting dependency rather than an internal instructor resource. This needs its own build item (see §9) and is flagged as a new risk (see §10).

### Q4 — Capstone

| Group                   | Load                                                                                                                                                                                        |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **3 — Problem framing** | **Primary.** Elicitation, scope negotiation, prioritization, success definition. A real stakeholder gives vague, shifting requirements — that's the point, not a defect of the arrangement. |
| **8 — Handoff**         | Documentation and decision records for a project someone else inherits.                                                                                                                     |
| **4 — Extensibility**   | First time "the next change" is a real possibility rather than a hypothetical.                                                                                                              |

**Additions needed:**

- **An explicit handoff deliverable.** The capstone should end with the project genuinely transferable — to the stakeholder, to a successor fellow, or to a fresh AI context with no session history. That last one is a self-administering objective test: if a project can't be picked up cold by a model given only the repo and docs, the documentation is inadequate.

---

## 6. Assessment Mode Catalogue

Grouped by instructor cost, since instructor time is the binding constraint.

### Low cost, high frequency

**Plan review** — Fellow submits a spec and architecture before writing anything. Grade the plan. Cheap to produce, hard to fake, catches a missing mental model before a week of work is built on it.
_Measures:_ Groups 3, 4. _Equity:_ Very low time-cost for the fellow; friendly to constrained schedules.

**Prediction-before-execution** — Fellow states expected output before running or generating. The gap _is_ the measurement.
_Measures:_ Groups 1, 6. _Equity:_ Costs almost nothing and directly targets the invisible-gap problem. Highest leverage-to-effort item in the catalogue.

**Salted code review** — AI-generated code with three planted defects: one obvious, one subtle, one architectural.
_Measures:_ Group 6, detail orientation. _Equity:_ Fully self-contained. No prior-exposure advantage, no tooling required.

**Prompt/spec artifact submission** — Submit the specs used to generate the project alongside the project. Grade the specs.
_Measures:_ Group 5, technical communication. _Equity:_ Rewards clarity of thought over speed of typing.

### Medium cost

**Architecture defense** — Fellow presents a system built with AI. Interrogate a decision they didn't make consciously. The distance between what they shipped and what they can defend is the score.
_Measures:_ Groups 1, 4, 8 simultaneously. Closest thing to a single diagnostic for whether the mental model is real.
_Equity:_ Live verbal defense penalizes anxiety and non-dominant communication styles. Scaffold it — questions in advance, practice rounds, a written option for the first attempt.

**Extension under constraint** — Unfamiliar codebase. Add a feature. Don't break anything.
_Measures:_ Reading and debugging unfamiliar code, systems thinking, extensibility.
_Equity:_ Realistic and fair, but tight time-boxing punishes fellows without quiet uninterrupted blocks. Prefer a generous window over a short timer.

**Regression hunt** — Working app plus a diff that broke something. Find it.
_Measures:_ Methodical debugging, detail orientation. Simulates the most common AI-assisted failure directly.

**Constraint-shift redesign** — "Now it handles 100x traffic / supports offline / is multi-tenant. What changes?" Written, no implementation.
_Measures:_ Group 7, systems thinking. _Equity:_ Zero implementation cost; tests judgment only.

**Handoff test** — Fellow A documents a project. Fellow B, who has never seen it, extends it from documentation alone. Both graded on B's outcome.
_Measures:_ Group 8. Also builds peer relationships, which matters for fellows without professional networks.

**Cold-context handoff** — Fresh AI session, repo and docs only, given a feature request. Objective documentation test.
_Measures:_ Group 8. Nearly free to administer once designed.

**Spec-to-implementation loop (24-hour cycle)** — State the problem, interrogate a stakeholder about requirements, return in 24 hours with a spec, get feedback, return in 24 hours with a tool/approach, implement, present. Each 24-hour turnaround is itself gradable.
_Measures:_ Groups 3, 5, 8 in sequence — the closest thing in the catalogue to a realistic compressed work cycle.
_Equity:_ The 24-hour windows are tight for fellows with outside obligations. Decide whether the clock is calendar hours or fellow-controlled business hours before making this high-stakes.

**Mentor stack review** — A practitioner who has solved a similar problem in the real world reviews the fellow's stack and implementation choices directly: did you pick the right stack, what mistakes did you make with it (file organization, abstraction levels, etc.)?
_Measures:_ Groups 1, 4, 8. Distinct from architecture defense — the reviewer isn't an instructor grading against a rubric, they're an outside practitioner reacting to real tradeoffs, which is a different and valuable kind of pressure.
_Equity:_ Depends entirely on mentor consistency across the pool. Marcy already has a large, established mentor pool, so this isn't a sourcing problem — but without a shared rubric or alignment pass, quality can still vary mentor to mentor, turning this into a stratifying assessment rather than an equalizing one. Match or rotate mentors deliberately once that alignment exists, rather than leaving it to self-sourcing.

### High cost, use sparingly

**Proctored hand-coding** — No AI, limited time, moderate scope.
_Measures:_ Group 2 — the only reliable way to verify the mental model exists independent of tooling.
_Rationale to state openly:_ dual-purpose. It verifies the substrate _and_ the hiring market still gates on it. Don't dress the second reason up as the first. Fellows can tell, and being honest that we're preparing them for a market we didn't design builds more trust than pretending the skill is intrinsically sacred.
_Equity:_ The most exposure-sensitive assessment in the catalogue. Diagnostic first; high-stakes only after fellows have had the practice reps better-resourced candidates got in high school.

**Full-cycle project** — Loose problem → spec → build → test → deploy → feedback → iterate.
_Measures:_ Everything. _Equity:_ Highest burden on fellows with outside obligations. Stage deadlines so no single week is a cliff; make partial-credit paths explicit in advance.

**Longitudinal debugging log** — Fellow logs bugs across a module: symptom, hypotheses, attempts, resolution.
_Measures:_ Methodical debugging as habit rather than event. _Equity:_ Rewards persistence over speed — one of the few assessments where being slow and thorough scores well.

---

## 7. Assessment Calendar

### Q1

| Mode                                                                                 | Cadence                         | Targets                                                                                            |
| ------------------------------------------------------------------------------------ | ------------------------------- | -------------------------------------------------------------------------------------------------- |
| Prediction-before-execution                                                          | Weekly, low stakes              | Group 1                                                                                            |
| Salted code review                                                                   | Bi-weekly                       | Detail orientation, Group 6 foundations                                                            |
| Proctored hand-coding                                                                | Module-end                      | Group 2 — pedagogically justified here, not just market-justified                                  |
| Longitudinal debugging log                                                           | Continuous                      | Methodical debugging as habit                                                                      |
| AI-interaction transcript review                                                     | Occasional                      | Tutor vs. generator usage. **Diagnostic, not punitive**                                            |
| Technical Interview Prep checks (GCF-style problems, array/string/dict manipulation) | Ongoing through the Python unit | Group 2, DSA — also the mechanism for identifying who needs targeted computational-fluency support |

### Q2

| Mode                                                       | Cadence       | Targets                                                                             |
| ---------------------------------------------------------- | ------------- | ----------------------------------------------------------------------------------- |
| Plan review                                                | Every project | Groups 3, 4                                                                         |
| Spec artifact submission                                   | Every project | Group 5                                                                             |
| Architecture defense                                       | Module-end    | Groups 1, 4, 8                                                                      |
| Regression hunt                                            | Bi-weekly     | Methodical debugging, detail orientation                                            |
| Salted code review (harder)                                | Bi-weekly     | Group 6, using the Flask/Postgres defect taxonomy                                   |
| Context-management exercise                                | Once          | Group 5 — given a degraded session, what do you do?                                 |
| Technical Interview Prep (Big O, algorithm patterns, ADTs) | Ongoing       | DSA — continues the Q1 thread into complexity reasoning and classic data structures |

### Q3

| Mode                                        | Cadence                                                           | Targets                                              |
| ------------------------------------------- | ----------------------------------------------------------------- | ---------------------------------------------------- |
| Spec-to-implementation loop (24-hour cycle) | Once per systems module (5x)                                      | Groups 3, 5, 8 — the primary Q3 assessment mechanism |
| Salted/constraint-specific review           | Once per module (security, testing, cost, sandboxing, deployment) | Group 7, Group 6                                     |
| Mentor stack review                         | Once, near the end of the module rotation                         | Groups 1, 4, 8                                       |
| Cost-and-failure audit                      | Once, paired with the cost module                                 | Cost awareness, failure catalogue                    |
| Live interview practice                     | Ongoing                                                           | DSA, technical communication under pressure          |

### Q4

| Mode                                | Cadence  | Targets                                                               |
| ----------------------------------- | -------- | --------------------------------------------------------------------- |
| Stakeholder requirement translation | Early    | Group 3 — compare fellow's reading against what the stakeholder meant |
| Handoff test                        | Terminal | Group 8                                                               |
| Cold-context handoff                | Terminal | Group 8, objectively                                                  |
| Full-cycle review                   | Terminal | Everything                                                            |

---

## 8. Gates and Transitions

### The Q1→Q2 gate

The central sequencing question: **what is the evidence that a fellow has crossed from "AI as tutor" into "AI as implementer"?**

A calendar date is the wrong answer. The gate is **prediction accuracy**: a fellow is ready to delegate implementation when, given a spec, they can accurately predict the shape of correct output — files touched, functions needed, likely failure points — before generating it. A fellow who can't predict can't verify, and a fellow who can't verify is shipping code they don't own.

**Required evidence:**

1. Prediction accuracy above threshold on the weekly Q1 exercises.
2. Defect detection on a salted review at the _subtle_ and _architectural_ tiers, not just the obvious one.
3. A defensible plan — spec and architecture for a small system, articulated without AI assistance.

**Consequence of not clearing it.** Fellows are **not** held back a quarter. That's punitive and impractical. They proceed to Q2 content — Flask, Postgres, all of it — with AI restricted to tutor/reviewer mode for an additional few weeks while doing targeted prediction reps.

**Differentiate mode, not access, and not pace.** This is the equitable form: evidence-based, individually paced, and it doesn't punish a fellow for arriving with less exposure. It tells us what reps they still need.

**For F26.** Q2 is where every fellow is expected to begin practicing implementer mode. We may not be able to run the individual readiness judgment this section describes in the first year. In its place, each Q2 assignment offers a tutor-mode option and an implementer-mode option, so a fellow who is not yet ready to delegate can still complete the assignment in tutor mode. Q1 assignments have no implementer-mode option.

### Handling the Q1 AI policy

"Don't generate code" for three months followed by "generate code" is a hard inversion. Two consequences to design around:

**The cliff.** Fellows arrive in Q2 with zero delegation reps and will over-trust output in week one. The Q1 endgame unit (§5) resolves this: generate code specifically to critique it.

**Enforcement as diagnostic.** A fellow generating code during Q1 is most likely a fellow underwater on time — someone working a closing shift with a submission due has a fully rational incentive. The correct first response is scheduling support and workload triage, not discipline. Reserve the honesty-policy response for cases where support has been offered and declined. Policy that ignores material circumstance disciplines poverty and calls it integrity.

---

## 9. Build Order for This Year

> This build order is the proposal we made before the year began. We intended to follow it, but it was likely more ambitious than we could manage. It remains a useful record of how we envisioned the year ahead.

The transition plan's constraint is staging. This is the design queue.

### Build now — before Q1 starts

1. **CLI / Computational Thinking / OOP unit redesign.** The stated immediate priority. Every downstream unit assumes these landed.
2. **The prediction-before-execution protocol.** Highest leverage-to-cost assessment in the catalogue and the mechanism the Q1→Q2 gate runs on. Needs a format, a rubric, and a threshold. Build it first; refine the threshold with real data.
3. **The Q1 salted-review bank.** Needs roughly 6–8 Python samples with tiered planted defects. Reusable across cohorts; the highest-return artifact per hour of design time.
4. **The AI usage policy, framed as mode rather than prohibition.** "AI as tutor" needs a concrete operational definition fellows can self-check against — otherwise the policy is enforced by instructor vibes, which is where inequity enters.
5. **Reading-unfamiliar-code exercises for Q1 week 4.**

### Build during Q1 — for Q2

6. **The Flask/Postgres defect taxonomy.** Generate it empirically: have instructors produce AI-built Flask apps during Q1 and catalogue what actually goes wrong. Don't guess it from first principles.
7. **Plan-review and spec-submission rubrics.**
8. **Architecture defense question bank**, with the scaffolding built in from the start rather than added after the first fellow freezes.
9. **The Q1 endgame critique unit.**

### Build during Q2 — for Q3

10. **The shared ops floor**, whatever minimum all four tracks guarantee.
11. **Track selection materials**, including honest cost, difficulty, and market positioning for each.
12. **Track cost budget.** Determine actual per-fellow spend for Cloud and AI-Enabled tracks and secure it, or the tracks stratify by income.

### Additional build items — from this revision

**Build now — before Q1 starts**

- **Python environment tooling decision.** Confirm whether pip/venv/requirements.txt is still the right teaching stack, or whether a more modern, abstracted tool (e.g. `uv`) better serves the pedagogical goal of understanding dependency management without adding unnecessary friction.
- **An AI-assisted OOP/class-teaching exercise.** Fellows need a way to grasp the basic shape of a class and recognize when an implementation is missing something from that shape — and a deliberate way to feel the pain of a poorly designed class, since they won't hand-write enough broken ones to encounter it by accident at this pace.
- **A fast computational-fluency screening method for Technical Interview Prep.** Needs to surface who's struggling and on what, cheaply — willingness to talk through an idea out loud may be a better early signal than a correctness score.

**Build during Q2 — for Q3**

- **The five Q3 systems modules** (security, testing, cost, sandboxing, deployment), each built against a shared starting CRUD application.
- **The 24-hour spec loop rubric and cadence**, including a decision on whether the clock is calendar-hours or fellow-controlled business-hours.
- **Mentor alignment and matching process** for the Q3 stakeholder role. Sourcing isn't the gap — Marcy already has a large mentor pool with a history of supporting fellows. What's missing is a shared rubric or briefing so mentor quality is consistent across the pool (what a good stack review actually covers, concrete feedback vs. vibes), plus a decision on deliberate matching rather than self-sourcing once that alignment exists.
- **A funding decision for the Q3 cost module.** Whether the $30 in API credits (or equivalent) is Marcy-funded per fellow needs to be settled before this quarter runs, or the track cash-barrier risk from the original design returns.
- **A decision on the Q2 stakeholder** — simulated or real. This changes the complexity load of Q2 significantly and should be settled with enough lead time to build supporting material either way.
- **A program-wide AI/token cost policy.** Decide whether AI and token costs are a standing cost of attendance — like laptops or software licenses — rather than something resolved piecemeal each time a paid API shows up in a quarter's curriculum. This is the general case of the Q3 cost-module funding question above (see also §3, Group 5).

### Defer — decide with evidence

13. **Full Q3 track curricula.** The transition plan is right that these should wait.
14. **Interview prep / DSA placement.** See §10.
15. **Capstone stakeholder sourcing and scoping process.**

### Instrument while building

The transition plan's stated purpose includes gathering evidence. Collect deliberately:

- **Prediction accuracy over time, per fellow.** The single most valuable dataset. It tells us where the real Q1→Q2 threshold sits and whether three months is enough.
- **Defect-detection rates by tier.** Where does detection break down — subtle or architectural?
- **Time-to-submission distribution.** Proxy for outside-pressure load. Watch for fellows whose submission times cluster late at night.
- **Q1 policy incidents.** Correlate with workload signals rather than treating them as isolated character events.
- **Q2 architecture-defense gaps.** Distance between shipped and defensible, tracked per fellow. This is the invisible-gap detector.
- **Track selection vs. entering skill level.** If lower-confidence fellows cluster in one track, that track has become a lower track and needs redesign.

---

## 10. Known Risks

**The DSA gap — largely resolved by this revision.** Technical Interview Prep now threads through all three quarters: array/string/dict manipulation and GCF-style problems in Q1, Big O/algorithm patterns/ADTs in Q2, live interview practice in Q3. Keep this labeled honestly as market compliance rather than folded silently into the pedagogical curriculum — the original concern about mismatched framing still applies even though the content gap is closed. Watch for whether TIP crowds out its host quarter's primary skill load (Groups 1 and 2 in Q1, Groups 5 and 6 in Q2) rather than running alongside it.

**Q3 mentor dependency.** The Q3 stakeholder role now depends on recruiting outside practitioners who've solved the relevant problem in the real world. Sourcing itself isn't a gap — Marcy has a large existing mentor pool with a track record of supporting fellows. The open risk is **consistency, not availability**: there's no current visibility into how evenly matched mentor quality is across that pool, and an uneven bench turns "mentor stack review" into an assessment where the outcome depends partly on who a fellow happened to get. This needs a training/alignment pass before Q3 runs — a shared rubric or briefing for what a good stack review actually covers (did you pick the right stack, what mistakes did you make with it, concrete rather than vibes-based feedback) — not a recruiting effort. Pair this with the matching question already in §6: deliberately assign or rotate mentors rather than letting fellows self-source, once the alignment pass gives you a basis for matching on.

**Q3 restructure needs re-verification, not assumed closure.** Moving away from full-quarter tracks substantially reduces the original track cash-barrier risk (§5), but only if the cost module is fully funded and the "AI-Enabled Products" framing context doesn't let a fellow stack multiple cash-gated modules against the same paid API. Confirm before treating the risk as closed.

**The language transition costs us alignment with hiring.** Moving from PERN to Python/Flask is defensible for an AI-forward curriculum, but it changes our placement surface. Worth an explicit market check before Q3 track design locks.

**Verification has no natural home.** Group 6 is co-primary in Q2 by design intent but is not currently represented in the Q2 topic list. If it doesn't get built into the topics, it will get squeezed out by Flask and Postgres content, which have the advantage of being concrete and demoable.

**Compressed Group 1.** Three months to build mental models for fellows with no prior CS is tight. This is the most likely place for the year to fail quietly, and the prediction data is how we'll find out in time to respond.

**Track stratification by cost.** Named in §5; repeated here because it's the risk most likely to be discovered too late to fix.
