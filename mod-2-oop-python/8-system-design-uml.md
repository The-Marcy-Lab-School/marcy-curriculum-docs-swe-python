# 2.8 System Design and UML Diagrams

You've been writing classes for weeks. Today we're zooming out. Systems-level thinking means seeing how multiple classes work together to solve a real problem. This isn't just academic—when you interview, you'll be asked to design systems.

By the end of this lesson, you'll be able to answer this question: **Consider an application for making a pet adoption system: What classes exist, what are their responsibilities, and what are the relationships between them? Illustrate this system with a UML diagram.**

**Table of Contents**

- [Key Terms](#key-terms)
- [From a Description to Classes](#from-a-description-to-classes)
  - [System Design](#system-design)
  - [System Design Challenge](#system-design-challenge)
- [UML Diagrams and Iterative Design](#uml-diagrams-and-iterative-design)
  - [The Class Box](#the-class-box)
  - [Relationships](#relationships)
  - [Drawing Your Own Diagrams](#drawing-your-own-diagrams)
  - [Challenge: Pet Adoption Center](#challenge-pet-adoption-center)
- [Common Design Decisions](#common-design-decisions)
  - [One-Way or Bidirectional](#one-way-or-bidirectional)
  - [A Class With Too Many Responsibilities](#a-class-with-too-many-responsibilities)
  - [Helpers: Methods or Module Functions](#helpers-methods-or-module-functions)
  - [Challenge: Revising the Pet Adoption Center](#challenge-revising-the-pet-adoption-center)
- [Advanced Topics](#advanced-topics)
  - [Multiplicity](#multiplicity)
  - [Flowcharts](#flowcharts)
- [Summary](#summary)

## Key Terms

- A **stakeholder** is the person whose problem a system solves and describes that problem in their own words. It is your job to understand their problem and design and build a system that solves it.
- **System design** is deciding a system's components, the responsibilities of each one, and the relationships between them, before writing the code.
  - A **component** (also called an **entity**) is one of the things in a system. In a system built from classes, each component is a class.
  - A **responsibility** is a piece of data a class owns or a job it performs. A class with too many responsibilities is usually two classes.
  - A **UML class diagram** is a drawing of those decisions in **UML** (Unified Modeling Language), the industry-standard format: one box per class, listing its attributes with their types and its methods with their return types, with lines showing the relationships.
- A **relationship** is one class knowing about another, drawn as a line between their boxes.
  - A **one-way reference** means class A holds a reference to class B, and B knows nothing about A.
  - A **bidirectional reference** means each class holds a reference to the other. It makes more questions easy to answer and gives you two places to keep in step.
- In a diagram, **`+`** marks a public attribute or method and **`-`** marks a non-public one (one whose name begins with `_`).
- **Mermaid Live** ([mermaid.live](https://mermaid.live)) is the website we use to create UML class diagrams. You type a few lines of text describing each class and relationship, and it draws the diagram from that text.
- A **helper** is a method or function that other code in the class or module calls, rather than the rest of the program. A helper that reads or changes the object's data is a non-public method. A helper that only works on the values it is given is a module function.

## From a Description to Classes

Every class you have written so far arrived with its attributes already chosen. A lesson or an assignment said that an `Event` has a name, a date, a capacity and a base price, and your job was to write it. A project starts somewhere else. A **stakeholder**, the person whose problem the system solves, describes that problem in their own words, and nobody tells you which classes it needs.

Here is how the manager of Riverside Community Hall described the hall's problem before the case study was built:

> "We sell tickets for our concerts, workshops, and movie nights on a paper sign-up sheet at the front desk. Popular workshops end up with more sign-ups than seats, and the staff at the door can't tell who has paid, who has already checked in, or whether a refund is still allowed."

**If you were to receive this request, what would be your first step?**

A programmer who just starts writing code right away often finds out halfway through the build that some part of the problem has nowhere to live. But what do they do with all of the code that they wrote? They either have to delete it and start over or try to rewrite it.

### System Design

**System design** is deciding a system's **components**, the **responsibilities** of each one, and the **relationships** between them, _before_ writing any code, so that you can try a responsibility in one class, think through where it fails, and move it to another class while no code depends on it yet.

System design is a very broad term but in the context of object-oriented programming, we can narrow its definition down a bit:

- **Components** (also called **entities**): the _classes_ in your application (the "things").
- **Responsibilities**: the _attributes_ and _methods_ that each class "owns".
- **Relationships**: references between classes, or inheritance.

A design starts by asking four questions of the stakeholder's description, grouped by those three parts. Each question tells you what kind of code its answers become.

Once again, here is the stakeholder description. For each question below, try answering on your own before expanding to see our answers.

> "We sell tickets for our concerts, workshops, and movie nights on a paper sign-up sheet at the front desk. Popular workshops end up with more sign-ups than seats, and the staff at the door can't tell who has paid, who has already checked in, or whether a refund is still allowed."

**Components**

**<details><summary>1. What are the things in the system? Each thing becomes a class.</summary>**

- The concerts, workshops, and movie nights become `Event`, with the subclasses `Concert`, `Workshop`, and `Screening`.
- The people signing up become `Attendee`.
- One person's sign-up for one event becomes `Reservation`.
- The sign-up sheet at the front desk becomes `Venue`, which holds every event, attendee, and reservation.

</details>

**Responsibilities**

**<details><summary>2. What are the facts about each thing? Each fact becomes an attribute of that thing's class.</summary>**

- An event's number of seats becomes the `capacity` attribute of `Event`.
- Who has paid and who has checked in become a reservation's `status`, because each answer is about one person's sign-up for one event.

</details>

**<details><summary>3. What actions can be performed in the system, and by which things? Each action becomes a method of the class whose facts it reads or changes.</summary>**

- Deciding whether a refund is still allowed becomes the `can_refund(today)` method of `Event`, because the answer depends on the event's date.
- Paying and checking in become the `pay()` and `check_in()` methods of `Reservation`, because both change the reservation's status.
- Signing someone up becomes the `book()` method of `Venue`, because only the venue holds every reservation and can count how many seats an event has left.

</details>

**Relationships**

**<details><summary>4. Which components need to know about which other components? Each answer becomes a reference from one class to another, and a thing that is a kind of another thing becomes a subclass.</summary>**

- A reservation needs to know whose it is and which event it is for, so `Reservation` holds a reference to one `Attendee` and one `Event`.
- The sign-up sheet needs to know every event, attendee, and reservation, so `Venue` holds a collection of each.
- A concert, a workshop, and a movie night are each a kind of event, so `Concert`, `Workshop`, and `Screening` are subclasses of `Event`.

</details>

Each answer to the second and third questions gives a class a **responsibility**: a piece of data the class owns, or a job it performs. When a noun in the description could be either a thing or a fact, ask whether it has facts of its own. The seats have no facts of their own beyond how many there are, so they are a fact about an event. A sign-up has facts of its own, whether it is paid and whether it is checked in, so it is a thing.

### System Design Challenge

Now try the same four questions on a second request.

![The Pet Adoption Center wants your help designing a system.](../.gitbook/assets/pet-adoption-banner.png)

Imagine that a nation-wide Pet Adoption Center approaches you to build an application for them. The application needs to handle the following:

> - Each shelter location needs a way to accept new pets to be put up for adoption and keep track of them.
> - Adopters need some way to apply for pet adoption.
> - The shelter needs a way to review applications and approve or reject them.

**<details><summary>Q: What are the components, responsibilities, and relationships for the Pet Adoption Center application?</summary>**

Components could include shelters, pets, adopters, and applications. You might also think of owners, release forms, and so on.

Responsibilities could include:

- A pet has a name, a species, an age, and whether it is still available.
- An adopter has a name and an email.
- An application knows which adopter applied for which pet, and whether it is pending, approved, or rejected.
- A shelter takes in new pets, receives applications, and approves or rejects them.

Relationships could include:

- A shelter keeps track of its pets, its adopters, and the applications it receives.
- An application refers to one adopter and one pet.

This is just scratching the surface — there is certainly a lot more that goes into this system!

</details>

## UML Diagrams and Iterative Design

Designing a system well can be really hard. Often times, many iterations of "wrong" solutions must be thrown away before the "right" solution emerges. To provide structure to this iterative design process, engineers turn to **UML Diagrams**.

**Unified Modeling Language (UML)** and **UML Diagrams** are the industry-standard format for visualizing:

1. the components of a system (a.k.a. **"entities"**)
2. the responsibilities of each component (attributes and methods)
3. the relationships between components

A UML diagram for Riverside Community Hall might look like this:

```mermaid
classDiagram
    class Venue {
        +name: str
        -_events: list
        -_attendees: dict
        -_reservations: list
        -\_next\_number: int
        +events: list
        +attendees: list
        +reservations: list
        +is\_valid\_email(email) bool
        +add_event(event) Event
        +add_attendee(attendee) Attendee
        +find_attendee(email) Attendee
        +find_events(matches) list
        +upcoming_events(today) list
        +seats_left(event) int
        +find_reservation(number) Reservation
        +reservations_for(attendee) list
        +book(attendee, event, today) Reservation
        +refund(reservation, today) None
    }
    class Event {
        +name: str
        +date: date
        -_capacity: int
        -\_base\_price: int
        +capacity: int
        +base_price: int
        +ticket_price() int
        +can_refund(today) bool
    }
    class Concert {
        +SERVICE_FEE: int
        +performer: str
        +ticket_price() int
        +can_refund(today) bool
    }
    class Workshop {
        +materials_fee: int
        +ticket_price() int
        +can_refund(today) bool
    }
    class Screening {
        +can_refund(today) bool
    }
    class Attendee {
        +name: str
        +email: str
    }
    class Reservation {
        +number: int
        +attendee: Attendee
        +event: Event
        +price: int
        -_status: str
        +status: str
        +is_active() bool
        +pay() None
        +check_in() None
        +refund() None
    }
    Venue --> Event : holds many
    Venue --> Attendee : holds many
    Venue --> Reservation : holds many
    Reservation --> Attendee : refers to one
    Reservation --> Event : refers to one
    Event <|-- Concert : is a
    Event <|-- Workshop : is a
    Event <|-- Screening : is a
```

**Take a few minutes to scan over the diagram.**

**<details><summary>Q: Without looking too closely, which parts of the drawing show the components in the system? Which show their responsibilities? And which show their relationships?</summary>**

- Boxes represent classes
- Responsibilities are split between the two boxes below with their attributes on top and methods below.
- Arrows show relationships, each with a label.

</details>

This system looks pretty complex, and it is! But it didn't get created in an hour — it took many iterations to get to this somewhat final form.

Writing those decisions out as Python takes hundreds of lines, and a teammate would have to read every one of them to check the design. A **UML class diagram** records the same decisions in a drawing that a teammate can check in a minute and that you can change with an eraser. The rest of this lesson takes this diagram apart one piece at a time, and it is the diagram behind the case study.

{% hint style="info" %}
UML Diagrams are like a draft of a system before it is implemented in code.
{% endhint %}

**<details><summary>Q: Why is it useful to draw a diagram as a first draft of a system, before writing any of its code?</summary>**

A programmer who just starts writing code right away often finds out halfway through the build that some part of the problem has nowhere to live. For example, they might store whether someone has paid for a particular event in either of two classes:

- Store it in the `Attendee` class as a `paid` attribute. That design fails as soon as Maya pays for the jazz concert but not for the pottery workshop, because one attendee needs a different answer for each event to "did they pay?".
- Store it in the `Event` class as a `paid` attribute. That design fails too, because forty different people hold tickets to the same concert, and each of them has either paid or not.

"Who has paid" belongs to one person's sign-up for one event, which the manager mentions only in passing ("more sign-ups than seats"). A programmer who finds this halfway through the build has to rewrite every method and test that already reads the payment from the wrong class.

A diagram lets you try a design, find what is wrong with it, and change it before any code depends on it. Moving `price` from `Event` to `Reservation` on a diagram means erasing one word. Moving it in a finished program means changing every method that reads it, and every test that checks it.

On a team, the diagram is also how everyone agrees on what is being built. Each person can write one class knowing exactly what the classes around it hold and do.

</details>

### The Class Box

**The Problem:** The case study's `Reservation` class runs to more than forty lines of Python. A teammate who wants to check its design has to read every one of those lines to learn three things: what a reservation holds, which of that data other code may change, and what a reservation can do.

**The Solution:** A UML class box lists a class's attributes and methods by name and marks each one public or non-public, so a teammate learns all three things without reading any code.

**Diagram:**

```mermaid
classDiagram
    class Reservation {
        +number: int
        +attendee: Attendee
        +event: Event
        +price: int
        -_status: str
        +status: str
        +is_active() bool
        +pay() None
        +check_in() None
        +refund() None
    }
```

On paper or in a text file, the same box looks like this:

```
┌───────────────────────────────┐
│          Reservation          │
├───────────────────────────────┤
│ + number: int                 │
│ + attendee: Attendee          │
│ + event: Event                │
│ + price: int                  │
│ - _status: str                │
│ + status: str   (read-only)   │
├───────────────────────────────┤
│ + is_active(): bool           │
│ + pay(): None                 │
│ + check_in(): None            │
│ + refund(): None              │
└───────────────────────────────┘
```

**New Concepts:**

- A **UML class box** has three parts, from top to bottom: the class name, its attributes, and its methods with their parameters.
- Each attribute is followed by its type, written the same way as an annotation in a dataclass: `number: int`. An attribute whose type is another class, such as `attendee: Attendee`, holds an object of that class.
- Each method is followed by the type of the value it returns: `is_active()` returns a `bool`. `pay()` changes the status and returns nothing, so its return type is `None`.
- **`+`** marks a public attribute or method, which any code may use. **`-`** marks a non-public one, whose name begins with `_`.
- Every `-` comes with a one-sentence reason: what would go wrong if any code could reach it.
  - `_status` is non-public because only `pay()`, `check_in()`, and `refund()` may change it. If any code could assign it, a reservation could be checked in without being paid.
- `status` has a `+` because other code reads it. It is a property with no setter, so reading it is all other code can do, and the box notes that it is read-only.
- The box lists names, not code. A teammate learns what a reservation holds and does without reading a single method body.

{% hint style="warning" %}
**Practice.** On your whiteboard or in your journal, draw a class box for `Pet` and one for `Shelter`. Give every attribute its type and every method its return type, mark each one `+` or `-`, and write a one-sentence reason for each `-`.

```python
from dataclasses import dataclass


@dataclass
class Pet:
    name: str
    species: str
    age: int


class Shelter:
    def __init__(self, city):
        self.city = city
        self._pets = []

    def add_pet(self, pet):
        if self.has_pet(pet.name):
            raise ValueError(f'{pet.name} is already at the shelter.')
        self._pets.append(pet)

    def has_pet(self, name):
        for pet in self._pets:
            if pet.name == name:
                return True
        return False
```

<details><summary>Answer</summary>

```
┌────────────────────────┐
│          Pet           │
├────────────────────────┤
│ + name: str            │
│ + species: str         │
│ + age: int             │
├────────────────────────┤
│                        │
└────────────────────────┘

┌────────────────────────┐
│        Shelter         │
├────────────────────────┤
│ + city: str            │
│ - _pets: list          │
├────────────────────────┤
│ + add_pet(pet): None   │
│ + has_pet(name): bool  │
└────────────────────────┘
```

- `_pets` is non-public because only `add_pet()` may add to it. If any code could append to it, the shelter could end up holding two pets with the same name.
- `Pet` has no methods, so the bottom part of its box is empty.

</details>
{% endhint %}

### Relationships

**The Problem:** The `Reservation` class box says that `attendee` holds an `Attendee` and `event` holds an `Event`, but a teammate has to read every attribute in every box to find out which classes are connected. The `Venue` box says even less: `_events: list` says that the venue keeps a list, but not what the list holds.

**The Solution:** A labeled arrow between two class boxes shows which class holds a reference to which, and whether it holds one object or many.

**Diagram:**

```mermaid
classDiagram
    Venue --> Event : holds many
    Venue --> Attendee : holds many
    Venue --> Reservation : holds many
    Reservation --> Attendee : refers to one
    Reservation --> Event : refers to one
    Event <|-- Concert : is a
    Event <|-- Workshop : is a
    Event <|-- Screening : is a
```

_Note that we've removed the responsibilities from each of these classes to focus on the relationships between them._

When this design is implemented, each arrow becomes one line of code:

<!-- not-runnable -->
```python
class Venue:
    def __init__(self, name):
        self._events = []           # Venue --> Event: holds many
        self._attendees = {}        # Venue --> Attendee: holds many
        self._reservations = []     # Venue --> Reservation: holds many


class Reservation:
    def __init__(self, number, attendee, event):
        self.attendee = attendee    # Reservation --> Attendee: refers to one
        self.event = event          # Reservation --> Event: refers to one


class Concert(Event):               # Concert is an Event
    ...
```

**New Concepts:**

- A **relationship** is drawn as an arrow from the class that holds the reference to the class it refers to. `Reservation --> Attendee` means that a reservation holds an `Attendee` object in its `attendee` attribute.
- The label on each arrow says what the relationship is.
  - "holds many" means a collection, such as the list in `_events`.
  - "refers to one" means one object in one attribute, such as `self.event`.
- Inheritance uses a different arrow: a hollow triangle pointing at the superclass, labeled "is a". A `Concert` is an `Event`. A reference arrow is a "has a": a reservation has an attendee.
- `Attendee` and `Event` have no reference arrows leaving them, so neither one holds a reference to another class. An attendee knows nothing about the reservations that refer to it.

{% hint style="warning" %}
**Practice.** Add an arrow to your `Pet` and `Shelter` diagram to show the relationship between the two classes, and label it.

<details><summary>Answer</summary>

```mermaid
classDiagram
    class Shelter {
        +city: str
        -_pets: list
        +add_pet(pet) None
        +has_pet(name) bool
    }
    class Pet {
        +name: str
        +species: str
        +age: int
    }
    Shelter --> Pet : holds many
```

- `Shelter` holds a list of `Pet` objects in `_pets`, so the arrow points from `Shelter` to `Pet`, and its label is "holds many".
- No arrow points back, because a `Pet` holds no reference to the shelter.

</details>
{% endhint %}

### Drawing Your Own Diagrams

**The Problem:** A diagram drawn on paper has to be redrawn every time a responsibility moves from one class to another, and a teammate cannot edit a photograph of it.

**The Solution:** [Mermaid Live](https://mermaid.live) draws a UML class diagram from a few lines of text. Moving a responsibility means moving one line, and the text can be saved in a Markdown file next to the code it describes.

**Steps:**

1. Open [mermaid.live](https://mermaid.live). The editor on the left holds the text of a sample diagram, and the panel on the right draws it. Delete the sample text.
2. Type the text below into the editor. It is the text behind the answer to the `Pet` and `Shelter` practice above, so the panel on the right redraws that same diagram as you type.

```
classDiagram
    class Shelter {
        +city: str
        -_pets: list
        +add_pet(pet) None
        +has_pet(name) bool
    }
    class Pet {
        +name: str
        +species: str
        +age: int
    }
    Shelter --> Pet : holds many
```

**New Concepts:**

- The first line, `classDiagram`, tells Mermaid which kind of diagram to draw.
- Each part of a class diagram has its own line of text:

| To draw                                         | Type                                                      |
| ----------------------------------------------- | --------------------------------------------------------- |
| a class box                                     | `class Pet {`, one line per attribute or method, then `}` |
| a public or non-public attribute, with its type | `+name: str` or `-_pets: list`                            |
| a method, with its parameters and return type   | `+has_pet(name) bool`                                     |
| a reference arrow, with its label               | `Shelter --> Pet : holds many`                            |
| an inheritance arrow, with its label            | `Event <\|-- Concert : is a`                              |

- A method's return type goes after the closing parenthesis, separated by a space. Mermaid draws it after a colon, so `+has_pet(name) bool` appears in the box as `+has_pet(name) : bool`.
- To keep a diagram with your code, paste the same text into a Markdown file as a code block marked `mermaid`, the same way a block of Python is marked `python`. GitHub draws the diagram whenever it shows the file.

### Challenge: Pet Adoption Center

Here is the Pet Adoption Center's request again:

> - Each shelter location needs a way to accept new pets to be put up for adoption and keep track of them.
> - Adopters need some way to apply for pet adoption.
> - The shelter needs a way to review applications and approve or reject them.

Draw a UML class diagram for the Pet Adoption Center, in Mermaid Live or on paper. Your diagram should:

- name every class, give every attribute its type and every method its return type, mark each one `+` or `-`, and give a one-sentence reason for each `-`;
- draw an arrow for every relationship, pointing from the class that holds the reference, and label it.

**<details><summary>Solution</summary>**

```mermaid
classDiagram
    class Shelter {
        +city: str
        -_pets: list
        -_adopters: dict
        -_applications: list
        +add_pet(pet) None
        +add_adopter(adopter) None
        +available_pets() list
        +apply(adopter, pet) Application
        +applications_for(pet) list
        +approve(application) None
        +reject(application) None
    }
    class Pet {
        +name: str
        +species: str
        +age: int
        +available: bool
    }
    class Adopter {
        +name: str
        +email: str
    }
    class Application {
        +adopter: Adopter
        +pet: Pet
        -_status: str
        +status: str
        +approve() None
        +reject() None
    }
    Shelter --> Pet : holds many
    Shelter --> Adopter : holds many
    Shelter --> Application : holds many
    Application --> Adopter : refers to one
    Application --> Pet : refers to one
```

And here is the Mermaid Code:

```
classDiagram
    class Shelter {
        +city: str
        -_pets: list
        -_adopters: dict
        -_applications: list
        +add_pet(pet) None
        +add_adopter(adopter) None
        +available_pets() list
        +apply(adopter, pet) Application
        +applications_for(pet) list
        +approve(application) None
        +reject(application) None
    }
    class Pet {
        +name: str
        +species: str
        +age: int
        +available: bool
    }
    class Adopter {
        +name: str
        +email: str
    }
    class Application {
        +adopter: Adopter
        +pet: Pet
        -_status: str
        +status: str
        +approve() None
        +reject() None
    }
    Shelter --> Pet : holds many
    Shelter --> Adopter : holds many
    Shelter --> Application : holds many
    Application --> Adopter : refers to one
    Application --> Pet : refers to one
```

- `_pets`, `_adopters`, and `_applications` are non-public because an application added without going through `apply()` could be for a pet that has already been adopted, or from an adopter the shelter has never registered.
- `_status` is non-public because only `approve()` and `reject()` may change it, so a status is always `'pending'`, `'approved'`, or `'rejected'`. `status` is a read-only property, so other code can read it.
- The shelter holds a collection of pets, adopters, and applications, so three arrows labeled "holds many" leave `Shelter`.
- An application needs to know who applied and for which pet, so two arrows labeled "refers to one" leave `Application`.

Your diagram can differ and still be right, as long as every rule has one class that enforces it, and every `-` has a reason.

</details>

## Common Design Decisions

A UML diagram records your design decisions, but its notation does not make them for you. Three decisions come up in almost every system you will design: which way a reference points, when a class should be split into two, and where a helper belongs.

### One-Way or Bidirectional

**The Problem:** The `Reservation` → `Attendee` arrow points one way. `reservation.attendee` answers "whose reservation is this?" in one step, but nothing on an `Attendee` answers "which reservations does Maya hold?", which the staff at the door ask every night.

**The Solution:** Either the venue answers the question by searching its one list of reservations, or each attendee keeps a list of its own reservations. The second choice answers the question in one step, but it gives the program two places that have to agree.

**Code:**

A **one-way** version keeps the reference on the reservation only, so `reservation.attendee` answers "whose reservation is this?" directly. To answer "which reservations does Maya hold?", the venue searches its one list of reservations with `reservations_for()`, so only one place records who holds each ticket:

```python
from dataclasses import dataclass
from datetime import date


@dataclass
class Event:
    name: str
    date: date


# one-way: an Attendee does NOT know about its reservations
@dataclass
class Attendee:
    name: str
    email: str


# one-way: a Reservation DOES know its attendee
class Reservation:
    def __init__(self, number, attendee, event):
        self.number = number
        self.attendee = attendee
        self.event = event


class Venue:
    def __init__(self):
        self._reservations = []

    def book(self, attendee, event):
        reservation = Reservation(1001 + len(self._reservations), attendee, event)
        self._reservations.append(reservation)
        return reservation

    # To find reservations for an attendee the venue searches its one list
    def reservations_for(self, attendee):
        return [reservation for reservation in self._reservations
                if reservation.attendee == attendee]


jazz = Event('Friday Night Jazz', date(2026, 12, 5))
pottery = Event('Intro to Pottery', date(2026, 12, 9))
maya = Attendee('Maya Rodriguez', 'maya@example.com')

hall = Venue()
hall.book(maya, jazz)
hall.book(maya, pottery)
print(len(hall.reservations_for(maya)))    # 2
```

A **bidirectional** version gives each attendee a list of its own reservations, so that `maya.reservations` answers the question directly. Every method that changes a reservation's attendee now has two places to update:

```python
class Attendee:
    def __init__(self, name, email):
        self.name = name
        self.email = email
        self.reservations = []                      # the second direction: an attendee knows its reservations


class Reservation:
    def __init__(self, number, attendee, event_name):
        self.number = number
        self.attendee = attendee
        self.event_name = event_name


class Venue:
    def __init__(self):
        self._reservations = []

    def book(self, attendee, event_name):
        reservation = Reservation(1001 + len(self._reservations), attendee, event_name)
        self._reservations.append(reservation)
        attendee.reservations.append(reservation)  # both sides updated
        return reservation

    def transfer(self, reservation, new_attendee):
        reservation.attendee = new_attendee         # only one side updated
```

<!-- setup: bidirectional
class Attendee:
    def __init__(self, name, email):
        self.name = name
        self.email = email
        self.reservations = []


class Reservation:
    def __init__(self, number, attendee, event_name):
        self.number = number
        self.attendee = attendee
        self.event_name = event_name


class Venue:
    def __init__(self):
        self._reservations = []

    def book(self, attendee, event_name):
        reservation = Reservation(1001 + len(self._reservations), attendee, event_name)
        self._reservations.append(reservation)
        attendee.reservations.append(reservation)
        return reservation

    def transfer(self, reservation, new_attendee):
        reservation.attendee = new_attendee
-->

**New Concepts:**

- A **one-way reference** makes one question easy. `reservation.attendee` answers "whose reservation is this?" in one step.
  - The other question is answered by the coordinator searching the one list it keeps. `hall.reservations_for(maya)` looks through every reservation and keeps Maya's.
  - With one list, there is only one place that has to be correct.
- A **bidirectional reference** makes both questions one step: `reservation.attendee` and `maya.reservations`.
  - The cost is two places to keep in step. Every method that changes which attendee a reservation belongs to has to change both sides, and `transfer()` changes only one.
- Choose a direction by naming the question each direction answers, and how often the program asks it. Point both ways only when both questions are asked often enough to be worth keeping two places in step.
  - Every relationship in the case study is one-way. The venue answers the other direction by searching, with `reservations_for()` and `seats_left()`.

{% hint style="warning" %}
**Predict, then run.** Maya gives her jazz ticket to her friend Jordan. What do the three lines print?

<!-- uses: bidirectional -->
```python
hall = Venue()
maya = Attendee('Maya Rodriguez', 'maya@example.com')
jordan = Attendee('Jordan Lee', 'jordan@example.com')
ticket = hall.book(maya, 'Friday Night Jazz')

hall.transfer(ticket, jordan)

print(ticket.attendee.name)
print(len(maya.reservations))
print(len(jordan.reservations))
```

<details><summary>What actually happens</summary>

```
Jordan Lee
1
0
```

- `transfer()` sets `ticket.attendee` to Jordan, so the reservation says that the ticket is Jordan's.
- `transfer()` never touches either attendee's `reservations` list, so Maya's list still holds the ticket and Jordan's list is still empty.
- The two sides now disagree. The door staff would let Maya in on a ticket she gave away, and turn Jordan away.

</details>
{% endhint %}

**<details><summary>Q: In the hall's diagram, which relationships are one-way, and which are bidirectional?</summary>**

Every one of them is one-way:

- `Venue` → `Event`, `Venue` → `Attendee`, and `Venue` → `Reservation`. The venue holds all three collections so that one class can check every rule involving more than one object. None of them needs to know about the venue.
- `Reservation` → `Attendee`. A reservation needs to know whose it is. The venue finds an attendee's reservations with `reservations_for()`.
- `Reservation` → `Event`. A reservation needs its event to know its price and its refund rule. The venue counts an event's reservations in `seats_left()`.

</details>

### A Class With Too Many Responsibilities

**The Problem:** The `Venue` class already owns every collection and enforces every booking rule. When the hall asks for printed tickets and reminder emails, a programmer adds four more methods to `Venue`, because a printed ticket needs its text and a barcode, and a reminder email needs a subject line and a body:

```python
class Venue:
    # ... the collections and the booking rules from the case study ...

    def ticket_text(self, reservation): ...
    def ticket_barcode(self, reservation): ...
    def reminder_subject(self, reservation): ...
    def reminder_body(self, reservation): ...
```

Now a change to the wording of a reminder email means editing the same class that decides whether a workshop is sold out.

**The Solution:** Methods that share a prefix, such as `reminder_subject()` and `reminder_body()`, move into a new class named after the prefix, `Reminder`, and `Venue` keeps only its own jobs.

**Code:**

The two prefixes, `ticket_` and `reminder_`, each name a class that does not exist yet. Here is one of them:

```python
from dataclasses import dataclass
from datetime import date


@dataclass
class Event:
    name: str
    date: date


@dataclass
class Attendee:
    name: str
    email: str


class Reservation:
    def __init__(self, number, attendee, event):
        self.number = number
        self.attendee = attendee
        self.event = event


class Reminder:                                     # the prefix reminder_ becomes the class name
    def __init__(self, reservation):
        self.reservation = reservation              # Reminder --> Reservation: refers to one

    def subject(self):                              # reminder_subject() loses its prefix
        return f'Reminder: {self.reservation.event.name} on {self.reservation.event.date}'

    def body(self):
        return f'Hi {self.reservation.attendee.name}, see you at {self.reservation.event.name}!'


jazz = Event('Friday Night Jazz', date(2026, 12, 5))
maya = Attendee('Maya Rodriguez', 'maya@example.com')
reservation = Reservation(1001, maya, jazz)
reminder = Reminder(reservation)

print(reminder.subject())    # Reminder: Friday Night Jazz on 2026-12-05
print(reminder.body())       # Hi Maya Rodriguez, see you at Friday Night Jazz!
```

**New Concepts:**

- Count a class's responsibilities: each piece of data it owns and each job it performs.
  - Before the change, `Venue` owns three collections and enforces the booking and refund rules.
  - The four new methods add two jobs that have nothing to do with those: laying out a ticket and wording an email.
- A class with more than four responsibilities is worth splitting. Each extra job is another reason to edit the class, and every edit risks breaking a job that had nothing to do with it.
- **Methods that share a prefix are the signal.** The prefix is doing the work a class name should do: `reminder_subject()` and `reminder_body()` belong to a `Reminder` class, as `subject()` and `body()`.
- The new class holds a reference to what it needs, here one `Reservation`, and adds one arrow to the diagram: `Reminder --> Reservation : refers to one`. The venue keeps only its own jobs.

{% hint style="warning" %}
**Check for understanding.** A draft of the `Attendee` class has the attributes `name`, `email`, `newsletter_topics`, and `loyalty_points`, and the methods `newsletter_subscribe(topic)`, `newsletter_unsubscribe(topic)`, `loyalty_add(points)`, and `loyalty_tier()`. Should `Attendee` be split? If so, name the classes that would replace it and say what each one holds.

<details><summary>Answer</summary>

Yes. `Attendee` has three unrelated jobs: holding a person's name and email, managing newsletter subscriptions, and tracking loyalty points. The prefixes `newsletter_` and `loyalty_` each name a missing class.

- `Attendee` keeps `name` and `email`.
- `NewsletterSubscription` holds an `Attendee` and the `topics` list, with `subscribe(topic)` and `unsubscribe(topic)`.
- `LoyaltyAccount` holds an `Attendee` and its `points`, with `add(points)` and `tier()`.

</details>
{% endhint %}

### Helpers: Methods or Module Functions

**The Problem:** The case study's `Venue` class defines `is_valid_email()` as a static method, so the venue's class box lists it as one of the venue's jobs. Its body never reads or changes anything the venue owns: it only checks the string it is given. A newsletter sign-up form that also needs to check an email address would have to reach into the `Venue` class to use it.

**The Solution:** A helper that works only on the values it is given moves out of the class and becomes a module function, which any code can call without a venue. A helper that reads or changes the object's data stays in the class as a non-public method.

**Code:**

```python
def is_valid_email(email):              # a module function: it works only on the value it is given
    if '@' not in email:
        return False
    domain = email.split('@')[-1]
    return '.' in domain


class Venue:
    def __init__(self, name):
        self.name = name
        self._emails = []

    def add_attendee(self, email):
        if not is_valid_email(email):    # a method can call a module function
            raise ValueError(f'"{email}" is not a valid email address.')
        if self._is_registered(email):   # a non-public helper: it reads the venue's own data
            raise ValueError(f'{email} is already registered.')
        self._emails.append(email)

    def _is_registered(self, email):
        return email in self._emails


hall = Venue('Riverside Community Hall')
hall.add_attendee('maya@example.com')
print(hall._is_registered('maya@example.com'))   # True

print(is_valid_email('jordan@example.com'))      # True
print(is_valid_email('jordan.example.com'))      # False
```

**New Concepts:**

- A **helper** is a method or function that other code in the same class or module calls, rather than the rest of the program.
- Ask one question of every helper: does it read or change the object's data?
  - **No:** it is a **module function**, defined at the top level of the module, outside any class. `is_valid_email()` only checks the string it is given, so the last two lines call it without any venue at all, the way a newsletter form would.
  - **Yes:** it is a non-public method, marked `-` on the diagram. `_is_registered()` reads `_emails`, so it belongs to the venue, and only the venue's own methods call it.
- A module function appears in no class box. That is accurate: checking an email address is not one of the venue's responsibilities.

{% hint style="warning" %}
**Check for understanding.** A draft of the `Event` class has three helpers. For each one, decide whether it should be a non-public method of `Event` or a module function, and say why.

1. `days_until(self, today)`, which returns `(self.date - today).days`
2. `format_price(amount)`, which returns `f'${amount:.2f}'`
3. `seats_note(self, taken)`, which returns `f'{self.capacity - taken} seats left'`

<details><summary>Answer</summary>

1. **A non-public method, `_days_until(today)`.** It reads `self.date`, which the event owns.
2. **A module function, `format_price(amount)`.** It works only on the number it is given, so any code that prints a price can call it, whether or not it has an event.
3. **A non-public method, `_seats_note(taken)`.** It reads `self.capacity`, which the event owns.

</details>
{% endhint %}

### Challenge: Revising the Pet Adoption Center

The Pet Adoption Center has two new requests:

> "Adopters keep calling to ask which pets they have applied for, so each adopter should see a list of their own applications every time they log in. And our staff type phone numbers every which way, like (718) 555-0142, 718.555.0142, or 7185550142, so we need every adopter's phone number stored the same way, as ten digits."

Revise your diagram from the Pet Adoption Center challenge. Your revised diagram should:

- decide whether the reference between `Application` and `Adopter` points one way or both ways, and defend the choice by naming the question each direction makes easy to answer. If you choose both ways, name every method that has to update both sides;
- add whatever turns a phone number into ten digits, and decide whether it is a method or a module function.

**<details><summary>Solution</summary>**

```mermaid
classDiagram
    class Shelter {
        +city: str
        -_pets: list
        -_adopters: dict
        -_applications: list
        +add_pet(pet) None
        +add_adopter(adopter) None
        +available_pets() list
        +apply(adopter, pet) Application
        +applications_for(pet) list
        +approve(application) None
        +reject(application) None
    }
    class Pet {
        +name: str
        +species: str
        +age: int
        +available: bool
    }
    class Adopter {
        +name: str
        +email: str
        +phone: str
        +applications: list
    }
    class Application {
        +adopter: Adopter
        +pet: Pet
        -_status: str
        +status: str
        +approve() None
        +reject() None
    }
    Shelter --> Pet : holds many
    Shelter --> Adopter : holds many
    Shelter --> Application : holds many
    Application --> Adopter : refers to one
    Adopter --> Application : holds many
    Application --> Pet : refers to one
```

- The reference between `Application` and `Adopter` now points both ways. `application.adopter` answers "who applied?", which the staff ask when they review an application. `adopter.applications` answers "which pets have I applied for?", which every adopter asks every time they log in, so it is asked often enough to be worth keeping two places in step.
- The cost is two places that have to agree. `Shelter.apply()` has to add each new application to the shelter's `_applications` and to the adopter's `applications`. Any method added later that removes an application, or moves it to another adopter, has to change both sides too.
- A one-way reference is also right if you defend it: the shelter could answer "which pets has this adopter applied for?" by searching its one list, with a method such as `applications_from(adopter)`, so only one place records who applied.
- Turning a phone number into ten digits needs none of an adopter's or the shelter's data: it only reads the string it is given. So it is a module function, `normalize_phone(phone)`, which `add_adopter()` calls before it stores the adopter. It appears in no class box.

</details>

## Advanced Topics

### Multiplicity

A label such as "holds many" says how many objects sit at each end of an arrow in words. **Multiplicity** notation says the same thing with numbers at each end of the arrow:

- `1` means exactly one.
- `0..*` means zero or more.
- `1..*` means one or more.

```mermaid
classDiagram
    Venue "1" --> "0..*" Reservation : holds
    Reservation "0..*" --> "1" Attendee : refers to
    Reservation "0..*" --> "1" Event : refers to
```

Read each arrow from one end to the other: one venue holds zero or more reservations, and each reservation refers to exactly one attendee, while one attendee can be referred to by zero or more reservations.

**<details><summary>Q: Can an attendee hold zero reservations?</summary>**

Yes. The `0..*` at the `Reservation` end of the arrow to `Attendee` means an attendee can be referred to by no reservations at all, as when Maya has registered but not booked anything yet.

</details>

**<details><summary>Q: Can a reservation exist without an event?</summary>**

No. The `1` at the `Event` end means every reservation refers to exactly one event. `Reservation.__init__` takes the event as an argument, so a reservation cannot be built without one.

</details>

**<details><summary>Q: Can one event have many reservations?</summary>**

Yes. Many reservations can refer to the same event: forty people can hold tickets to Friday Night Jazz.

</details>

**<details><summary>Q: Can one reservation be for several events?</summary>**

No. Each reservation refers to exactly one event. Maya needs two reservations to attend two events.

</details>

### Flowcharts

A class diagram shows what the classes are, but not how a feature runs through them. A **flowchart** traces one feature from start to finish. Here is booking a ticket:

```mermaid
flowchart TD
    A["The menu calls venue.book(attendee, event, today)"] --> B{"Is event.date before today?"}
    B -- yes --> R1["Refuse: raise ValueError"]
    B -- no --> C{"Is venue.seats_left(event) 0?"}
    C -- yes --> R2["Refuse: raise ValueError"]
    C -- no --> D["Create a Reservation with the next number"]
    D --> E["Add it to the venue's _reservations"]
    E --> F["Return the reservation to the menu"]
```

A flowchart answers three questions about a feature:

- Are any new objects created? If so, with what attributes?
- Which attributes of each class does the feature read or change?
- Which methods are called, and in what order?

Drawing a flowchart often shows that the class diagram is missing something. If the hall wanted the booking refused when the attendee already holds a ticket for the same event, the flowchart would need a step that the diagram has no method for, and you would add one to the diagram before writing any code.

**<details><summary>Q: Trace the refund feature through the case study's classes. What objects are created, which attributes are read or changed, and which methods are called, in order?</summary>**

- No new objects are created.
- The menu calls `venue.refund(reservation, today)`.
- The venue calls `reservation.event.can_refund(today)`, which reads the event's `date` and returns `False` once the refund window has closed. When it returns `False`, the venue raises a `ValueError`.
- Otherwise, the venue calls `reservation.refund()`. Its `@requires_paid` guard reads `status` and raises a `ValueError` unless the reservation is paid.
- Otherwise, `refund()` changes `_status` to `'refunded'`, and `seats_left()` stops counting that reservation, because `is_active()` now returns `False`.

</details>

## Summary

- system design decides a system's components, the responsibilities of each one, and the relationships between them, before any code is written, by asking four questions of a stakeholder's description: the things in the system become classes, the facts about each thing become attributes, each action becomes a method of the class whose facts it reads or changes, and each thing that needs to know about another holds a reference to it;
- a UML class box lists a class's attributes with their types and its methods with their return types, marked `+` or `-`, with a one-sentence reason for every `-`;
- a labeled arrow shows which class holds a reference to which, and a one-way reference makes one question easy while the coordinator answers the other by searching;
- a class with more than four responsibilities, often revealed by methods that share a prefix, splits into classes named after those prefixes;
- a helper that uses none of the object's data is a module function, and a helper that reads or changes it is a non-public method.
