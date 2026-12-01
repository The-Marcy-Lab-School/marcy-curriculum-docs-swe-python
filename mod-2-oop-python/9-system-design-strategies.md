# 2.9 System Design Strategies

**Table of Contents**

- [Key Terms](#key-terms)
- [Design Challenge: A School System](#design-challenge-a-school-system)
- [Three Shapes That Keep Appearing](#three-shapes-that-keep-appearing)
  - [The Coordinator](#the-coordinator)
  - [Status-Driven Behavior](#status-driven-behavior)
  - [The Intermediary](#the-intermediary)
- [Strategies in the School System](#strategies-in-the-school-system)
- [Testing That a Refusal Changed Nothing](#testing-that-a-refusal-changed-nothing)
  - [Challenge: Approving an Application](#challenge-approving-an-application)
- [Advanced Topics](#advanced-topics)
  - [Statuses as Named Constants](#statuses-as-named-constants)
- [Summary](#summary)

## Key Terms

- The **Coordinator pattern** puts one class in charge of the collections of entities and the rules governing them. It stores them, validates interactions, and answers questions about them.
- **Status-driven behavior** means an object holds a status, and its methods check that status before acting, so an invalid step is refused rather than performed.
  - A **status** is the stage an object has reached in a process, such as `"paid"` or `"checked_in"`.
  - A **state transition** is a move from one status to the next. Transitions happen through methods, so the rules run every time.
- An **intermediary object**, also called a **join** or **association** class, represents the relationship between two entities and holds the data belonging to that pairing. A `Reservation` holds the attendee, the event, and the price paid, because the price paid belongs to neither of them alone.
  - A **many-to-many** relationship connects many objects of one class to many objects of another, such as attendees and events. An intermediary is how a many-to-many relationship is stored: one object per pairing.
- **Creator responsibility** is the question of which object should create a connection object. The entity that initiates the action in the real world is usually the answer.
- A **business rule** is a constraint that comes from the stakeholder's world rather than from the code, such as a workshop selling no more tickets than it has seats.
- An **invariant** is something that must always be true about the system. Protecting an attribute is how you keep one.

## Design Challenge: A School System

For today's lesson, you will design a system from scratch. Here is your prompt:

> Imagine that the Marcy Lab School has approached you to design a learning management system (LMS) to help the instructors track student enrollment, grades, etc... The application needs to handle the following:
>
> - Track all students who attend Marcy
> - Enable students to enroll in particular classes at Marcy (e.g. Technical Lecture, Technical Interview Prep, Leadership & Development, Data Analytics Lecture, Data Challenge)
> - Enable instructors to assign grades to students for their class

**Your Task: Take 15 minutes and sketch out a rough draft UML Diagram of this system**, on paper or in [Mermaid Live](https://mermaid.live).

Your design should answer these three questions:

1. What are the components (the classes) in your system?
2. What are the responsibilities (attributes and methods) of each component?
3. What are the relationships between components (references between classes)?

**As you design, write down any decisions you're struggling with. For example:**

- "Should students or courses keep track of grades?"
- "Who should be responsible for enrolling a student in a course?"
- "Should there be an `Instructor` class or just an attribute on a `Course` to indicate who teaches it?"

We'll come back to these decision points at the end of this lesson.

## Three Shapes That Keep Appearing

Faced with a stakeholder's description, the same questions come up in almost every system:

- Which object keeps track of everything?
- How does an object moves through the steps of a process?
- Where does the data about a connection between two objects belong?

Experienced designers answer those questions with a small set of shapes that they have seen work before. Riverside Community Hall's design uses three of them, and each one solves a problem that a simpler design runs into:

- The **coordinator**, `Venue`, keeps every collection and every rule that involves more than one object in one class. It stores a list of every event, every attendee, and every reservation in the system.
- **Status-driven behavior** lets a `Reservation` refuse any step that its current status does not allow.
- The **intermediary**, `Reservation` again, links one attendee to one event and holds the data that belongs to that pairing such as whether or not that reservation has been paid.

A nation-wide Pet Adoption Center made this request:

> - Each shelter location needs a way to accept new pets to be put up for adoption and keep track of them.
> - Adopters need some way to apply for pet adoption.
> - The shelter needs a way to review applications and approve or reject them.

A UML diagram for the Pet Adoption Center might look like this, and it uses the same three shapes:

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

Today, we'll look into the specific design strategies used in this system, the problem that each strategy solves, and when to use them.

### The Coordinator

**The Problem:** In this design, each `Event` keeps its own reservations and issues its own reservation numbers:

```python
class Reservation:
    def __init__(self, number, attendee_name, event_name):
        self.number = number
        self.attendee_name = attendee_name
        self.event_name = event_name


class Event:
    def __init__(self, name, capacity):
        self.name = name
        self.capacity = capacity
        self._reservations = []          # each event keeps its own reservations
        self._next_number = 1001         # and counts its own numbers

    def book(self, attendee_name):
        if len(self._reservations) == self.capacity:
            raise ValueError(f'{self.name} is sold out.')
        reservation = Reservation(self._next_number, attendee_name, self.name)
        self._next_number += 1
        self._reservations.append(reservation)
        return reservation


jazz = Event('Friday Night Jazz', capacity=40)
pottery = Event('Intro to Pottery', capacity=12)
print(jazz.book('Maya Rodriguez').number)    # 1001
print(pottery.book('Jordan Lee').number)     # 1001
```

Two different events both issue reservation #1001, so the staff at the door who look up ticket #1001 cannot tell which event it is for.

**The Solution:** One class, the coordinator, stores every collection and enforces every rule that involves more than one object. The venue issues one series of reservation numbers and checks the sold-out rule in one place.

**When to use it:** Your system has several kinds of objects that interact, and some rule about those interactions involves more than one object, such as a capacity limit or a pet's availability. A collection of objects that never interact with each other needs no coordinator.

**Code:**

The fix gives one class, the `Venue`, every collection and one counter for the whole venue:

```python
from dataclasses import dataclass


@dataclass
class Attendee:
    name: str
    email: str


@dataclass
class Event:
    name: str
    capacity: int


class Reservation:
    def __init__(self, number, attendee, event):
        self.number = number
        self.attendee = attendee
        self.event = event


# The "Coordinator"
class Venue:
    def __init__(self, name):
        self.name = name
        self._events = []                    # the coordinator owns every collection
        self._reservations = []
        self._next_number = 1001             # one counter for the whole venue

    @property
    def reservations(self):
        return list(self._reservations)      # a new list: changing it cannot change the venue

    def add_event(self, event):
        self._events.append(event)

    def seats_left(self, event):
        taken = [reservation for reservation in self._reservations if reservation.event == event]
        return event.capacity - len(taken)

    def book(self, attendee, event):
        if self.seats_left(event) == 0:      # a rule that needs the event and every reservation
            raise ValueError(f'{event.name} is sold out.')
        reservation = Reservation(self._next_number, attendee, event)
        self._next_number += 1               # every check comes before the first change
        self._reservations.append(reservation)
        return reservation

    def find_reservation(self, number):
        for reservation in self._reservations:
            if reservation.number == number:
                return reservation
        return None


hall = Venue('Riverside Community Hall')
jazz = Event('Friday Night Jazz', capacity=40)
pottery = Event('Intro to Pottery', capacity=1)
hall.add_event(jazz)
hall.add_event(pottery)

print(hall.book(Attendee('Maya Rodriguez', 'maya@example.com'), jazz).number)    # 1001
print(hall.book(Attendee('Jordan Lee', 'jordan@example.com'), pottery).number)   # 1002
print(hall.find_reservation(1002).event.name)                                    # Intro to Pottery

hall.book(Attendee('Sam Ortiz', 'sam@example.com'), pottery)
# ValueError: Intro to Pottery is sold out.
```

<!-- setup: coordinator
from dataclasses import dataclass


@dataclass
class Attendee:
    name: str
    email: str


@dataclass
class Event:
    name: str
    capacity: int


class Reservation:
    def __init__(self, number, attendee, event):
        self.number = number
        self.attendee = attendee
        self.event = event


class Venue:
    def __init__(self, name):
        self.name = name
        self._events = []
        self._reservations = []
        self._next_number = 1001

    @property
    def reservations(self):
        return list(self._reservations)

    def add_event(self, event):
        self._events.append(event)

    def seats_left(self, event):
        taken = [reservation for reservation in self._reservations if reservation.event == event]
        return event.capacity - len(taken)

    def book(self, attendee, event):
        if self.seats_left(event) == 0:
            raise ValueError(f'{event.name} is sold out.')
        reservation = Reservation(self._next_number, attendee, event)
        self._next_number += 1
        self._reservations.append(reservation)
        return reservation

    def find_reservation(self, number):
        for reservation in self._reservations:
            if reservation.number == number:
                return reservation
        return None
-->

{% hint style="info" %}
**Refusals raise.** `book()` refuses a sold-out event by raising a `ValueError` whose message says why, the same way a property setter refuses an invalid value. The venue does not decide what the user sees: the menu that called `book()` catches the error and prints its message, and a test checks the refusal with `pytest.raises(ValueError)`. Every refusal in this lesson works this way.
{% endhint %}

**New Concepts:**

- The **Coordinator pattern** puts one class, here `Venue`, in charge of the collections and the rules that govern them. A coordinator does three jobs:
  - it stores the collections, `_events` and `_reservations`;
  - it validates every interaction between the objects it holds, such as booking an attendee onto an event;
  - it answers questions about them, such as `seats_left()` and `find_reservation()`.
- A rule that involves more than one object belongs to the coordinator, because only the coordinator sees all of the objects. "Sold out" needs the event's capacity and every reservation for that event. A unique reservation number needs every reservation in the venue.
- The collections are non-public, and the `reservations` property returns a new list. Other code can read the reservations, but the only way to add one is `book()`, where the rules run.
- `book()` checks every rule before it changes anything. Raising a `ValueError` stops the method, but it does not undo what the method already did, so a check that came after `self._next_number += 1` would leave a number used up by a booking that never happened.
- The alternative is **direct relationships**, with no coordinator: each event books its own reservations. That design is simpler, but a rule that spans several objects, like unique numbers, has no single place to live.

{% hint style="warning" %}
**Predict, then run.** Some code outside the venue clears the list that `hall.reservations` returns. What do the two lines print?

<!-- uses: coordinator -->
```python
hall = Venue('Riverside Community Hall')
jazz = Event('Friday Night Jazz', capacity=40)
hall.add_event(jazz)
hall.book(Attendee('Maya Rodriguez', 'maya@example.com'), jazz)

hall.reservations.clear()
print(len(hall.reservations))
print(hall.seats_left(jazz))
```

<details><summary>What actually happens</summary>

```
1
39
```

- `hall.reservations` runs the property, which returns a new list holding the same reservations as `_reservations`.
- `.clear()` empties that new list, not the venue's `_reservations`.
- The next `hall.reservations` builds another new list from `_reservations`, which still holds Maya's reservation, so it has 1 item, and 39 of the 40 seats are left.

</details>
{% endhint %}

**<details><summary>Q: Does every system need a coordinator?</summary>**

No. A coordinator earns its place when the objects it holds interact, and some rule involves more than one of them. A program that keeps a list of events and prints the calendar has no rule that spans two events, so a plain list does the job. The venue needs a coordinator because booking connects an attendee to an event, and the sold-out rule and the reservation numbers each depend on every reservation at once.

</details>

{% hint style="warning" %}
**Check for understanding.** Which class is the coordinator in the Pet Adoption Center diagram? Name what it stores, one interaction it validates, one business rule it enforces, and one question it answers.

<details><summary>Answer</summary>

`Shelter` is the coordinator.

- **It stores** `_pets`, `_adopters`, and `_applications`.
- **It validates** an application before `apply()` creates it: is this pet at this shelter, and is it still available?
- **It enforces** one adoption per pet. When `approve()` approves one application, it rejects every other pending application for the same pet.
- **It answers** questions such as `available_pets()` and `applications_for(pet)`.

</details>
{% endhint %}

### Status-Driven Behavior

**The Problem:** The `Reservation` class has four statuses and three methods that move a reservation between them, and each rule sits in a decorator above one method. A reader cannot see at a glance which calls are allowed from which status, and the person writing the class's tests cannot tell when they have tested every case.

**The Solution:** A state diagram shows every move the stakeholder allows, and a table with one row per status and one column per method writes out the whole design, so every allowed and refused call can be seen at once.

**When to use it:** Your system has a process with several steps, and an action is allowed only at certain steps, such as checking in only after paying.

**Code:**

```mermaid
stateDiagram-v2
    state "checked_in" as checkedin
    [*] --> reserved
    reserved --> paid : pay()
    paid --> checkedin : check_in()
    paid --> refunded : refund()
```

| Status         | `pay()`           | `check_in()`            | `refund()`            |
| -------------- | ----------------- | ----------------------- | --------------------- |
| `'reserved'`   | moves to `'paid'` | refused                 | refused               |
| `'paid'`       | refused           | moves to `'checked_in'` | moves to `'refunded'` |
| `'checked_in'` | refused           | refused                 | refused               |
| `'refunded'`   | refused           | refused                 | refused               |

```python
def requires_status(status):
    def decorator(method):
        def wrapper(self):
            if self.status != status:
                raise ValueError(f'Reservation must be {status} in order to use {method.__name__}.')
            return method(self)
        return wrapper
    return decorator


class Reservation:
    def __init__(self, number, attendee_name):
        self.number = number
        self.attendee_name = attendee_name
        self._status = 'reserved'            # every reservation starts at the first status

    @property
    def status(self):                        # no setter: the status changes only through the methods below
        return self._status

    @requires_status('reserved')
    def pay(self):
        self._status = 'paid'                # a state transition: reserved to paid

    @requires_status('paid')
    def check_in(self):
        self._status = 'checked_in'

    @requires_status('paid')
    def refund(self):
        self._status = 'refunded'


maya = Reservation(1001, 'Maya Rodriguez')
maya.pay()
maya.check_in()
print(maya.status)       # checked_in

maya.refund()
# ValueError: Reservation must be paid in order to use refund.
```

**New Concepts:**

- **Status-driven behavior** means an object holds a **status**, the stage it has reached in a process, and each method checks that status before acting. An invalid step is refused rather than performed.
- A status does three jobs:
  - it prevents invalid operations: a refunded reservation cannot be checked in;
  - it makes the process explicit: the diagram and the table show every step;
  - it records where each object is in the process: `maya.status` says how far Maya's reservation has got.
- A **state transition** is a move from one status to the next. Each transition is a method, such as `pay()`, and the `status` property has no setter, so every change goes through a method whose rule runs every time.
- The diagram shows every transition the stakeholder allows. A status with no arrow leaving it, such as `'checked_in'` or `'refunded'`, is final.
- The table is the design written out in full. Each row is a status and each column is a method, so every cell answers one question: what happens when this method is called from this status?
  - Three cells move the reservation to a new status.
  - The other nine refuse.
- The table is also the test plan. Each of the twelve cells is one test: an allowed cell asserts the new status, and a refused cell asserts the `ValueError` and an unchanged status.

{% hint style="warning" %}
**Check for understanding.** An adoption application starts out `'pending'`. Staff approve or reject a pending application. An adopter can withdraw an application that is pending or approved, but not one that has been rejected. Name every status, and fill in the status-by-method table for `approve()`, `reject()`, and `withdraw()`.

<details><summary>Answer</summary>

The statuses are `'pending'`, `'approved'`, `'rejected'`, and `'withdrawn'`.

| Status        | `approve()`           | `reject()`            | `withdraw()`           |
| ------------- | --------------------- | --------------------- | ---------------------- |
| `'pending'`   | moves to `'approved'` | moves to `'rejected'` | moves to `'withdrawn'` |
| `'approved'`  | refused               | refused               | moves to `'withdrawn'` |
| `'rejected'`  | refused               | refused               | refused                |
| `'withdrawn'` | refused               | refused               | refused                |

`withdraw()` is allowed from two statuses, so a single `@requires_status(...)` cannot guard it. Its check has to accept either status, for example `if self.status not in ('pending', 'approved'):`.

</details>
{% endhint %}

### The Intermediary

**The Problem:** The price an attendee paid belongs neither to the `Attendee` nor to the `Event`. If a receipt reads the price from the event, then when the hall raises the jazz concert's base price after Maya has booked, Maya's receipt changes to a price she never agreed to pay.

**The Solution:** A third class, the intermediary, represents the connection itself. It holds a reference to each side and the data that belongs to the pairing, such as the price agreed when the reservation was made.

**When to use it:** Two classes are connected and you need to keep data about the connection, or the two classes are connected many-to-many: one attendee can book many events, and one event has many attendees.

**Code:**

```python
from dataclasses import dataclass


@dataclass
class Attendee:
    name: str
    email: str


class Event:
    def __init__(self, name, base_price):
        self.name = name
        self.base_price = base_price


class Reservation:
    def __init__(self, number, attendee, event):
        self.number = number
        self.attendee = attendee             # a reference to one side of the pairing
        self.event = event                   # and to the other side
        self.price = event.base_price        # data that belongs to the pairing, copied when it is made


class Venue:
    def __init__(self):
        self._reservations = []
        self._next_number = 1001

    def book(self, attendee, event):         # the venue creates every reservation
        reservation = Reservation(self._next_number, attendee, event)
        self._next_number += 1
        self._reservations.append(reservation)
        return reservation


hall = Venue()
jazz = Event('Friday Night Jazz', base_price=25)
maya = Attendee('Maya Rodriguez', 'maya@example.com')
ticket = hall.book(maya, jazz)

jazz.base_price = 30                         # the hall raises the price after Maya has booked
print(jazz.base_price)     # 30
print(ticket.price)        # 25
```

**New Concepts:**

- An **intermediary object**, also called a **join** or **association** class, represents the relationship between two entities. A `Reservation` represents one attendee's booking for one event.
  - It holds a reference to each side: `attendee` and `event`.
  - It holds the data that belongs to the pairing and to neither side alone: the number, the price agreed, and the status.
- `price` is copied from the event when the reservation is made, so a later change to the event's price does not change what Maya agreed to pay.
- An intermediary is also how a **many-to-many** relationship is stored. Maya can book many events, and the jazz concert has many attendees. A list of events on each attendee could not hold the price Maya paid for one of them, but one `Reservation` per pairing can.
- Moving the data about a connection into its own class keeps `Attendee` and `Event` small, and makes questions about pairings easy to answer, such as every reservation for one event or every event one attendee has booked.
- **Creator responsibility** asks which object should create the connection. The answer is usually the entity that performs the action in the real world. At the hall, the box office sells tickets, so `Venue.book()` creates every `Reservation`, and the venue can check its rules before the reservation exists.
- A **business rule** comes from the stakeholder's world: a workshop sells no more tickets than it has seats. An **invariant** is something that must always be true about the system: an event never has more active reservations than its capacity.
  - Protecting an attribute is how you keep an invariant. `_reservations` is non-public and changes only through `book()`, which refuses a booking for a sold-out event, so no code can push the count past the capacity.

{% hint style="warning" %}
**Check for understanding.** An adoption `Application` connects an `Adopter` to a `Pet`. Three designs create the application in different places:

```
A.  adopter.apply(pet)
B.  Application(adopter, pet)       written wherever an application is needed
C.  shelter.apply(adopter, pet)
```

Which object should create the application? Name the real-world action that the choice mirrors, and one thing that goes wrong with each of the other two.

<details><summary>Answer</summary>

**C, the shelter.** At a shelter, an adopter fills out a form, but the shelter's staff take it in, check that the pet is still available, and file it with the pet's other applications.

- **A, the adopter:** the adopter does fill out the form, so A is a reasonable first answer. But an adopter cannot see the shelter's pets or their applications, so it cannot check whether the pet is at this shelter or still available. The shelter would also need a second method to receive the finished application, and every rule would then run on an application that already exists.
- **B, any code:** whoever writes `Application(adopter, pet)` skips every rule, so an application can be made for a pet that has already been adopted, and the shelter never stores it.

</details>
{% endhint %}

## Strategies in the School System

Look back at the school system you sketched at the start of this lesson, and at the decisions you wrote down.

**<details><summary>Q: Which of this lesson's strategies does your school system use? How do they settle the three decisions from the start of the lesson?</summary>**

Here is one design:

```mermaid
classDiagram
    class School {
        +name: str
        -_students: list
        -_courses: list
        -_enrollments: list
        +add_student(student) None
        +add_course(course) None
        +enroll(student, course) Enrollment
        +roster(course) list
        +courses_for(student) list
    }
    class Student {
        +name: str
        +email: str
    }
    class Instructor {
        +name: str
        +email: str
    }
    class Course {
        +title: str
        +instructor: Instructor
        +capacity: int
    }
    class Enrollment {
        +student: Student
        +course: Course
        -_grade: str
        +grade: str
        +assign_grade(grade) None
    }
    School --> Student : holds many
    School --> Course : holds many
    School --> Enrollment : holds many
    Course --> Instructor : refers to one
    Enrollment --> Student : refers to one
    Enrollment --> Course : refers to one
```

- **Coordinator:** `School` stores the students, the courses, and the enrollments, and checks rules that involve more than one of them, such as a course's capacity.
- **Intermediary:** an `Enrollment` links one student to one course and holds the grade. This settles "Should students or courses keep track of grades?": neither. A grade belongs to one student in one course, so it lives on the enrollment.
- **Creator responsibility:** `School.enroll(student, course)` creates every enrollment, as the school's staff enroll students and can check the course's capacity first. This one is debatable: a student also starts the action by asking to enroll.
- **An `Instructor` class or an attribute?** An instructor has facts of its own, a name and an email, so `Instructor` is a class, and each `Course` refers to one. If the system only ever printed the instructor's name, an `instructor_name` attribute on `Course` would be enough.
- **Status-driven behavior:** not needed yet. If students could drop a course, an enrollment would need statuses such as `'enrolled'`, `'dropped'`, and `'completed'`.

</details>

## Testing That a Refusal Changed Nothing

**The Problem:** `Venue.book()` refuses a sold-out event by raising a `ValueError`. A version of `book()` that adds the reservation to its list before checking the seats still raises the same `ValueError`, but by then the venue holds a reservation the hall never sold, and a test that checks only `pytest.raises(ValueError)` still passes.

**The Solution:** A test of a refusal checks two things: that the action raised, and that every collection and counter the action could have changed is the same as before.

**Code:**

Set up a project with the coordinator's classes in `src/venue.py` and the tests in `tests/test_venue.py`:

```
refusal-practice/
├── .venv/
├── pytest.ini
├── src/
│   └── venue.py
└── tests/
    └── test_venue.py
```

`src/venue.py` holds `Attendee`, `Event`, `Reservation`, and `Venue` from The Coordinator section. Then write one test for each thing the refusal must leave alone:

<!-- not-runnable -->
```python
import pytest

from venue import Attendee, Event, Venue


def test_booking_a_sold_out_event_changes_nothing():
    hall = Venue('Riverside Community Hall')
    pottery = Event('Intro to Pottery', capacity=1)
    hall.book(Attendee('Maya Rodriguez', 'maya@example.com'), pottery)
    reservations_before = hall.reservations

    with pytest.raises(ValueError):                                     # the venue refused
        hall.book(Attendee('Jordan Lee', 'jordan@example.com'), pottery)

    assert hall.reservations == reservations_before                     # no reservation was added
    assert hall.seats_left(pottery) == 0


def test_a_refused_booking_does_not_use_up_a_number():
    hall = Venue('Riverside Community Hall')
    pottery = Event('Intro to Pottery', capacity=1)
    jazz = Event('Friday Night Jazz', capacity=40)
    hall.book(Attendee('Maya Rodriguez', 'maya@example.com'), pottery)

    with pytest.raises(ValueError):
        hall.book(Attendee('Jordan Lee', 'jordan@example.com'), pottery)

    next_reservation = hall.book(Attendee('Jordan Lee', 'jordan@example.com'), jazz)
    assert next_reservation.number == 1002                              # the counter did not move
```

With the virtual environment turned on and pytest installed, run `pytest` from the `refusal-practice` folder. Both tests pass.

**New Concepts:**

- A refused action makes two promises: it raises a `ValueError`, and it leaves the whole system exactly as it was. `pytest.raises(ValueError)` checks the first promise only.
- A test of a coordinator's refusal checks every collection and every counter that the action could have changed.
  - `reservations_before` holds the reservations from before the refused call. Comparing it with `hall.reservations` afterwards catches a reservation that was added anyway.
  - Booking one more event afterwards and checking its number catches a counter that moved.
- A test of a status-driven object's refusal checks the status in the same way: the call raises, and `status` is the one it had before.

{% hint style="warning" %}
**Predict, then run.** In `src/venue.py`, change `book()` so that it creates and stores the reservation first, and checks the seats afterwards:

<!-- not-runnable -->
```python
    def book(self, attendee, event):
        reservation = Reservation(self._next_number, attendee, event)
        self._next_number += 1
        self._reservations.append(reservation)
        if self.seats_left(event) < 0:
            raise ValueError(f'{event.name} is sold out.')
        return reservation
```

Run `pytest` again. Does the sold-out booking still raise a `ValueError`? Which tests fail, and on which line?

<details><summary>What actually happens</summary>

The sold-out booking still raises a `ValueError`, so both `with pytest.raises(ValueError):` blocks pass. Both tests fail afterwards, on their last checks:

```
>       assert hall.reservations == reservations_before                     # no reservation was added
E       assert [<venue.Reser... 0x...>] == [<venue.Reser... 0x...>]
E
E         Left contains one more item: <venue.Reservation object at 0x...>
```

```
>       assert next_reservation.number == 1002                              # the counter did not move
E       assert 1003 == 1002
```

- The broken `book()` appends Jordan's reservation before it finds that the workshop is full. Raising the `ValueError` stops `book()`, but the reservation is already in `_reservations`, so the venue now holds one more reservation than before.
- The broken `book()` also moves the counter before it checks, so the refused booking used up number 1002, and Jordan's jazz ticket gets 1003.
- `0x...` stands for a memory address, which is different on every run.

Put `book()` back before moving on.

</details>
{% endhint %}

### Challenge: Approving an Application

Build the Pet Adoption Center's coordinator. `Adopter`, `Pet`, and `Application` are written for you, and `Application` already refuses any step its status does not allow. Finish `Shelter` so that:

- `apply(adopter, pet)` creates an `Application`, stores it, and returns it, but raises a `ValueError` when the pet is not at this shelter or is no longer available;
- `approve(application)` approves the application, marks its pet as no longer available, and rejects every other pending application for the same pet. It raises a `ValueError`, and changes nothing, when the application is not pending.

<!-- not-runnable -->
```python
from dataclasses import dataclass


@dataclass
class Adopter:
    name: str
    email: str


class Pet:
    def __init__(self, name, species):
        self.name = name
        self.species = species
        self.available = True


def requires_status(status):
    def decorator(method):
        def wrapper(self):
            if self.status != status:
                raise ValueError(f'Application must be {status} in order to use {method.__name__}.')
            return method(self)
        return wrapper
    return decorator


class Application:
    def __init__(self, adopter, pet):
        self.adopter = adopter
        self.pet = pet
        self._status = 'pending'

    @property
    def status(self):
        return self._status

    @requires_status('pending')
    def approve(self):
        self._status = 'approved'

    @requires_status('pending')
    def reject(self):
        self._status = 'rejected'


class Shelter:
    def __init__(self, city):
        self.city = city
        self._pets = []
        self._applications = []

    def add_pet(self, pet):
        self._pets.append(pet)

    def applications_for(self, pet):
        return [application for application in self._applications if application.pet == pet]

    def apply(self, adopter, pet):
        pass

    def approve(self, application):
        pass


shelter = Shelter('Brooklyn')
biscuit = Pet('Biscuit', 'dog')
shelter.add_pet(biscuit)
maya = Adopter('Maya Rodriguez', 'maya@example.com')
jordan = Adopter('Jordan Lee', 'jordan@example.com')

maya_application = shelter.apply(maya, biscuit)
jordan_application = shelter.apply(jordan, biscuit)
print(len(shelter.applications_for(biscuit)))    # 2

shelter.approve(maya_application)
print(maya_application.status)                   # approved
print(jordan_application.status)                 # rejected
print(biscuit.available)                         # False

shelter.apply(jordan, biscuit)
# ValueError: Biscuit is no longer available.
```

**<details><summary>Solution</summary>**

```python
class Shelter:
    def __init__(self, city):
        self.city = city
        self._pets = []
        self._applications = []

    def add_pet(self, pet):
        self._pets.append(pet)

    def applications_for(self, pet):
        return [application for application in self._applications if application.pet == pet]

    def apply(self, adopter, pet):
        if pet not in self._pets:
            raise ValueError(f'{pet.name} is not at this shelter.')
        if not pet.available:
            raise ValueError(f'{pet.name} is no longer available.')
        application = Application(adopter, pet)
        self._applications.append(application)
        return application

    def approve(self, application):
        if application.status != 'pending':
            raise ValueError('Only a pending application can be approved.')
        application.approve()
        application.pet.available = False
        for other in self.applications_for(application.pet):
            if other.status == 'pending':
                other.reject()
```

- `Shelter` is the coordinator. Only the shelter sees every pet and every application, so the rules about availability and one adoption per pet live in `apply()` and `approve()`.
- `Shelter.apply()` creates every `Application`, as the shelter's staff take in every form, so the shelter checks the pet before the application exists.
- `approve()` checks the application's status before it changes anything. A refused approval leaves the pet available and every other application as it was.
- `Application` is the intermediary and is status-driven. It links one adopter to one pet and holds the status, which belongs to that pairing. Its own guards still refuse an invalid step if other code calls `approve()` or `reject()` on it directly.
- After `application.approve()`, that application's status is `'approved'`, so the loop rejects only the others that are still pending.

</details>

## Advanced Topics

### Statuses as Named Constants

The case study writes each status as a string, such as `'paid'`. A misspelled status is still a valid string, so Python raises no error where the typo is made, and the mistake shows up somewhere else:

```python
def requires_status(status):
    def decorator(method):
        def wrapper(self):
            if self.status != status:
                raise ValueError(f'Reservation must be {status} in order to use {method.__name__}.')
            return method(self)
        return wrapper
    return decorator


class Reservation:
    def __init__(self):
        self.status = 'paid'

    @requires_status('payed')        # a typo: no reservation is ever 'payed'
    def check_in(self):
        self.status = 'checked_in'


Reservation().check_in()
# ValueError: Reservation must be payed in order to use check_in.
```

The reservation is paid, but it can never be checked in, and the error message blames the reservation rather than the typo. Storing each status in a named constant, written in capital letters by convention, moves the mistake to the line that made it:

```python
PAID = 'paid'
CHECKED_IN = 'checked_in'


def requires_status(status):
    def decorator(method):
        def wrapper(self):
            if self.status != status:
                raise ValueError(f'Reservation must be {status} in order to use {method.__name__}.')
            return method(self)
        return wrapper
    return decorator


class Reservation:
    def __init__(self):
        self.status = PAID

    @requires_status(PAYED)          # a typo in a name, not in a string
    def check_in(self):
        self.status = CHECKED_IN
# NameError: name 'PAYED' is not defined. Did you mean: 'PAID'?
```

`PAYED` is a name, and no variable has that name, so Python raises a `NameError` as soon as it reaches the class, and its suggestion points at the fix.

## Summary

- a coordinator owns the collections and every rule that involves more than one object, keeps the collections non-public, and checks every rule before it changes anything;
- status-driven behavior gives an object a status that changes only through methods, and a status-by-method table is both the design and the test plan;
- an intermediary links two entities and holds the data that belongs to their pairing, stores a many-to-many relationship as one object per pairing, and is created by the object that performs the action in the real world;
- business rules come from the stakeholder, and protecting an attribute keeps an invariant true;
- a test of a refusal checks that the action raised and that every status, collection, and counter it could have changed is unchanged.
- When designing a new system, ask these questions:
  1. Do several kinds of objects interact, with rules about how? Give them a coordinator.
  2. Do objects move through the steps of a process? Give them a status, and draw the status-by-method table.
  3. Is there data about a connection between two objects? Give the connection its own class.
  4. Should each attribute and method be public or non-public? Make it non-public when a change from outside the class could break a rule, and give the reason.
  5. Should each reference point one way or both? Name the question each direction answers, and point both ways only when both questions are asked often.
  6. Which object creates each connection? Ask who performs that action in the real world.
