# Conversion Decisions

Decisions that recur across chapters, recorded once so that every chapter makes the same call. When converting a document, read this first. When a new decision comes up that will apply to more than one chapter, add it here.

This is a record of what the curriculum does, not a history of what it used to do.

## Language and tooling

**Running a program.** `python3 [filename.py]`. The command always carries the 3, because plain `python` is undefined on both macOS and Ubuntu. Any chapter introducing a runnable file uses this form.

**Environment and packages.** `pip` and `venv`, installed natively: the download button on the python.org macOS page for Mac, and `sudo apt install python3 python3-pip python3-venv` on Ubuntu 26.04 LTS under WSL. `uv` is introduced later in the fellowship, around FastAPI or wherever dependency management first becomes genuinely painful, and must not appear in Q1 material.

**Python version.** 3.14 across the cohort. Patch numbers differ by platform — 3.14.7 on Mac, 3.14.3 on Ubuntu — and that is fine. Python 3.15 was released on 1 October 2026, so the Mac instruction needs rechecking; the setup document guards against it at the `python3 --version` step.

**The interpreter, named.** Where the original said "Node", the conversion says "the Python interpreter" and defines it as the program that reads a `.py` file and executes it.

## Style inherited from the original

**Code fences are frequently untagged in the original**, and conversions keep that. Do not run a pass adding language tags; it is not a defect.

**Second person, direct address, contractions allowed.** Match the paragraph above and below.

**Sentences that survive conversion are left exactly as written**, including the ones that read a little loose. Improving prose that did not need converting is how a document quietly stops sounding like Ben wrote it.

**Headings use "and", never "&".** GitBook strips a bare ampersand when it builds an anchor, leaving a doubled hyphen that no link resolves to. "Git & GitHub" becomes "Git and GitHub". This applies to headings at every level, including the H1 title. An ampersand inside inline code stays as it is — the chapter on combining commands with `` `&&` `` is about the operator, not a conjunction. Run `python3 scripts/update-toc.py <file>` and it makes the change and fixes the affected links.

## Pedagogical devices

**Hidden `<details>` questions from the original are kept verbatim** where the concept survives. Three of them in the command-line chapter carried over untouched.

**Predict, then run** is a device added by the conversion, not inherited. It is a `{% hint style="warning" %}` containing a command, an instruction to write the prediction down before running anything, and the answer inside `<details>`. It exists because prediction before execution is the assessment the Q1-to-Q2 transition runs on, and the habit has to be practised daily in the textbook for the assessment to have anything to measure. Use it only for things a fellow can be genuinely wrong about — never where the answer appears in the paragraph above. In a case study, the box carries no `<details>` answer. Investigation questions exist to make fellows do the analysis, and an answer beside the question lets them read it instead. Instructors find the answers in the case study's answer key in the private `swe-assignment-grading-guides` repository.

**Broken GitBook syntax gets fixed when encountered.** Two callouts in the command-line chapter had escaped braces and were rendering as literal `\{% hint style="info" %\}` text. Fix these; they are not stylistic choices.

## Examples and references

**Real-repository examples point at Python projects.** The command-line chapter's "look at a real repository" exercise moved from `nodejs/node` to `pallets/flask`, which is readable Python and foreshadows Q2. Statistics quoted about a repository must be read off the live page, never adjusted by guess.

**Screenshots showing JavaScript tools need recapturing, not relabelling.** The Node REPL screenshot has no Python equivalent in the repository yet.

## Structure

**Directory names keep the `mod-N-topic` shape.** A directory is renamed only when its unit is converted, and only if the name mentions the language. Quarters appear as framing in `README.md` and `SUMMARY.md`, not as directories.

**Nothing enters `SUMMARY.md` without a file behind it.** Unconverted modules sit under their own heading rather than being listed as though they were ready.

**Chapters are numbered `module.chapter title`.** A chapter's number is its module number, a full stop, and its position within the module, followed by a single space and the title: `1.3 Functions`. The same form appears in three places: the chapter's entry in `SUMMARY.md`, the chapter's H1 title (`# 1.3 Functions`), and the chapter's heading in the module's `scope-and-sequence.md` (`## 1.3 Functions`). A module entry in `SUMMARY.md` carries only the module's own number (`1. Python Fundamentals`). Entries that are not lessons, such as the overview, the case study, the project, optional readings, and the cheat sheet, have no number. When prose refers to another chapter, it uses the full number even within the same module ("the debugger in chapter 1.3"), so that the reference still names the right chapter if a passage moves to another module.

## AI content

**The AI policy is stated as mode, not prohibition** — tutor mode first, implementer mode once a fellow judges the skill of expectation to be there, with the program supplying prediction-accuracy and defect-detection evidence so the judgement is informed. Chapters that mention AI use should be consistent with `guidelines-and-policies/ai-policy.md` and should not restate its rules, which drift.

**Inline autocomplete is off in Q1** and returns once a fellow works from a written specification. Chat is unrestricted throughout Q1.

## Decisions from Mod 1

**Fellows do not know JavaScript.** The Python curriculum is their first language, so converted prose never says "unlike JavaScript" or explains a Python feature by contrast with a JavaScript one. Where the original's teaching point was a JavaScript quirk (hoisting, `var`, `"1" + 1` producing `"11"`, `typeof null`), the conversion teaches the corresponding Python behaviour on its own terms, usually as a predict-then-run box.

**Follow-along repositories are not linked until they exist.** The original chapters open with a hint linking a `The-Marcy-Lab-School/1-N-topic` repository. No Python equivalents exist yet, so the hint is dropped rather than left pointing at JavaScript code, and the report for each chapter names the repository that would need creating. Code that a chapter depends on is reproduced in full in the chapter itself. Once a repository exists, the chapter links to it instead, as the case study does with `swe-casestudy-1-cli-task-manager`.

**Python is described as "raising" an error.** The original says "thrown". Python's own vocabulary is `raise`, and fellows will read it in every traceback, so converted prose says raised, and notes once, in the errors chapter, that "thrown" means the same thing.

**User input arrives in the modules chapter.** `input()` is a built-in, so it needs no package, but it is introduced where the original introduced `prompt-sync` so that the madlib challenge and everything after it line up. Every chapter after it that reads a number from the user converts with `int()` and, once the errors chapter has happened, catches `ValueError`.

**The demonstration package for the ecosystem chapter is `rich`.** It replaces `prompt-sync`. It has a visible effect, it is on PyPI, and it pulls in `markdown-it-py`, `pygments`, and `mdurl`, which gives the sub-dependency lesson something real to point at. Version numbers quoted in that chapter came from a live install and carry a "may vary" note.

**Tests run with bare `pytest`, configured by `pytest.ini`.** Every repository with tests keeps its code in `src/` and its tests in `tests/`, with a `pytest.ini` that sets `pythonpath = src` and `testpaths = tests`. Those settings put `src/` on the import path, so a test imports with `from calc import add` and the bare `pytest` command runs every test. Without `pytest.ini`, that import fails with `ModuleNotFoundError`, and the TDD chapter explains this in a note. Every chapter, cheat sheet, and project instruction uses bare `pytest`, and Mod 2 lessons that write tests set up the same layout.

**Screenshots of Node tooling are dropped, not relabelled.** The two Run and Debug screenshots showing `index.js` and the "JavaScript Debug Terminal" button are left out of the intro chapter; the language-neutral SVG of the debugger controls stays. Recapturing them against a `.py` file is on Ben's list.

**Mutability replaces "reference vs. primitive" as the organising idea.** Python has no primitive/reference split in its vocabulary. The lists chapter teaches mutable vs. immutable, `is` and `id()`, and copying, and the dictionaries chapter refers back to it. The slide deck embedded in the original arrays chapter is JavaScript-specific and is not embedded; the heap explanation is carried in prose.

**Comprehensions replace array higher-order methods.** `map`, `filter`, `find`, `reduce`, and `sort` become list comprehensions, comprehensions with `if`, a loop with early `return` (with `next()` in a callout), `sum()`/`min()`/`max()` plus the accumulator pattern, and `sorted()`/`.sort()` with `key`. The built-in `map()` and `filter()` are named once, in a callout, as things fellows will recognise but should not prefer.

**An `undefined` input becomes `None`, and a missing argument is not an example.** Calling a Python function without a required argument raises a `TypeError` before the function body runs, so the original's "call it with nothing" edge cases (`getUserById()` returning `null`) become calls with `None` (`get_admin_ids(None)` returning `None`). Bad-input examples that a JavaScript function quietly returned `null` or `NaN` for get an explicit `isinstance()` check in the Python solution, so that the stated return value is what the code actually does.

## Decisions from Mod 2

**Mermaid diagrams replace the original's diagram images.** The JavaScript system design chapters drew the pet adoption system as PNG images. The Python chapters draw the case study's own classes as Mermaid `classDiagram`, `stateDiagram-v2`, and `flowchart` blocks, so every diagram matches the code fellows read and changes when the code does. Inside a Mermaid block, GitBook formats text between two underscores, so no diagram line holds more than one underscore, and dunder names are escaped as `\_\_repr\_\_()`.

**Class boxes show attribute types and method return types.** An attribute is written the way a dataclass annotation is, `+number: int`, and a method ends with the type it returns, `+pay(): None` in a text box and `+pay() None` in Mermaid, which draws it as `+pay() : None`. A method that returns nothing has the return type `None`. Fellows already read annotations from `@dataclass`, so the attribute form needs no new syntax.

**Fellows draw class diagrams in Mermaid Live.** Lesson 2.8 teaches [mermaid.live](https://mermaid.live), because the text fellows type there is the same text behind every diagram in the lessons, and GitHub draws it inside a Markdown file such as the project's `DESIGN.md`. dbdiagram.io stays the tool for Mod 6's database schemas: it draws tables and their links, and has no place for methods, return types, `+` and `-`, or inheritance.

**Refused actions raise `ValueError` from 2.7 on.** A refused value has raised since 2.3's property setters. From 2.7, a refused action raises too, and the caller, such as the case study's menu, catches it and prints the message. Lessons 2.8 to 2.10 assume this and teach no section on it; 2.9 has one short callout. Lessons 2.2 and 2.3 still refuse an action by printing and returning `None`, and move to raising in a later change.
