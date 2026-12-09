/* COM106 Introduction to Databases. Notation: «inline code», ~~~ fenced code blocks, {{answer|alt}} blanks. */
window.COURSE = window.COURSE || { modules: [] };
window.COURSE.modules.push({
  id: 'db',
  code: 'COM106',
  name: 'Introduction to Databases',
  short: 'Databases',
  topics: [

/* ------------------------------------------------------------------ */
{
  id: 'db1', week: 1, title: 'Database basics',
  summary: 'Data vs information, why the file-based approach fails, what a DBMS gives you, and the three-level ANSI-SPARC architecture.',
  notes: `
## Data, information, knowledge, wisdom
- **Data** is a disorganised collection of facts, numbers, images, audio clips and so on.
- **Information** is related, organised data.
- **Knowledge** is extracted from related data.
- **Wisdom** is making decisions about future actions, based on knowledge, which is based on data.

## What is a database?
A **database** is a *shared collection of logically related data*, stored in an organised structure, which lets you interact with the data and extract useful information and knowledge.

"Logically related" means the data makes sense together because it describes one coherent system, entity or activity.

## How we got here
- **Manual filing systems**: documents in locked cabinets, perhaps across sites. Fine for small volumes or pure store-and-retrieve, but data is decentralised, duplicated and hard to summarise (e.g. the total salary bill across all departments).
- **File-based approach**: the first computerisation. Each application (e.g. payroll) worked on its own data files. Later, files were shared to reduce duplication.

## Problems with the file-based approach
- No data centralisation, so data is isolated and separated.
- Poor file design leads to **data duplication (redundancy)**.
- Updating many copies is inefficient and risks losing **data integrity**.
- **Data dependence**: dependent data should be updated together.
- Programs need to know the file storage structures (queries are not independent of the files).
- Incompatible file formats.
- Security only at file level, not data-item level.
- Limited structure, so only limited queries are possible.

## Key terms
- **Data integrity** = **consistency** (is duplicate data identical?) + **correctness** (is stored data accurate?). Maintained by a correct data model, validation on entry, protection from corruption or unauthorised access, and backup / recovery / transaction integrity.
- **Data dependency**: knowing the value of one piece of data is enough to tell you the value of another in the same table. Example: «Dept#» gives «DName» gives «Manager». The reverse is not necessarily true.

## The database approach and the DBMS
A database is **data-centred**, designed for the needs of the whole organisation, and shared among applications.

A **DBMS** (database management system) is software that manages a database: it allows **creation, manipulation (queries) and maintenance** of data and provides **controlled access** (security, integrity, recovery).

| DBMS | Notes |
|---|---|
| Microsoft Access | Single user, limited database size |
| Microsoft SQL Server | Multi-user, larger databases (used in the labs) |
| MySQL | Free, common as the database server for web apps |
| Oracle | Large-scale, multi-user, expensive, many facilities |

## Four main advantages of a database
1. **Data independence**: application programs are insulated from the data.
2. **Centralised data**: security and integrity can be maintained.
3. **Access flexibility**: a query language plus storage mechanisms.
4. **Data model**: reflects the real world (hierarchical, network, relational, object-oriented).

Other advantages: enforcement of standards, data sharing, economy of scale, increased productivity.

Disadvantages: **complexity**, **cost** (DBMS, conversion, maintenance), **higher impact of failure** (the downside of centralisation).

## DBMS facilities and functions
- Facilities: application programming language, report generator, **data dictionary** (stores data definitions), query language (SQL), screen/form editor.
- Functions: storage, retrieval and update; system catalogue; **transaction support** (concurrency control and recovery); user authorisation; network access; integrity; utilities (indexing, monitoring, import/export).

## ANSI-SPARC three-level architecture
| Level | Also called | What it holds |
|---|---|---|
| External | Views | What users and programs see: queries, reports |
| Conceptual | Database schema | One logical representation of all the data, e.g. linked tables |
| Internal | Physical | How data is stored and the access paths to it |

Each level is defined by a **schema**. The database schema is the blueprint of how the database is built.
- **Logical independence**: changes at one level (e.g. to applications or the logical design) do not necessarily force changes to the stored tables, and vice versa.
- **Physical independence**: changes to record storage do not necessarily require changes to the applications.

## Transactions
A **transaction** is one or more atomic, sequential operations that make up a single task. Operations fall into **CRUD**: Create, Read, Update, Delete.

ATM withdrawal: **Read** the balance, **Update** it (balance minus £20), **Create** a log record.

## Data models and NoSQL
Data models: hierarchical, network, **relational** (this module), object-oriented.

**NoSQL** ("Not only SQL"): document stores, key-value stores, graph databases (MongoDB, CouchDB, Neo4j). Useful when you need a flexible schema, huge volumes of unstructured data (big data), or when scaling matters more than consistency.

## Module facts worth knowing
- Assessment is **100% coursework**: Set Exercise **40%** (90 minutes, in your week 8 lab, w/c 9 November 2026) and Assignment **60%** (design document of 3 pages plus a 10 minute screencast, due **Friday 11 December 2026, 12 noon**).
- You pass with **40% aggregated** across both pieces. No written exam.
- Expect 200 hours of effort, of which about 140 to 152 are independent study (10 to 12 hours a week).
`,
  cards: [
    ['What is a database?', 'A shared collection of logically related data, stored in an organised structure, that lets you interact with the data and extract information and knowledge.'],
    ['Data → Information → Knowledge → Wisdom', 'Data: disorganised facts. Information: related data. Knowledge: extracted from related data. Wisdom: decisions based on knowledge.'],
    ['What is a DBMS?', 'Software that manages a database: creation, manipulation (queries) and maintenance of data, with controlled access (security, integrity, recovery).'],
    ['Two parts of data integrity', 'Consistency (duplicate data is identical) and correctness (stored data is accurate).'],
    ['Data dependency', 'Knowing the value of one piece of data uniquely tells you the value of another in the same table, e.g. Dept# → DName.'],
    ['Name four problems with the file-based approach', 'Any four of: no centralisation, duplication/redundancy, loss of integrity on update, data dependence, programs tied to file structures, incompatible formats, file-level security only, limited queries.'],
    ['Four main advantages of a database', 'Data independence, centralised data, access flexibility, a data model that reflects the real world.'],
    ['Three disadvantages of a DBMS', 'Complexity, cost, and higher impact of failure.'],
    ['ANSI-SPARC three levels', 'External (views), Conceptual (database schema), Internal (physical storage).'],
    ['Physical data independence', 'Changes to how records are stored do not necessarily require changes to the applications.'],
    ['What is a transaction?', 'One or more atomic, sequential operations that make up a single task.'],
    ['CRUD', 'Create, Read, Update, Delete: the four kinds of operation in a transaction.'],
    ['What is the data dictionary?', 'Part of the DBMS (system catalogue) that stores the definitions of all data objects, independently of the stored data.'],
    ['What does NoSQL stand for, and give 3 kinds', '"Not only SQL". Document stores, key-value stores, graph databases.'],
    ['COM106 assessment split', 'Set Exercise 40% (week 8 lab, 90 mins) + Assignment 60% (due Fri 11 Dec 2026, noon). Pass = 40% overall.'],
  ],
  mcq: [
    ['Which best defines a database?', ['Any file stored on a computer', 'A shared collection of logically related data in an organised structure', 'A spreadsheet with more than one sheet', 'A program that writes SQL'], 1, 'The lecture definition: a shared collection of logically related data, stored in an organised structure.'],
    ['Which of these is NOT a problem of the file-based approach?', ['Data duplication', 'Incompatible file formats', 'Data independence', 'Security only at file level'], 2, 'Data independence is an advantage of the database approach. File-based systems suffer from data dependence.'],
    ['Data integrity is concerned with…', ['Speed and size', 'Consistency and correctness', 'Cost and complexity', 'Tables and views'], 1, 'Consistency (are duplicates identical?) and correctness (is the data accurate?).'],
    ['In ANSI-SPARC, which level describes how data is physically stored?', ['External', 'Conceptual', 'Internal', 'Logical'], 2, 'The internal (physical) level defines storage and access paths.'],
    ['In ANSI-SPARC, which level holds user views, queries and reports?', ['External', 'Conceptual', 'Internal', 'Network'], 0, 'The external level is made of views.'],
    ['An ATM withdrawal reads the balance, updates it and logs the transaction. Which CRUD operation is the log?', ['Create', 'Read', 'Update', 'Delete'], 0, 'Writing a new log record is a Create.'],
    ['Which is a disadvantage of a DBMS?', ['Data sharing', 'Higher impact of failure', 'Enforcement of standards', 'Increased productivity'], 1, 'Centralisation means a failure affects everything.'],
    ['Which DBMS is used in the COM106 labs?', ['MySQL', 'Oracle', 'Microsoft SQL Server / Azure SQL', 'MongoDB'], 2, 'The labs use Microsoft SQL Server (or Azure SQL Database).'],
    ['A table has Dept#, DName and Manager. Knowing Dept# tells you DName, which tells you Manager. This is an example of…', ['A transaction', 'Data dependency', 'A view', 'Normal form'], 1, 'Knowing one value uniquely identifies another: a dependency.'],
    ['NoSQL databases are best suited to…', ['Small, fixed, highly consistent data', 'Flexible schemas and huge volumes of unstructured data', 'Only financial records', 'Replacing all relational databases'], 1, 'NoSQL suits flexible schemas, big data, and scale over consistency.'],
    ['To pass COM106 you need…', ['40% in each component', '40% aggregated over both components', '50% overall', 'To pass the exam'], 1, 'It is not necessary to pass each component separately; there is no exam.'],
  ],
  blanks: [
    'A database is a {{shared}} collection of logically related data.',
    'A DBMS provides {{controlled access}} to data: security, integrity and recovery.',
    'Data integrity covers {{consistency}} and {{correctness}}.',
    'The three ANSI-SPARC levels are external, {{conceptual}} and {{internal}}.',
    'The four transaction operations are known by the acronym {{CRUD}}.',
    'NoSQL stands for "{{Not only SQL}}".',
    'The part of the DBMS that stores definitions of all data objects is the {{data dictionary|system catalog|system catalogue}}.',
    'The COM106 assignment is worth {{60}}% and the set exercise is worth {{40}}%.',
  ],
  exercises: [
    {
      title: 'Spot the file-based problems',
      task: `A university keeps separate files: Student Accommodation, Student Registration, Payroll and Accommodation Staff. Joe Blogs is in Room D1 in one file, and Mary Smith is in flat 10 in one file but Room A1 in another. Pat is an "Inspector" in Payroll but a "Cleaner" in Accommodation Staff.

List the problems of the file-based approach this shows, and say how a database would fix each one.`,
      solution: `- **No data centralisation**: each department keeps its own files. A database stores the data once, centrally, and shares it.
- **Duplication / redundancy**: names and addresses appear in several files. A database stores each fact once.
- **Loss of integrity (inconsistency)**: Mary has two addresses and Pat has two positions. With one central copy there is nothing to disagree with.
- **Possible incompatible file formats** between departments. A DBMS gives one format and one query language.
- **Limited queries**: e.g. listing all staff and students in one building is hard across files. SQL can join tables.`
    },
    {
      title: 'Pass or fail?',
      task: `Work out the module mark (Set Exercise 40%, Assignment 60%) and say pass or fail:
1. Set Exercise 60%, Assignment 50%
2. Set Exercise 80%, Assignment 10%
3. Set Exercise 75%, Assignment 25%`,
      solution: `Module mark = 0.4 × SE + 0.6 × A.
1. 0.4×60 + 0.6×50 = 24 + 30 = **54%, pass**
2. 0.4×80 + 0.6×10 = 32 + 6 = **38%, fail**
3. 0.4×75 + 0.6×25 = 30 + 15 = **45%, pass**

Heads up: two rows of the table on the lecture slide (10% / 55% and 39% / 40%) don't match this 40/60 formula, so check those with the module team if it matters to you.`
    },
  ]
},

/* ------------------------------------------------------------------ */
{
  id: 'db2', week: 2, title: 'Relational model and keys',
  summary: 'Relations, attributes, tuples and domains. Super, candidate, primary, alternate, composite and foreign keys. Entity and referential integrity.',
  notes: `
## The relational model
Proposed by **E. F. Codd (1970)** and based on mathematical **set theory**. It shows data as two-dimensional tables (relations) and defines relational algebra operations on them. SQL (standardised by ANSI in 1986) is how we manipulate relational data.

## Terminology
| Relational | Common | File-based |
|---|---|---|
| Relation | Table | File |
| Attribute | Column | Field |
| Tuple | Row | Record |
| Domain | (data type) | Data type |

- **Relation**: a named table with attributes (columns) and tuples (rows).
- **Attribute**: a named column, defined on a domain.
- **Tuple**: a row; one value per attribute.
- **Domain**: the set of all allowable values for an attribute (not just those present now). In practice we use **data types** plus **integrity constraints** (e.g. age is «tinyint» and must be 0 to 99). To join two tables, the linking attributes must share a domain / data type.

## Properties of a relation
- Each relation has a distinct name; each attribute has a distinct name.
- Each cell holds a **single (atomic) value**.
- All values of an attribute come from the same domain.
- **No duplicate tuples**.
- The order of attributes and of tuples has **no significance**.

## Relation schema
The relation name followed by its attributes in brackets, e.g. «PATIENT (patient_no, pat_name, condition, doctor)». Primary keys are underlined; in this module foreign keys are marked with an asterisk, e.g. «EMP (emp_no, ename, dept_no*)».

## Keys
- **Super key**: any combination of attributes that uniquely identifies each row.
- **Candidate key (CK)**: a super key that is **minimal**: (1) unique identification and (2) no attribute can be removed without losing uniqueness.
- **Primary key (PK)**: the candidate key chosen as the table's identifier.
- **Alternate key**: any candidate key not chosen as the PK (e.g. «nat_ins_no» when «emp_no» is the PK).
- **Composite key**: a key made of two or more attributes.
- **Foreign key (FK)**: an attribute in one table that matches the PK of another table; it expresses a relationship.

Because no two tuples are identical, a key always exists (even if it has to be all the attributes together).

## Choosing a primary key
Ask which attribute has unique values, and if none does, which combination does. This needs real-world knowledge of the domains.
- «EMPLOYEE (emp_no, ename, salary)»: names and salaries can repeat, so the PK is «emp_no».
- «TAKES (student_no, module_code, exam_result)»: a student takes many modules and a module has many students, so the PK is the composite «(student_no, module_code)».
- Sometimes an artificial key (like a student B-code) replaces a long composite key.

## Integrity rules
1. **Entity integrity**: no attribute of a primary key may be **NULL**.
2. **Referential integrity**: every FK value must either **match a PK value** in the referenced table or be **wholly NULL**.

**NULL** means unknown or not applicable. It is not zero and not spaces; it is the absence of a value.

Example: in «EMP (emp_no, ename, dept_no*)» and «DEPT (dept_no, dname)» you cannot give an employee department C unless C exists in DEPT. A NULL dept_no means "not yet assigned".

## What happens on delete?
If you delete a DEPT row that EMP rows still reference, SQL Server by default raises an error. The FK constraint can specify:
| Option | Effect |
|---|---|
| NO ACTION | Default. Error raised, nothing deleted |
| CASCADE | Matching rows in the referencing table are deleted too |
| SET NULL | The FK values are set to NULL |
| SET DEFAULT | The FK values are set to their default |
`,
  cards: [
    ['Who proposed the relational model, and when?', 'E. F. Codd, 1970. It is based on mathematical set theory.'],
    ['Relation / attribute / tuple in everyday words', 'Table / column / row (file / field / record in file-based terms).'],
    ['What is a domain?', 'The set of all allowable values for an attribute. In practice: a data type plus integrity constraints.'],
    ['Super key', 'Any combination of attributes that uniquely identifies every row.'],
    ['Candidate key', 'A minimal super key: unique, and no attribute can be removed without losing uniqueness.'],
    ['Primary key', 'The candidate key chosen as the unique identifier of the table.'],
    ['Alternate key', 'A candidate key that was not chosen as the primary key.'],
    ['Composite key', 'A key made of two or more attributes.'],
    ['Foreign key', 'An attribute in one table that matches the primary key of another table, used to express a relationship.'],
    ['Entity integrity rule', 'No attribute that is part of a primary key can be NULL.'],
    ['Referential integrity rule', 'Every foreign key value must match an existing primary key value, or be wholly NULL.'],
    ['What is NULL?', 'The absence of a value: unknown or not applicable. Not zero, not spaces.'],
    ['Default ON DELETE behaviour in SQL Server', 'NO ACTION: an error is raised and nothing is deleted.'],
    ['ON DELETE CASCADE', 'Deleting a parent row also deletes the rows that reference it.'],
    ['Six properties of a relation', 'Distinct relation name; distinct attribute names; atomic cell values; values from one domain per attribute; no duplicate tuples; order of attributes and tuples is insignificant.'],
  ],
  mcq: [
    ['In relational terms, a row is called a…', ['Domain', 'Tuple', 'Attribute', 'Relation'], 1, 'Row = tuple = record.'],
    ['Which is NOT a property of a relation?', ['Each cell holds one atomic value', 'Tuples must be stored in key order', 'No duplicate tuples', 'Each attribute has a distinct name'], 1, 'Tuple order has no significance.'],
    ['TAKES (student_no, module_code, exam_result). What is the primary key?', ['student_no', 'module_code', 'student_no + module_code', 'exam_result'], 2, 'A student takes many modules and a module has many students, so only the combination is unique.'],
    ['EMP (emp_no, nat_ins_no, ename). emp_no is the PK. nat_ins_no is…', ['A foreign key', 'An alternate key', 'A composite key', 'A super key only'], 1, 'It is a candidate key that was not chosen: an alternate key.'],
    ['Which rule says a primary key cannot be NULL?', ['Referential integrity', 'Entity integrity', 'Domain integrity', 'First normal form'], 1, 'Entity integrity.'],
    ['A foreign key value may be…', ['Any value at all', 'Only a value that exists as a PK in the referenced table, or NULL', 'Never NULL', 'Only a number'], 1, 'That is the referential integrity rule.'],
    ['You delete DEPT row B, but EMP rows have dept_no B. With the SQL Server default, what happens?', ['The EMP rows are deleted', 'The EMP dept_no values become NULL', 'An error is raised and nothing is deleted', 'Department B is renamed'], 2, 'NO ACTION is the default.'],
    ['Which ON DELETE option removes the referencing rows automatically?', ['NO ACTION', 'SET NULL', 'CASCADE', 'SET DEFAULT'], 2, 'CASCADE deletes the child rows.'],
    ['A candidate key must be unique and…', ['Numeric', 'Minimal', 'Composite', 'A foreign key'], 1, 'Minimality: no attribute can be dropped without losing uniqueness.'],
    ['In this module, how are foreign keys marked in a schema?', ['Underlined', 'In bold', 'With an asterisk *', 'In capitals'], 2, 'PKs are underlined; FKs get an asterisk.'],
    ['NULL is the same as…', ['Zero', 'An empty string', 'Nothing: it is the absence of a value', 'A space'], 2, 'NULL means unknown or not applicable.'],
  ],
  blanks: [
    'In relational terms a table is a {{relation}}, a column is an {{attribute}} and a row is a {{tuple}}.',
    'The set of allowable values for an attribute is its {{domain}}.',
    'A {{candidate}} key is a minimal super key.',
    'A key made of two or more attributes is a {{composite}} key.',
    'The {{entity}} integrity rule says no part of a primary key may be NULL.',
    'A foreign key must match an existing primary key value or be wholly {{NULL}}.',
    'In SQL Server the default ON DELETE action is {{NO ACTION}}.',
    'The relational model was proposed by {{Codd}} in {{1970}}.',
  ],
  exercises: [
    {
      title: 'Find the keys',
      task: `For each relation, list the candidate keys, choose a primary key and name any alternate keys. State your assumptions.
1. «STUDENT (student_no, email, name, dob)»
2. «ENROLMENT (student_no, module_code, year, grade)»
3. «CAR (reg_no, vin, make, model, colour)»`,
      solution: `1. CKs: «student_no», «email» (assuming every student has a unique email). PK «student_no»; alternate key «email».
2. A student may retake a module in another year, so the CK is «(student_no, module_code, year)». PK is that composite. No alternate key.
3. CKs: «reg_no», «vin» (both unique to a vehicle). PK «reg_no» (familiar, short); alternate key «vin».`
    },
    {
      title: 'Referential integrity in practice',
      task: `«EMP (emp_no, ename, dept_no*)» holds (1, Smith, A), (2, Jones, A), (3, White, B), (4, Brown, B). «DEPT (dept_no, dname)» holds (A, Sales), (B, Admin).

Which of these are allowed with the default constraint?
1. Insert employee (5, Green, C)
2. Insert employee (6, Black, NULL)
3. Delete department A
4. Insert department (C, Finance), then insert (5, Green, C)`,
      solution: `1. **Rejected**: department C does not exist.
2. **Allowed**: a NULL FK means "not yet assigned".
3. **Rejected**: Smith and Jones reference A (NO ACTION).
4. **Allowed**: once C exists in DEPT, Green can reference it.`
    },
  ]
},

/* ------------------------------------------------------------------ */
{
  id: 'db3', week: 2, title: 'Entity-relationship modelling',
  summary: 'Entities, attributes and relationships. Cardinality, participation and multiplicity. Weak entities, fan traps and chasm traps.',
  notes: `
## Where ER modelling fits
| Stage | Task | Result |
|---|---|---|
| Data investigation | Find out the nature and use of the data | Outline data dictionary |
| Data modelling | Shape real-world facts into concepts | Conceptual model (ER diagram) |
| Conceptual design | Map to a specific data model | Relational schema |
| Implementation | Build the physical database | Internal schema and database |
| Security, monitoring, tuning | Secure, monitor and reorganise | Optimised, secure database |

The design process: **(1)** draw an ER diagram, **(2)** map it to a relational schema, **(3)** check each table is in **3NF** (normalisation). ER modelling is **top-down**; normalisation is **bottom-up**.

Keep the model relevant and limited to the application: a hospital billing database does not need allergies.

## Entities
An **entity type** is a group of objects with the same properties that the enterprise sees as important, uniquely identifiable, and described by more than one attribute. An **entity occurrence** is one instance.

Entities are usually **nouns**: people (staff, patients), objects (vehicles), organisations (suppliers), classes of thing (films, species) and events (exams, sales). Not every noun is an entity: skip it if there is only one instance, a fixed set (days of the week), or nobody cares about the instances.

By convention entity names are **singular** and in capitals: «MODULE», not «MODULES».

## Attributes
- **Simple**: one component (name, cost).
- **Composite**: several components (date = day/month/year).
- **Multi-valued**: several values (phone numbers).
- **Derived**: calculable from others (total cost = quantity × unit cost).
- The **identifier** (one attribute or a combination) becomes the primary key.
- Relationships can have attributes too, e.g. the «result» of a competitor in an event.

Do not put two or more attributes describing *another* entity in a table (team manager's name is fine in COUNTRY; adding the manager's mobile too suggests a TEAM_MANAGER entity).

## Relationships
A **relationship** is a meaningful association between entities, usually a **verb** ("DEPARTMENT Employs EMPLOYEE"). In Chen notation entities are **rectangles** and relationships are **diamonds**.

- **Degree**: number of entity types taking part (unary/recursive, binary, ternary).
- **Cardinality ratio**: 1:1, 1:N, N:1 or M:N. Always check **both directions**.
- **Participation**: **full** (mandatory, every instance takes part, shown by a **double line**) or **partial** (optional, **single line**). Assume full unless the scenario says otherwise.

### Reading cardinality
- 1:1: every lecturer teaches at most one module AND every module is taught by at most one lecturer.
- 1:N: a lecturer may teach many modules, but each module has one lecturer.
- M:N: lecturers teach many modules AND modules have many lecturers.

### Time changes cardinality
If DEPARTMENT Employs EMPLOYEE records only the **current** situation it is 1:N. If it records **history** (all past departments), it becomes M:N.

## Multiplicity (min, max)
Cardinality and participation together are called **multiplicity**:
| Notation | Meaning |
|---|---|
| (0,1) | zero or one |
| (1,1) | exactly one |
| (0,*) | zero or many |
| (1,*) | one or many |
| (3,8) | at least 3, at most 8 |

A minimum of 0 means partial participation; a minimum of 1 means full.

## Strong and weak entities
A **weak entity** is existence-dependent on another entity (NEXT_OF_KIN only exists if the PATIENT does). A **strong entity** is not. Most entities are strong.

## Connection traps
- **Fan trap**: two 1:N relationships fan out from a central entity, so the path between two related entities is ambiguous. DIVISION has DEPARTMENTs and DIVISION has EMPLOYEEs: which department is employee B in? Fix it by restructuring so the direct link exists (DIVISION has DEPARTMENT, DEPARTMENT employs EMPLOYEE).
- **Chasm trap**: the indirect path includes **partial participation**, so some related occurrences have no connection at all. BRANCH has STAFF who oversee ACCOUNTs, but an account with no staff member cannot be traced to a branch. Fix it by adding the missing direct relationship (BRANCH Holds ACCOUNT).

## Notation
COM106 uses **Chen** notation. Connolly and Begg use **UML**, and you will also see **Crow's foot**.

## Steps to draw an ER diagram
1. Identify entity types (nouns), their attributes and identifiers.
2. Identify relationships (verbs) and any relationship attributes.
3. Decide the cardinality ratio of each relationship.
4. Decide the participation of each entity in each relationship.
5. Combine everything into the diagram.

## Special cases from the labs
- **Two relationships between the same entities** (FLIGHT Departs_from AIRPORT and Arrives_at AIRPORT) each need their own named diamond.
- **Recursive (unary)** relationship: EMPLOYEE Supervises EMPLOYEE. Label both ends with roles (supervisor, supervisee). It maps to an FK in EMPLOYEE that refers to EMPLOYEE's own PK.
- An attribute that depends on two entities at once (quantity of a product on an order) belongs to the **relationship**, and becomes a column in the link table.
- An **associative entity** such as RENTAL records the details of an event that belong to no single other entity.
`,
  cards: [
    ['Entity type', 'A group of objects with the same properties that the enterprise sees as important, uniquely identifiable, and described by more than one attribute.'],
    ['Entity vs entity occurrence', 'The entity type is the category (STUDENT); an occurrence is one instance (Joe Blogs).'],
    ['Chen notation shapes', 'Entity = rectangle; relationship = diamond; full participation = double line; partial = single line.'],
    ['Composite attribute', 'An attribute made of several components, e.g. date = day/month/year.'],
    ['Derived attribute', 'A value that can be calculated from other attributes, e.g. total cost = quantity × unit cost.'],
    ['Multi-valued attribute', 'An attribute that can hold several values, e.g. phone numbers.'],
    ['Degree of a relationship', 'The number of entity types taking part: unary, binary, ternary…'],
    ['Cardinality ratio', 'The type of relationship between entities: 1:1, 1:N, N:1 or M:N. Check it in both directions.'],
    ['Full vs partial participation', 'Full: every instance must take part (double line). Partial: some instances may not (single line).'],
    ['What does (0,*) mean?', 'Zero or many: partial participation, many maximum.'],
    ['Weak entity', 'An entity that is existence-dependent on another entity, e.g. NEXT_OF_KIN depends on PATIENT.'],
    ['Fan trap', 'Two 1:N relationships fan out from a central entity, making the path between two related entities ambiguous. Fix by restructuring.'],
    ['Chasm trap', 'The indirect path between related entities includes partial participation, so some occurrences cannot be connected. Fix by adding the direct relationship.'],
    ['How can time change cardinality?', 'Current situation only → 1:N (employee in one department). Historic → M:N (all departments ever).'],
    ['Recursive relationship', 'An entity related to itself (EMPLOYEE Supervises EMPLOYEE). Label each end with a role.'],
    ['Top-down vs bottom-up design', 'ER modelling is top-down (generalisation of entities and relationships). Normalisation is bottom-up.'],
  ],
  mcq: [
    ['In Chen notation a relationship is drawn as a…', ['Rectangle', 'Oval', 'Diamond', 'Double rectangle'], 2, 'Entities are rectangles; relationships are diamonds.'],
    ['Each competitor is sent by one country; a country sends many competitors. COUNTRY Sends COMPETITOR is…', ['1:1', '1:N', 'M:N', 'N:1 from COUNTRY to COMPETITOR'], 1, 'One country, many competitors.'],
    ['Competitors compete in many events and events have many competitors. This is…', ['1:1', '1:N', 'M:N', 'Unary'], 2, 'Many in both directions.'],
    ['Full participation on an ER diagram is shown with…', ['A dashed line', 'A double line', 'An arrow', 'A circle'], 1, 'Double line = full; single line = partial.'],
    ['If no evidence is given, the default participation to assume is…', ['Partial', 'Full', 'None', 'Recursive'], 1, 'The lecture says assume FULL unless told otherwise.'],
    ['A project uses at least one part, possibly many. The multiplicity of PROJECT in Used_in is…', ['(0,1)', '(1,1)', '(0,*)', '(1,*)'], 3, 'Minimum 1, maximum many.'],
    ['NEXT_OF_KIN is only recorded if a PATIENT is recorded. NEXT_OF_KIN is a…', ['Strong entity', 'Weak entity', 'Derived attribute', 'Link table'], 1, 'It is existence-dependent on PATIENT.'],
    ['A path between two entities passes through partial participation, so some links are lost. This is a…', ['Fan trap', 'Chasm trap', 'Transitive dependency', 'Deletion anomaly'], 1, 'Chasm trap: there is a gap in the path.'],
    ['Two 1:N relationships fan out from DIVISION to DEPARTMENT and EMPLOYEE, so you cannot tell which department an employee is in. This is a…', ['Fan trap', 'Chasm trap', 'Weak entity', 'Composite key'], 0, 'Fan trap: an ambiguous path.'],
    ['DEPARTMENT Employs EMPLOYEE must record every department an employee has ever worked in. The cardinality is…', ['1:1', '1:N', 'M:N', 'Unary'], 2, 'Historic data turns 1:N into M:N.'],
    ['Which is the best name for an entity type?', ['STUDENTS', 'Student_records', 'STUDENT', 'enrols'], 2, 'Singular nouns in capitals; verbs name relationships.'],
    ['Quantity of each product on an order depends on both ORDER and PRODUCT. Where does it belong?', ['In ORDER', 'In PRODUCT', 'On the Contains relationship (link table)', 'Nowhere, it is derived'], 2, 'An attribute of the M:N relationship, which becomes a link-table column.'],
  ],
  blanks: [
    'Entities are usually {{nouns}} and relationships are usually {{verbs}} in the scenario description.',
    'The number of entity types in a relationship is its {{degree}}.',
    'Cardinality ratio and participation together are called {{multiplicity}}.',
    'A {{weak}} entity is existence-dependent on another entity.',
    'A {{chasm}} trap happens when the connecting path includes partial participation.',
    'A {{fan}} trap happens when two 1:N relationships fan out from a central entity.',
    'COM106 uses {{Chen}} notation for ER diagrams.',
    'ER modelling is a {{top-down}} approach, and normalisation is {{bottom-up}}.',
  ],
  exercises: [
    {
      title: 'Hospital ER model (Lab 4, scenario 3)',
      task: `A hospital has wards, each with patients. A consultant is in charge of only one ward and a ward has only one consultant (observation wards have none). Patients can undergo several operations; some consultants perform operations, and each operation is performed by one consultant. Nurses are allocated to just one ward (unless on a training course).

Identify the entities, relationships, cardinalities and participation constraints.`,
      solution: `**Entities**: WARD, PATIENT, CONSULTANT, NURSE, OPERATION.

**Relationships**
- WARD Contains PATIENT **1:N**. PATIENT full, WARD full (assume every ward has patients).
- CONSULTANT In_charge_of WARD **1:1**. CONSULTANT full, WARD **partial** (observation wards have none).
- PATIENT Undergoes OPERATION **1:N**. OPERATION full, PATIENT partial (not every patient has surgery).
- CONSULTANT Performs OPERATION **1:N**. OPERATION full, CONSULTANT **partial** ("some consultants perform operations").
- WARD Staffed_by NURSE **1:N**. NURSE **partial** (nurses on training courses have no ward), WARD full.

**Mapped schema** (from the lab solution): «WARD (ward_number, ward_name, number_of_beds)», «PATIENT (patient_number, p_name, p_address, ward_number*)», «CONSULTANT (consultant_code, c_name, c_phone_number, ward_number*)», «NURSE (staff_number, s_name, s_grade, ward_number*)», «OPERATION (operation_number, op_type, op_date, patient_number*, consultant_code*)».`
    },
    {
      title: 'Online retail (Lab 3, scenario 6)',
      task: `A customer can place many orders; each order is placed by one customer. An order contains many products and a product appears on many orders, with a quantity for each. Each order is settled by exactly one payment. Each product has one supplier; a supplier supplies many products.

Give the relationships with cardinality and participation.`,
      solution: `- CUSTOMER Places ORDER **1:N**. ORDER full; CUSTOMER partial (may not have ordered yet).
- ORDER Contains PRODUCT **M:N**, with **quantity** as a relationship attribute. ORDER full; PRODUCT partial.
- ORDER Paid_by PAYMENT **1:1**, both full.
- SUPPLIER Supplies PRODUCT **1:N**. PRODUCT full; SUPPLIER partial.`
    },
    {
      title: 'Fix the trap',
      task: `BRANCH Has STAFF (1:N) and STAFF Oversees ACCOUNT (1:N). Not every account is overseen by a member of staff. Which trap is this, why is it a problem, and how do you fix it?`,
      solution: `It is a **chasm trap**. ACCOUNT participates **partially** in Oversees, so an account with no staff member has no path to a branch, and you cannot answer "which branch holds account A4?". Fix it by adding the direct relationship **BRANCH Holds ACCOUNT (1:N)**.`
    },
  ]
},

/* ------------------------------------------------------------------ */
{
  id: 'db4', week: 3, title: 'Mapping to the relational model',
  summary: 'Turning an ER diagram into linked tables: key copying, link tables, and the 1:1, 1:N and M:N mapping rules.',
  notes: `
## Three steps
1. **Create a relation for each entity type.** The entity identifier becomes the primary key.
2. **Link the tables using the mapping rules**: either copy primary keys into other tables as foreign keys, or create link tables (relationship relations).
3. **Complete the relations**: remove derived attributes, add "active attributes" to link tables, remove unnecessary tables.

## Two ways to link tables
| | Key copying | Link table |
|---|---|---|
| How | Copy (post) a PK into another table as an FK | New table whose PK combines both PKs |
| Extra tables | None, so no extra join overhead | One more table and join |
| M:N? | Not possible | Required |
| NULLs | May create NULL FKs when participation is partial | Reduces NULLs |

Where possible, reduce NULLs by design.

## The mapping rules
- **1:1**: copy the PK of **either** table into the other as an FK, **but not both**. The FK must hold **unique** values.
- **1:N**: copy the PK of the **"1" side** into the **"N" side** as an FK. The FK will (and should) contain duplicates.
- **M:N**: create a **link table** named after the relationship, whose PK is the **composite** of both PKs. Add any active attributes. (An artificial «id» PK is an alternative.)

### Examples
~~~
DEPARTMENT Employs EMPLOYEE (1:N)
  DEPARTMENT (dno, dname)
  EMPLOYEE   (eno, ename, salary, dno*)

WARD Contains PATIENT (1:N)
  WARD    (wardnum, wname)
  PATIENT (patnum, pname, wardnum*)

EMPLOYEE Assigned CAR (1:1)
  EMPLOYEE (enum, ename)
  CAR      (regnum, make, model, enum*)   -- enum must be unique

SUPPLIER Ships PART (M:N)
  SUPPLIER (sno, supp_name)
  PART     (pno, part_name)
  SHIPS    (sno*, pno*, quantity)         -- PK is (sno, pno)
~~~

In SHIPS, «sno» and «pno» both repeat. Effectively SUPPLIER to SHIPS is 1:N and PART to SHIPS is 1:N.

If CAR only ever held «regnum», you could drop the CAR entity and keep «regnum» as an attribute of EMPLOYEE.

## Completing the relations
- **Remove derived attributes**: total cost, pension contribution and so on are calculated in queries and reports.
- **Add active attributes** to link tables: usually amounts or dates, e.g. «mark» in «SITS (student_num*, exam_code*, mark)», or «role» and «duration» in «WORKS (eno*, pno*, role, duration)».
- **Remove unnecessary tables**: in «EMPLOYEE (eno, ename)», «AWARDED (eno*, qual*)», «QUALIFICATION (qual)», QUALIFICATION adds nothing because «qual» is already in AWARDED, so drop it.

## The projemp schema used in the labs
~~~
DEPT  (dno, dname, location)
EMP   (eno, ename, salary, age, supno, dno*)
WORKS (eno*, pno*, role, duration)
PROJ  (pno, pname, ptype, budget)
~~~
`,
  cards: [
    ['Three steps of mapping to the relational model', '1. A table per entity (identifier → PK). 2. Link tables with the mapping rules. 3. Complete the relations.'],
    ['1:1 mapping rule', 'Copy the PK of either table into the other as an FK (not both). The FK must be unique.'],
    ['1:N mapping rule', 'Copy the PK from the "1" table into the "N" table as an FK.'],
    ['M:N mapping rule', 'Create a link table whose PK is the composite of both PKs, plus any active attributes.'],
    ['Key copying vs link table: which is needed for M:N?', 'A link table. Key copying cannot express M:N.'],
    ['Advantage of key copying', 'No extra tables, so no extra join overhead.'],
    ['Advantage of a link table for some 1:1 / 1:N relationships', 'Fewer NULL foreign keys when participation is partial.'],
    ['What is an active attribute?', 'An attribute of a relationship, usually an amount or date (mark, quantity, role), stored in the link table.'],
    ['Why remove derived attributes?', 'They can be calculated in queries and reports, so storing them wastes space and risks inconsistency.'],
    ['When is a table unnecessary?', 'When all its attributes appear in another table and it links to nothing else, e.g. QUALIFICATION (qual) alongside AWARDED (eno*, qual*).'],
    ['In a 1:N mapping, should the FK hold duplicates?', 'Yes: many rows on the N side share the same FK value. In a 1:1 mapping the FK must be unique.'],
    ['projemp schema', 'DEPT (dno, dname, location); EMP (eno, ename, salary, age, supno, dno*); WORKS (eno*, pno*, role, duration); PROJ (pno, pname, ptype, budget).'],
  ],
  mcq: [
    ['WARD Contains PATIENT is 1:N. Where does the foreign key go?', ['wardnum in PATIENT', 'patnum in WARD', 'Both', 'A new link table'], 0, 'Copy the PK of the "1" side into the "N" side.'],
    ['STUDENT Sits EXAM is M:N. The correct mapping is…', ['Put exam_code in STUDENT', 'Put student_num in EXAM', 'Create SITS (student_num*, exam_code*, mark)', 'Merge STUDENT and EXAM'], 2, 'M:N always needs a link table with a composite PK.'],
    ['For a 1:1 relationship, the copied foreign key must…', ['Allow duplicates', 'Be unique', 'Be part of a composite key', 'Be copied in both directions'], 1, 'A 1:1 is a special 1:N where the FK holds unique values.'],
    ['Which is a disadvantage of using a link table?', ['It cannot hold M:N', 'It adds an extra join', 'It creates more NULLs', 'It breaks referential integrity'], 1, 'An extra table means extra join overhead.'],
    ['"mark" in SITS (student_num*, exam_code*, mark) is called…', ['A derived attribute', 'An active attribute', 'A super key', 'A weak entity'], 1, 'Active attributes are usually amounts or dates on a relationship.'],
    ['Total_cost = unit_cost × quantity should be…', ['Stored in every table', 'Removed as a derived attribute', 'Made the primary key', 'Put in a link table'], 1, 'Derived attributes are calculated, not stored.'],
    ['In SHIPS (sno*, pno*, quantity), what is the primary key?', ['sno', 'pno', '(sno, pno)', 'quantity'], 2, 'The composite of both copied PKs.'],
    ['EMPLOYEE (eno, ename), AWARDED (eno*, qual*), QUALIFICATION (qual). Which table can be removed?', ['EMPLOYEE', 'AWARDED', 'QUALIFICATION', 'None'], 2, 'QUALIFICATION only holds qual, which AWARDED already has.'],
    ['In the 1:1 mapping, if the FK is copied in both directions…', ['That is the correct rule', 'It is wrong: copy in one direction only', 'It becomes M:N', 'It is required for full participation'], 1, 'Either direction, but not both.'],
  ],
  blanks: [
    'In a 1:N relationship, copy the primary key from the {{1|one}} side to the {{N|many}} side as a foreign key.',
    'An M:N relationship is mapped by creating a {{link}} table.',
    'The primary key of a link table is usually a {{composite}} of the two copied keys.',
    'Key copying adds no extra tables, so there is no extra {{join}} overhead.',
    'When completing relations you remove {{derived}} attributes and add {{active}} attributes.',
    'For a 1:1 relationship the foreign key must hold {{unique}} values.',
  ],
  exercises: [
    {
      title: 'Map the Olympic Games model',
      task: `Entities: COUNTRY (country_code, country_name, continent, number_of_competitors, team_manager), COMPETITOR (competitor_code, competitor_name, gender, age, c_sport), EVENT (event_code, event_name, event_type, start_date, end_date, olympic_record), VENUE (venue_code, venue_name, venue_type, seating_capacity, location).

Relationships: COUNTRY Sends COMPETITOR (1:N), COMPETITOR Competes EVENT (M:N, with result, performance, medal_won), VENUE Holds EVENT (1:N).

Write the final linked relational schema.`,
      solution: `~~~
COUNTRY    (country_code, country_name, continent, number_of_competitors, team_manager)
COMPETITOR (competitor_code, competitor_name, gender, age, c_sport, country_code*)
COMPETES   (competitor_code*, event_code*, result, performance, medal_won)
EVENT      (event_code, event_name, event_type, start_date, end_date, olympic_record, venue_code*)
VENUE      (venue_code, venue_name, venue_type, seating_capacity, location)
~~~
- Sends 1:N: «country_code» copied into COMPETITOR.
- Competes M:N: link table COMPETES with composite PK and the active attributes.
- Holds 1:N: «venue_code» copied into EVENT.

Note: «number_of_competitors» could be derived by counting competitors, so you could argue to remove it.`
    },
    {
      title: 'Map the travel company',
      task: `STAFF Services CUSTOMER (M:N, with enquiry type and enquiry date). STAFF Creates BOOKING (1:N). CUSTOMER Makes BOOKING (1:N). BOOKING Is_for HOL_TYPE (N:1). HOL_TYPE Goes_to DESTINATION (1:1, some destinations have no holiday type).

Write the schema. Attributes: STAFF (staff_number, staff_name, grade, salary), CUSTOMER (cust_number, cust_name, cust_address, cust_phone_number), BOOKING (booking_number, booking_date), HOL_TYPE (holiday_code, description, hotel_name, duration), DESTINATION (destination_name, country, inoc_code).`,
      solution: `~~~
CUSTOMER    (cust_number, cust_name, cust_address, cust_phone_number)
SERVICES    (cust_number*, staff_number*, enquiry_type, enquiry_date)
STAFF       (staff_number, staff_name, grade, salary)
BOOKING     (booking_number, booking_date, cust_number*, staff_number*, holiday_code*)
HOL_TYPE    (holiday_code, description, hotel_name, duration, destination_name*)
DESTINATION (destination_name, country, inoc_code)
~~~
For the 1:1, the FK goes in HOL_TYPE because every holiday type has a destination but some destinations have no holiday type, so putting it in DESTINATION would create NULLs.`
    },
  ]
},

/* ------------------------------------------------------------------ */
{
  id: 'db5', week: 4, title: 'Normalisation',
  summary: 'UNF to 1NF, 2NF and 3NF. Update anomalies, functional, partial and transitive dependencies, and non-loss decomposition.',
  notes: `
## What and why
**Normalisation** organises data in a relational database to **reduce redundancy and improve integrity**, by decomposing large tables into smaller, well-structured ones linked by keys.

Desirable properties: the minimal number of attributes; closely related attributes (functional dependencies) in the same table; minimal redundancy, so each attribute appears once except foreign keys.

It can be a bottom-up design technique on its own, but in big systems it is used to **validate** the schema produced by ER modelling and mapping. For implementation a database should be at least in **3NF**.

## UNF and 1NF
- A **repeating group** is a column (or set of columns) that stores several values for one entity, e.g. «paper_list = Times, Telegraph».
- A table with repeating groups is in **Unnormalised Form (UNF)**. Schemas show repeating groups in braces: «PET (pet_id, pet_name, …, {visitdate, procedure_no, procedure_name})».
- **1NF**: a flat table where each cell holds exactly one value, each column has a unique name, each row is unique (usually via a PK) and there are **no repeating groups**.

## Update anomalies (why 1NF is not enough)
«STAFFBORROWER (sno, name, dept, grade, salary, bno, date_out)»
- **Modification anomaly**: Smith changes grade, so every row for Smith must change, and one might be missed.
- **Insertion anomaly**: a new grade 2.8 earning £27,491 cannot be recorded until someone is on it, because the PK would be NULL (breaking entity integrity).
- **Deletion anomaly**: when Smith returns all her books, deleting her loan rows deletes all trace of Smith.

The fix is a **non-loss decomposition (NLD)**: split the table into projections that can be joined back to give exactly the original, no more and no less.

## Functional dependency
Y is **functionally dependent** on X (written **X → Y**, "X determines Y") if each X value is associated with exactly one Y value. X is the **determinant**, a potential PK of its own table. FDs come from the meaning of the data, not from one sample. The reverse does not follow: X → Y does not mean Y → X.

## 2NF: remove partial dependencies
A **partial dependency** is a non-key attribute that depends on only **part** of a composite PK.

«TAKES (Studentnum, StudentName, ModuleCode, ModuleName, ExamResult)», PK (Studentnum, ModuleCode):
~~~
Studentnum, ModuleCode -> ExamResult     (full)
Studentnum             -> StudentName    (partial)
ModuleCode             -> ModuleName     (partial)
~~~
Decompose so every determinant becomes a PK in its own table:
~~~
STUDENT (Studentnum, StudentName)
MODULE  (ModuleCode, ModuleName)
RESULT  (Studentnum*, ModuleCode*, ExamResult)
~~~
**2NF**: in 1NF and every non-key attribute is **fully** dependent on the whole PK. If the PK is a single attribute, a 1NF table is automatically in 2NF (move straight to checking 3NF).

## 3NF: remove transitive dependencies
If X → Y and Y → Z (and Y does not determine X), then X → Z is a **transitive dependency**. It shows up as a dependency **between non-key attributes**.

«EMP (empno, ename, salary, deptnum, dname)»: «deptnum → dname», so «empno → dname» is transitive. Split into «EMP (empno, ename, salary, deptnum*)» and «DEPT (deptnum, dname)».

**3NF**: in 2NF and every non-key attribute is non-transitively, fully dependent on the PK. A 2NF table with zero or one non-key attribute is already in 3NF.

A memory aid: every non-key attribute depends on **the key, the whole key, and nothing but the key**.

## Dependency diagrams
Draw the PK on the left in a box, arrows to the attributes it determines. Partial dependencies come from one part of a composite key; transitive ones are shown with a **dashed** arrow. Only draw them for a table that breaks a normal form, and the decomposition must match the arrows.

## Worked example: order form
~~~
UNF  ORDERFORM (orderno, orderdate, deldate, custno, custname, custphone,
                {partno, pname, unitcost, quantity})
1NF  ORDER       (orderno, orderdate, deldate, custno, custname, custphone)
     ORDEREDPART (orderno*, partno, pname, unitcost, quantity)
2NF  partno -> pname, unitcost is partial, so:
     PART          (partno, pname, unitcost)
     ORDEREDPART_1 (orderno*, partno*, quantity)
3NF  custno -> custname, custphone is transitive in ORDER, so:
     ORDER    (orderno, orderdate, deldate, custno*)
     CUSTOMER (custno, custname, custphone)
~~~
Final 3NF schema: ORDER, CUSTOMER, PART, ORDEREDPART_1.

## Denormalisation
Normalisation ignores efficiency. If a table is rarely updated but often read, you might leave it in 2NF to avoid join overhead (e.g. «EMPLOYEE (empno, address, postcode)»). Beyond 3NF there are BCNF, 4NF, 5NF and 6NF, which are outside this module.

## The usual design process
1. Draw the ER diagram.
2. Map it to a linked relational schema.
3. Check each table is in 3NF; decompose if not, or justify leaving it in 2NF for performance.
`,
  cards: [
    ['What is normalisation?', 'A process of organising data in a relational database to reduce redundancy and improve data integrity, by decomposing tables.'],
    ['Repeating group', 'A column or set of columns storing several values for one entity, e.g. a comma-separated list of papers.'],
    ['UNF', 'Unnormalised form: the table contains one or more repeating groups.'],
    ['1NF', 'No repeating groups: each cell holds exactly one value and each row is unique.'],
    ['2NF', 'In 1NF and no partial dependencies: every non-key attribute depends on the whole primary key.'],
    ['3NF', 'In 2NF and no transitive dependencies: no non-key attribute depends on another non-key attribute.'],
    ['Three update anomalies', 'Insertion, deletion and modification anomalies.'],
    ['Non-loss decomposition', 'Splitting a table into projections that can be joined back to give exactly the original table, no more and no less.'],
    ['Functional dependency X → Y', 'Each value of X is associated with exactly one value of Y. X is the determinant.'],
    ['Partial dependency', 'A non-key attribute that depends on only part of a composite primary key.'],
    ['Transitive dependency', 'X → Y and Y → Z, so X → Z indirectly, where Y is a non-key attribute.'],
    ['When can you skip the 2NF check?', 'When the primary key is a single attribute: there can be no partial dependency.'],
    ['A 2NF table with one non-key attribute is in…', '3NF, because a transitive dependency needs at least two non-key attributes.'],
    ['Denormalisation', 'Deliberately leaving a table in a lower normal form (e.g. 2NF) for performance, when it is rarely updated but often read.'],
    ['"The key, the whole key and nothing but the key"', 'Memory aid: 1NF has a key; 2NF depends on the whole key; 3NF depends on nothing but the key.'],
  ],
  mcq: [
    ['A table where one cell holds "Times, Telegraph" is in…', ['UNF', '1NF', '2NF', '3NF'], 0, 'A list in a cell is a repeating group: unnormalised form.'],
    ['Smith changes grade and three of her four rows are updated. This is a…', ['Insertion anomaly', 'Deletion anomaly', 'Modification anomaly', 'Chasm trap'], 2, 'Changing duplicated data in some places but not others.'],
    ['A new grade cannot be recorded until someone is on it. This is a…', ['Insertion anomaly', 'Deletion anomaly', 'Modification anomaly', 'Fan trap'], 0, 'You cannot insert a fact without unrelated data.'],
    ['RESULT has PK (Studentnum, ModuleCode). ModuleCode → ModuleName is a…', ['Full dependency', 'Partial dependency', 'Transitive dependency', 'Multi-valued dependency'], 1, 'ModuleName depends on only part of the composite key.'],
    ['EMP (empno, ename, deptnum, dname). deptnum → dname makes empno → dname…', ['Partial', 'Transitive', 'Full and correct', 'Composite'], 1, 'A dependency between two non-key attributes creates a transitive dependency.'],
    ['A 1NF table with a single-attribute primary key is automatically in…', ['UNF', '2NF', '3NF', 'BCNF'], 1, 'No composite key means no partial dependencies.'],
    ['Removing partial dependencies takes a table to…', ['1NF', '2NF', '3NF', 'UNF'], 1, '2NF removes partial dependencies; 3NF removes transitive ones.'],
    ['Which is the 3NF decomposition of ORDER (orderno, orderdate, custno, custname, custphone)?', ['ORDER (orderno, orderdate) and CUSTOMER (custno, custname, custphone)', 'ORDER (orderno, orderdate, custno*) and CUSTOMER (custno, custname, custphone)', 'ORDER (orderno, custname) and CUSTOMER (custno, custphone)', 'It is already in 3NF'], 1, 'custno stays in ORDER as an FK so the tables can be joined back.'],
    ['Non-loss decomposition means…', ['Never deleting rows', 'Splitting so a join gives back exactly the original table', 'Copying tables as backups', 'Removing NULLs'], 1, 'No less and no more than the original.'],
    ['Why might you denormalise?', ['To fix anomalies', 'To avoid join overhead on rarely updated, often read data', 'To reach BCNF', 'Because SQL requires it'], 1, 'Performance can justify staying in 2NF.'],
    ['What is the minimum normal form usually required for implementation in this module?', ['1NF', '2NF', '3NF', '5NF'], 2, 'Implement at least in 3NF.'],
    ['X → Y. Which is true?', ['Y → X must also hold', 'Each X value has exactly one Y value', 'X and Y are both keys', 'Y is a primary key'], 1, 'That is the definition; the reverse does not follow.'],
  ],
  blanks: [
    'A table containing repeating groups is in {{UNF|unnormalised form|unnormalized form}}.',
    'Removing repeating groups puts a table into {{1NF|first normal form}}.',
    'A {{partial}} dependency is when a non-key attribute depends on only part of a composite key.',
    'A {{transitive}} dependency is a dependency between non-key attributes.',
    'In X → Y, X is called the {{determinant}}.',
    'The three update anomalies are insertion, deletion and {{modification|update}}.',
    'Splitting a table so it can be joined back exactly is a {{non-loss}} decomposition.',
    'A 2NF table with only one non-key attribute is already in {{3NF|third normal form}}.',
  ],
  exercises: [
    {
      title: 'Pet health record',
      task: `A vet stores index cards with pet id, name, type, age and owner name, and for each visit the date, procedure number and procedure name.

Normalise to 3NF, showing UNF, 1NF, 2NF and 3NF.`,
      solution: `~~~
UNF  PET (pet_id, pet_name, pet_type, pet_age, owner,
          {visitdate, procedure_no, procedure_name})
1NF  PET_DETAILS   (pet_id, pet_name, pet_type, pet_age, owner)
     VISIT_DETAILS (pet_id*, visitdate, procedure_no, procedure_name)
     PK of VISIT_DETAILS: (pet_id, visitdate, procedure_no)
2NF  procedure_no -> procedure_name is partial, so:
     VISIT_DETAILS_1 (pet_id*, visitdate, procedure_no*)
     PROCEDURE       (procedure_no, procedure_name)
3NF  No transitive dependencies remain:
     PET_DETAILS, VISIT_DETAILS_1, PROCEDURE
~~~
PET_DETAILS has a single-attribute key, so it is 2NF at once, and has no non-key to non-key dependencies (assuming owner is just a name), so it is 3NF.`
    },
    {
      title: 'Library staff borrowers',
      task: `«STAFFBORROWER (sno, name, dept, grade, salary, bno, date_out)», PK (sno, bno). Everyone on the same grade earns the same salary.

List the functional dependencies and normalise to 3NF.`,
      solution: `FDs:
~~~
sno, bno -> date_out
sno      -> name, dept, grade, salary   (partial)
grade    -> salary                      (non-key to non-key)
~~~
2NF: «LOAN (sno*, bno, date_out)», «STAFF (sno, name, dept, grade, salary)».

3NF: «grade → salary» is transitive in STAFF, so «STAFF_1 (sno, name, dept, grade*)» and «GRADE (grade, salary)».

Final: LOAN, STAFF_1, GRADE.`
    },
    {
      title: 'Normalise a module results sheet',
      task: `A course office keeps one table:
«RESULTS (student_no, student_name, course_code, course_name, module_code, module_title, lecturer_id, lecturer_name, mark)»
Each student is on one course. Each module has one lecturer. PK is (student_no, module_code).

Find the dependencies and normalise to 3NF.`,
      solution: `FDs:
~~~
student_no, module_code -> mark
student_no  -> student_name, course_code, course_name   (partial)
module_code -> module_title, lecturer_id, lecturer_name (partial)
course_code -> course_name      (transitive within STUDENT)
lecturer_id -> lecturer_name    (transitive within MODULE)
~~~
2NF: «STUDENT (student_no, student_name, course_code, course_name)», «MODULE (module_code, module_title, lecturer_id, lecturer_name)», «RESULT (student_no*, module_code*, mark)».

3NF:
~~~
STUDENT  (student_no, student_name, course_code*)
COURSE   (course_code, course_name)
MODULE   (module_code, module_title, lecturer_id*)
LECTURER (lecturer_id, lecturer_name)
RESULT   (student_no*, module_code*, mark)
~~~`
    },
  ]
},

/* ------------------------------------------------------------------ */
{
  id: 'db6', week: 5, title: 'Introduction to SQL',
  summary: 'DDL, DML and DCL. CREATE TABLE with constraints, ALTER TABLE for foreign keys, INSERT, UPDATE, DELETE and basic SELECT queries.',
  notes: `
## What SQL is
SQL is a declarative language for managing data in a relational database. It is an ANSI standard with many dialects; SQL Server uses **Transact-SQL (T-SQL)**.

| Part | Purpose | Examples |
|---|---|---|
| **DDL** Data Definition Language | Create and destroy structures | «CREATE TABLE», «ALTER TABLE», «DROP» |
| **DML** Data Manipulation Language | Retrieve and change data | «SELECT», «INSERT», «UPDATE», «DELETE» |
| **DCL** Data Control Language | Permissions and users | «GRANT ALL ON EMP TO John WITH GRANT OPTION» |

Comparison operators: «=», «<>» (not equal), «>», «<», «>=», «<=».

## Common data types
| Type | Use |
|---|---|
| «char(n)» | Fixed-length text, entries of consistent size (slightly more efficient) |
| «varchar(n)» | Variable-length text, entries that vary a lot in size |
| «tinyint» | 0 to 255 |
| «smallint» | −32,768 to 32,767 |
| «int», «bigint» | Larger whole numbers |
| «decimal(p,s)» | Precision and scale, e.g. «decimal(7,2)» holds up to 99999.99 |
| «date» | e.g. «'1912-10-25'» |

A phone number or room code like «16C26» is text, not a number.

## Style guide
Table names and reserved words in CAPITALS; attribute names lowercase with underscores; one clause per line.

## Creating tables
~~~
CREATE TABLE EMPLOYEE (
  enum   int not null,
  ename  char(15),
  salary decimal(7,2),
  floor  tinyint,
  CONSTRAINT pk_emp PRIMARY KEY (enum)
);

CREATE TABLE WORKS_ON (
  enum int not null,
  pnum smallint not null,
  role char(15),
  CONSTRAINT pk_wo PRIMARY KEY (enum, pnum)
);
~~~

## Constraints
- «NOT NULL» and «PRIMARY KEY» (as above).
- «DEFAULT»: «role char(15) DEFAULT 'To be set'»
- «UNIQUE»: «leader char(15) UNIQUE»
- «CHECK»: «floor tinyint CHECK (floor <= 7)»
- «FOREIGN KEY», usually added with ALTER TABLE.

## Foreign keys and other ALTER TABLE commands
~~~
ALTER TABLE WORKS_ON
ADD CONSTRAINT fk_wo1 FOREIGN KEY (enum) REFERENCES EMPLOYEE (enum);

ALTER TABLE EMPLOYEE ALTER COLUMN salary int;     -- change a type
ALTER TABLE PROJECT  ADD budget decimal(9,2);     -- add a column
ALTER TABLE PROJECT  DROP COLUMN budget;          -- remove a column
ALTER TABLE WORKS_ON DROP CONSTRAINT fk_wo2;      -- drop the FK first…
ALTER TABLE PROJECT  DROP CONSTRAINT pk_proj;     -- …then the PK it references
~~~
Naming constraints lets you drop them later by name.

## Adding, deleting and changing rows
~~~
INSERT INTO EMPLOYEE (enum, ename, salary, floor)
VALUES (852559, 'Brown', 18000, 4);
-- attribute list optional when supplying a whole record

DELETE FROM EMPLOYEE
WHERE salary > 18000
AND floor = 2;

UPDATE PROJECT
SET leader = 'Branagh'
WHERE pname = 'Theatre';
~~~
- Text values need single quotes; numbers do not.
- A DELETE or UPDATE with no WHERE affects **every row**.
- **Referential integrity applies**: you cannot add an employee to a department that does not exist yet, and you cannot delete a row other rows still reference.

## Retrieving data (projemp)
~~~
SELECT * FROM EMP;                                  -- every column, every row
SELECT ename, age FROM EMP WHERE dno = 'd1';
SELECT eno, ename FROM EMP WHERE age > 30 AND dno = 'd2';
SELECT ename FROM EMP WHERE salary < 20000 OR salary > 30000;
SELECT COUNT(*) AS num_employees FROM EMP WHERE dno = 'd3';
SELECT SUM(salary) FROM EMP WHERE dno = 'd1';
SELECT ename, salary FROM EMP ORDER BY salary ASC;
SELECT ename FROM EMP WHERE salary IN (18000, 20000);
~~~
- «*» means all attributes; inside a function it only works as «COUNT(*)».
- «AS» names a result column (no spaces in the name).
- «ORDER BY … ASC» or «DESC».
- «IN (…)» is shorthand for several «OR =» tests.
- Put «USE projemp;» first so the query runs against the right database.

## Joining tables (seen in normalisation)
~~~
SELECT *
FROM STUDENT, RESULT, MODULE
WHERE STUDENT.Studentnum = RESULT.Studentnum
AND RESULT.ModuleCode = MODULE.ModuleCode;
~~~
`,
  cards: [
    ['DDL, DML, DCL', 'Data Definition Language (CREATE, ALTER, DROP); Data Manipulation Language (SELECT, INSERT, UPDATE, DELETE); Data Control Language (GRANT).'],
    ['What dialect of SQL does SQL Server use?', 'Transact-SQL (T-SQL).'],
    ['char vs varchar', 'char(n) is fixed length, for entries of consistent size. varchar(n) is variable length, for entries that vary a lot.'],
    ['Range of tinyint', '0 to 255.'],
    ['What does decimal(7,2) hold?', '7 digits in total, 2 after the decimal point: up to 99999.99.'],
    ['SQL for "not equal"', '<>'],
    ['Add a foreign key to WORKS_ON.enum referencing EMPLOYEE', 'ALTER TABLE WORKS_ON ADD CONSTRAINT fk_wo1 FOREIGN KEY (enum) REFERENCES EMPLOYEE (enum);'],
    ['Constraint to give a column a value when none is supplied', 'DEFAULT, e.g. role char(15) DEFAULT \'To be set\''],
    ['Constraint that limits values to a condition', 'CHECK, e.g. floor tinyint CHECK (floor <= 7)'],
    ['General INSERT syntax', 'INSERT INTO table (columns) VALUES (values); the column list is optional for a whole record.'],
    ['General UPDATE syntax', 'UPDATE table SET column = value WHERE condition;'],
    ['General DELETE syntax', 'DELETE FROM table WHERE condition;'],
    ['What happens if you leave WHERE off a DELETE?', 'Every row in the table is deleted.'],
    ['Count employees in department d3', 'SELECT COUNT(*) FROM EMP WHERE dno = \'d3\';'],
    ['Sort results by salary, lowest first', 'ORDER BY salary ASC'],
    ['What does IN (18000, 20000) mean?', 'The value equals 18000 OR 20000.'],
    ['Why must you drop an FK before dropping the PK it references?', 'Referential integrity: the PK cannot be removed while a foreign key still depends on it.'],
  ],
  mcq: [
    ['CREATE TABLE belongs to which part of SQL?', ['DML', 'DDL', 'DCL', 'T-SQL only'], 1, 'Data Definition Language creates structures.'],
    ['GRANT belongs to…', ['DDL', 'DML', 'DCL', 'None'], 2, 'Data Control Language handles permissions.'],
    ['Which data type is best for a UK phone number like 02812345678?', ['int', 'tinyint', 'char(11)', 'decimal(11,0)'], 2, 'It is an identifier with a leading zero, not a quantity, so store it as text.'],
    ['Which query lists the names of employees in department d1?', ['SELECT ename FROM EMP WHERE dno = d1;', 'SELECT ename FROM EMP WHERE dno = \'d1\';', 'SELECT * WHERE dno = \'d1\';', 'GET ename FROM EMP IF dno = \'d1\';'], 1, 'Text values need single quotes, and SELECT needs FROM.'],
    ['Which operator means "not equal" in SQL?', ['!=', '<>', '=!', 'NOT='], 1, '<> is the standard SQL operator (SQL Server also accepts !=, but the lecture uses <>).'],
    ['UPDATE EMP SET salary = 23000; (no WHERE) will…', ['Fail', 'Update one row', 'Update every row', 'Insert a row'], 2, 'Without WHERE, every row is affected.'],
    ['EMPLOYEE White (floor 2, salary 25100) appears in WORKS_ON, with an FK constraint. DELETE FROM EMPLOYEE WHERE salary > 18000 AND floor = 2; will…', ['Delete White', 'Delete White and her WORKS_ON rows', 'Fail with a referential integrity error', 'Delete nothing because nobody matches'], 2, 'White matches, but WORKS_ON references her, so the default NO ACTION raises an error.'],
    ['Which counts the rows in EMP?', ['SELECT SUM(*) FROM EMP;', 'SELECT COUNT(*) FROM EMP;', 'SELECT TOTAL FROM EMP;', 'COUNT EMP;'], 1, '* can be used in COUNT() only.'],
    ['Which clause sorts results from highest to lowest salary?', ['SORT BY salary DOWN', 'ORDER BY salary DESC', 'GROUP BY salary', 'ORDER salary HIGH'], 1, 'ORDER BY … DESC.'],
    ['Which constraint stops two projects having the same leader?', ['CHECK', 'DEFAULT', 'UNIQUE', 'NOT NULL'], 2, 'UNIQUE ensures every value in a column is different.'],
    ['You try to insert an employee with dnum 12 before department 12 exists (FK in place). What happens?', ['It works', 'An error: the FK value has no matching PK', 'Department 12 is created automatically', 'dnum is set to NULL'], 1, 'Referential integrity: add the department first.'],
    ['To give the COUNT result the column name Num_Employees, use…', ['RENAME', 'AS Num_Employees', 'NAME = Num_Employees', 'TITLE Num_Employees'], 1, 'SELECT COUNT(eno) AS Num_Employees …'],
  ],
  blanks: [
    'SQL Server uses a dialect of SQL called {{T-SQL|Transact-SQL|TSQL}}.',
    'INSERT, UPDATE, DELETE and SELECT are part of the {{DML|data manipulation language}}.',
    'To add a foreign key to an existing table, use {{ALTER TABLE}}.',
    'The constraint «CHECK (floor <= 7)» is a {{CHECK}} constraint.',
    'Character values in SQL must be enclosed in single {{quotes|quote marks|inverted commas}}.',
    '«SELECT ename FROM EMP WHERE salary {{IN}} (18000, 20000);» finds salaries of 18000 or 20000.',
    'To sort smallest first, end the query with «ORDER BY salary {{ASC}}».',
    'The asterisk can be used inside an aggregate function only as {{COUNT(*)|COUNT}}.',
  ],
  exercises: [
    {
      title: 'Build businessdb (Lab 5)',
      task: `Write the SQL to create:
- «dept (dnum, dname, city, budget, mnum)»: dnum 10 to 99, dname up to 12 letters, city up to 15 letters, budget up to 999999.99, mnum 1 to 99.
- «manager (mnum, mname, office, phonenumber)»: office like 16C26, phonenumber 11 characters.
Then add the foreign keys «emp.dnum → dept.dnum» and «dept.mnum → manager.mnum», and insert manager 1, vincent, 10G15, 02812345678.`,
      solution: `~~~
CREATE TABLE dept (
  dnum   tinyint not null,
  dname  char(12),
  city   char(15),
  budget decimal(8,2),
  mnum   tinyint,
  CONSTRAINT pk_dept PRIMARY KEY (dnum)
);

CREATE TABLE manager (
  mnum        tinyint not null,
  mname       char(20),
  office      char(5),
  phonenumber char(11),
  CONSTRAINT pk_manager PRIMARY KEY (mnum)
);

ALTER TABLE emp
ADD CONSTRAINT fk_emp FOREIGN KEY (dnum) REFERENCES dept (dnum);

ALTER TABLE dept
ADD CONSTRAINT fk_dept FOREIGN KEY (mnum) REFERENCES manager (mnum);

INSERT INTO manager VALUES (1, 'vincent', '10G15', '02812345678');
~~~
«decimal(8,2)» holds up to 999999.99. Add a «CHECK (dnum BETWEEN 10 AND 99)» if you want to enforce the range.`
    },
    {
      title: 'Query projemp',
      task: `Using «EMP (eno, ename, salary, age, supno, dno*)» and «PROJ (pno, pname, ptype, budget)», write queries to:
1. List names and salaries of employees older than 40, highest salary first.
2. Count employees in department d2.
3. Find the average salary in department d1.
4. Change the budget of project p13 to 650000.
5. Delete employee e51.`,
      solution: `~~~
SELECT ename, salary FROM EMP
WHERE age > 40
ORDER BY salary DESC;

SELECT COUNT(*) AS num_employees FROM EMP
WHERE dno = 'd2';

SELECT AVG(salary) AS avg_salary FROM EMP
WHERE dno = 'd1';

UPDATE PROJ
SET budget = 650000
WHERE pno = 'p13';

DELETE FROM EMP
WHERE eno = 'e51';
~~~
Remember eno, dno and pno are text, so they need quotes. Deleting an employee still referenced in WORKS (like e19 in the lab) will fail.`
    },
    {
      title: 'Will these statements run?',
      task: `EMPLOYEE (enum, ename, salary, floor), PROJECT (pnum, pname, leader), WORKS_ON (enum*, pnum*, role), with FKs in place. White (852455) earns 25100 on floor 2 and works on projects 121 and 227.
1. «INSERT INTO EMPLOYEE VALUES (852559, 'Brown', 18000, 4);»
2. «DELETE FROM EMPLOYEE WHERE salary > 18000 AND floor = 2;»
3. «UPDATE PROJECT SET leader = 'Branagh' WHERE pname = 'Theatre';»`,
      solution: `1. **Runs**: 852559 is a new, unique PK.
2. **Fails**: White matches, but WORKS_ON rows reference 852455, so referential integrity (NO ACTION) blocks the delete.
3. **Runs**: leader is not a key, so changing it breaks nothing.`
    },
  ]
},

  /* ------------------------------------------------------------------ */
{
  id: 'db7', week: 6, title: 'SQL queries on one and many tables',
  summary: 'SELECT in full: WHERE with AND, OR, IN, BETWEEN and NOT; aggregates; ORDER BY, DISTINCT, GROUP BY and HAVING; joins (Mark 1 and Mark 2), nested queries, views and self joins.',
  notes: `
## The full SELECT statement
~~~
SELECT   <attribute list>
FROM     <table list>
WHERE    <selection clause> [AND/OR/NOT <selection clause> …]
GROUP BY <attribute list>            -- grouping
HAVING   <aggregate function test>   -- choose between groups
ORDER BY <attribute list>            -- sorting
~~~
A SELECT **always returns a table**, even when the answer is a single value.

## How to build a query from an English question
1. Which columns do we want to **see**? They go in **SELECT**.
2. Which other columns are **tested** (WHERE), **grouped** (GROUP BY), **filtered between groups** (HAVING) or **sorted** (ORDER BY)?
3. Which **tables** hold all those columns? They all go in **FROM**.

"Get the names and salaries of all employees on the first floor":
~~~
SELECT ename, salary
FROM EMPLOYEE
WHERE floor = 1;
~~~

The lecture examples use «EMPLOYEE (enum, ename, salary, floor)», «PROJECT (pnum, pname, leader)», «WORKS_ON (enum*, pnum*, role)». The labs use projemp: «DEPT (dno, dname, location)», «EMP (eno, ename, salary, age, supno, dno*)», «WORKS (eno*, pno*, role, duration)», «PROJ (pno, pname, ptype, budget)».

## WHERE operators
~~~
WHERE pnum = 121 AND role = 'Assistant'
WHERE floor = 1 OR floor = 2
WHERE floor IN (1, 2)                       -- same as the OR above
WHERE floor NOT IN (1, 3)
WHERE ename BETWEEN 'Adams' AND 'Evans'     -- inclusive; works on numbers, text and dates
WHERE pnum BETWEEN 121 AND 227
AND leader NOT IN ('Sinclair', 'Saatchi')
~~~
Use brackets to control precedence when you mix AND and OR, e.g. «AND (pname = 'payroll' OR pname = 'database')».

## Aggregate functions
| Function | Returns |
|---|---|
| «SUM()» | Total |
| «AVG()» | Average |
| «MAX()» / «MIN()» | Highest / lowest |
| «COUNT()» | Number of rows |

- Aggregates can **only** appear in **SELECT** and **HAVING**, never in WHERE.
- Without GROUP BY, an aggregate normally appears **alone** in the SELECT.
- «*» only works inside «COUNT(*)». Count the PK or «*», because other columns may be NULL and COUNT(column) skips NULLs.
- «AS name» labels the result column (no spaces in the name), e.g. «SELECT COUNT(pnum) AS Num_Projects».

## ORDER BY and DISTINCT
- «ORDER BY ename ASC» (ASC is the default) or «DESC».
- «SELECT DISTINCT role FROM WORKS_ON;» removes duplicate rows. Useful on a column that does **not** have unique values.

## GROUP BY and HAVING
~~~
SELECT floor, AVG(salary)
FROM EMPLOYEE
GROUP BY floor;              -- one row per floor

SELECT floor
FROM EMPLOYEE
GROUP BY floor
HAVING COUNT(*) >= 2;        -- floors with 2 or more employees
~~~
- Group by a column that **has duplicate values** (often a foreign key such as «dno»).
- Every plain (non-aggregate) column in SELECT **must** be in the GROUP BY. The grouped column is normally repeated in the SELECT.
- **HAVING** chooses between groups, can only be used **with GROUP BY**, and is written as *aggregate function, comparison, value*: «HAVING AVG(salary) < 30000».
- WHERE filters **rows** before grouping; HAVING filters **groups** after.

## Joins: queries across tables
Most joins match a **primary key to a foreign key**. Prefix shared column names with the table: «EMPLOYEE.enum».

**Mark 1** (join condition in WHERE):
~~~
SELECT ename, role
FROM EMPLOYEE, WORKS_ON
WHERE EMPLOYEE.enum = WORKS_ON.enum
AND floor = 1;
~~~
**Mark 2** (INNER JOIN … ON, the explicit style):
~~~
SELECT ename, salary
FROM EMPLOYEE INNER JOIN WORKS_ON
ON EMPLOYEE.enum = WORKS_ON.enum
INNER JOIN PROJECT
ON WORKS_ON.pnum = PROJECT.pnum
WHERE leader = 'Gates';
~~~
- List **every** table you need in FROM, including link tables (WORKS_ON links EMPLOYEE to PROJECT).
- n tables need **n − 1** join conditions.
- In SQL Server, «JOIN» on its own means «INNER JOIN».

## Nested queries (subqueries)
Use one when the **result columns come from one table** and the other table is only needed for the test, or when you need an aggregate value in a comparison.
~~~
SELECT ename
FROM EMPLOYEE
WHERE enum IN
  (SELECT enum
   FROM WORKS_ON
   WHERE role = 'Consultant');

SELECT ename
FROM EMPLOYEE
WHERE salary >
  (SELECT AVG(salary) FROM EMPLOYEE);   -- the way to use AVG in a test
~~~
- Evaluated **bottom up**: the inner block runs first and passes values to the outer block.
- Link with **IN** when the inner query can return many values; with «=, <, >, <>» only when it returns **one** value. IN is the safe default.
- A nested query can't give you columns from the inner table. "Project names **with** employee numbers" needs a join.
- Nested queries don't create the duplicate rows a join can (Jones is a consultant on two projects, so the join lists Jones twice).

Grouping in a subquery: "How many projects have fewer than 2 people?"
~~~
SELECT COUNT(pnum) AS Num_Projects
FROM PROJECT
WHERE pnum IN
  (SELECT pnum FROM WORKS_ON
   GROUP BY pnum
   HAVING COUNT(enum) < 2);              -- answer 2 (projects 227 and 251)
~~~

## Negation with NOT IN
~~~
SELECT *
FROM EMPLOYEE
WHERE enum NOT IN
  (SELECT enum FROM WORKS_ON WHERE pnum = 121);
~~~
Find the rows that **do** match in the subquery, then take everyone **NOT IN** that list. Build complex ones from the lowest subquery up.

## Views
A **view** is a virtual table defined by a query and stored in the data dictionary. It is only materialised when used.
~~~
CREATE VIEW FLOOR_1_EMP (employee_no, name)
AS SELECT enum, ename
FROM EMPLOYEE
WHERE floor = 1;

SELECT * FROM FLOOR_1_EMP;
~~~
Views simplify complex queries, hide columns or rows for **security**, and can rename attributes.

## Self joins
Join a table to itself by giving one copy an **alias**:
~~~
SELECT EMPLOYEE.ename, TEMP.ename
FROM EMPLOYEE, EMPLOYEE AS TEMP
WHERE EMPLOYEE.floor = TEMP.floor
AND EMPLOYEE.enum < TEMP.enum;
~~~
«<» (not «<>») stops an employee pairing with themself **and** stops each pair appearing twice. Result: Smith/Adams, Jones/Brown, White/Doyle.

## Watch out: slips in the slides
- Slide 8 shows the average salary on floor 3 as 20604. That is the average for **all** employees. Floor 3 (Jones 19000, Brown 16000) averages **17500**, as slide 10 shows.
- Slide 9's DISTINCT result lists "Administrator", which is not in the sample WORKS_ON data.
- Slide 8 says aggregates "operate only on numeric attributes". That is true for SUM and AVG; COUNT, MIN and MAX also work on text and dates.
- Slide 11 says you "can't use a normal attribute in the GROUP BY that does not already appear in the SELECT". SQL Server actually allows that; the real rule is the reverse (every plain SELECT column must be in the GROUP BY). Following the slide's advice is still safe.
- Slide 19 reframes "employees working on projects that have no consultants" as "employees NOT working on projects that have a consultant". Those are different questions. The slide's query answers the first (Smith, White, Doyle). The second would give only White, because Smith and Doyle also work on projects with consultants.
- The slides use curly quotes (‘Gates’). SQL Server needs straight quotes: «'Gates'».
- In Lab 6 solution (h), the INNER JOIN version puts «pname IN (…)» in the ON clause. It works for an inner join, but it belongs in a WHERE clause.
`,
  cards: [
    ['Order of clauses in a full SELECT', 'SELECT, FROM, WHERE, GROUP BY, HAVING, ORDER BY.'],
    ['Three questions for turning English into SQL', '1. Which columns do we show (SELECT)? 2. Which columns are tested, grouped or sorted (WHERE, GROUP BY, HAVING, ORDER BY)? 3. Which tables hold all of them (FROM)?'],
    ['The five aggregate functions', 'SUM, AVG, MAX, MIN, COUNT.'],
    ['Where can aggregate functions appear?', 'Only in SELECT and HAVING. Never in WHERE.'],
    ['How do you compare with an average in a WHERE?', 'Use a subquery: WHERE salary > (SELECT AVG(salary) FROM EMP)'],
    ['What does DISTINCT do?', 'Removes duplicate rows from the result.'],
    ['GROUP BY rule for the SELECT list', 'Every plain (non-aggregate) column in SELECT must appear in GROUP BY.'],
    ['What is HAVING for?', 'Choosing between groups. It needs a GROUP BY and is written as aggregate, comparison, value, e.g. HAVING COUNT(*) >= 2.'],
    ['WHERE vs HAVING', 'WHERE filters rows before grouping. HAVING filters groups after grouping.'],
    ['Mark 1 join', 'Tables listed in FROM separated by commas; join condition in WHERE, e.g. WHERE EMP.dno = DEPT.dno.'],
    ['Mark 2 join', 'FROM A INNER JOIN B ON A.key = B.key; other conditions go in WHERE.'],
    ['How many join conditions for 3 tables?', 'Two (n − 1).'],
    ['Why write EMPLOYEE.enum instead of enum?', 'enum is in both tables, so you must say which table you mean.'],
    ['When can a join be written as a nested query?', 'When the result columns all come from one table (the top query block).'],
    ['IN or = to link a subquery?', '= only if the subquery returns exactly one value; IN if it can return several (the safe choice).'],
    ['In what order is a nested query evaluated?', 'Bottom up: the inner block runs first and passes values to the block above.'],
    ['Employees who do NOT work on project 121', 'SELECT * FROM EMPLOYEE WHERE enum NOT IN (SELECT enum FROM WORKS_ON WHERE pnum = 121);'],
    ['What is a view?', 'A virtual table defined by a stored query. It is only materialised when used, and can be queried like a table.'],
    ['Three reasons to use a view', 'Simplify complex queries, restrict what users can see (security), rename or hide columns.'],
    ['What is a self join?', 'Joining a table to itself, using an alias for the second copy, e.g. FROM EMPLOYEE, EMPLOYEE AS TEMP.'],
    ['Why EMPLOYEE.enum < TEMP.enum in the same-floor self join?', 'It stops an employee pairing with themself and stops each pair appearing twice.'],
    ['Is BETWEEN inclusive?', 'Yes. BETWEEN 121 AND 227 includes 121 and 227.'],
  ],
  mcq: [
    ['Which query lists the floors that have two or more employees?', ['SELECT floor FROM EMPLOYEE WHERE COUNT(*) >= 2;', 'SELECT floor FROM EMPLOYEE GROUP BY floor HAVING COUNT(*) >= 2;', 'SELECT floor FROM EMPLOYEE HAVING COUNT(*) >= 2;', 'SELECT COUNT(floor) FROM EMPLOYEE WHERE floor >= 2;'], 1, 'Aggregates can\'t go in WHERE, and HAVING needs a GROUP BY.'],
    ['SELECT AVG(salary) FROM EMPLOYEE WHERE floor = 3; (Jones 19000 and Brown 16000 are on floor 3) returns…', ['20604', '17500', '35000', '19000'], 1, '(19000 + 16000) / 2 = 17500. The slide shows 20604, which is the average for all employees.'],
    ['Which is NOT allowed?', ['SELECT dno, AVG(salary) FROM EMP GROUP BY dno;', 'SELECT ename FROM EMP WHERE salary > (SELECT AVG(salary) FROM EMP);', 'SELECT ename FROM EMP WHERE salary > AVG(salary);', 'SELECT dno FROM EMP GROUP BY dno HAVING AVG(salary) < 30000;'], 2, 'AVG can\'t appear in a WHERE clause; use a subquery.'],
    ['SELECT ename, dno, COUNT(*) FROM EMP GROUP BY dno; fails because…', ['COUNT needs a column name', 'ename is in SELECT but not in GROUP BY', 'GROUP BY must come before FROM', 'dno is a foreign key'], 1, 'Every non-aggregate SELECT column must be in the GROUP BY.'],
    ['You need project names AND the employee numbers working on them. Which approach works?', ['A nested query with IN', 'A join between PROJ and WORKS', 'GROUP BY pno', 'A view on PROJ only'], 1, 'The result needs columns from two tables, so it must be a join. A nested query only returns columns from the top block.'],
    ['To get the names of employees in project 121 led by Gates you need which tables in FROM?', ['EMPLOYEE only', 'EMPLOYEE and PROJECT', 'EMPLOYEE, WORKS_ON and PROJECT', 'WORKS_ON only'], 2, 'WORKS_ON is the link table between EMPLOYEE and PROJECT.'],
    ['The subquery (SELECT enum FROM WORKS_ON WHERE role = \'Consultant\') can return several rows. Which outer test is right?', ['WHERE enum = (…)', 'WHERE enum IN (…)', 'WHERE enum > (…)', 'WHERE enum LIKE (…)'], 1, 'Use IN whenever more than one value may come back.'],
    ['Mark 1 join: SELECT ename, role FROM EMPLOYEE, WORKS_ON WHERE EMPLOYEE.enum = WORKS_ON.enum AND role = \'Consultant\'; Jones is a consultant on 2 projects, Doyle on 1. How many rows?', ['2', '3', '1', '13'], 1, 'The join gives one row per matching WORKS_ON row: Jones, Jones, Doyle. The nested IN version gives just 2 names.'],
    ['What does this return?\n~~~\nSELECT COUNT(pnum) FROM PROJECT\nWHERE pnum IN (SELECT pnum FROM WORKS_ON\n  GROUP BY pnum HAVING COUNT(enum) < 2);\n~~~\nProjects 227 and 251 each have one worker; all others have 2 or 3.', ['0', '2', '4', '6'], 1, 'The subquery returns 227 and 251; the outer query counts them.'],
    ['In the self join FROM EMPLOYEE, EMPLOYEE AS TEMP, what is TEMP?', ['A temporary table you must create first', 'An alias for a second copy of EMPLOYEE', 'A view', 'A keyword meaning "temporary result"'], 1, 'AS gives the second copy a name so the two can be told apart.'],
    ['Which removes repeated roles from the result?', ['SELECT UNIQUE role FROM WORKS_ON;', 'SELECT DISTINCT role FROM WORKS_ON;', 'SELECT role FROM WORKS_ON GROUP BY *;', 'SELECT ONLY role FROM WORKS_ON;'], 1, 'DISTINCT eliminates duplicate rows.'],
    ['WHERE floor IN (1, 2) is the same as…', ['WHERE floor = 1 AND floor = 2', 'WHERE floor = 1 OR floor = 2', 'WHERE floor BETWEEN 1 AND 3', 'WHERE floor <> 1 AND floor <> 2'], 1, 'IN matches any value in the list.'],
    ['A view is best described as…', ['A copy of a table stored separately', 'A virtual table defined by a query, materialised when used', 'An index on a table', 'A backup'], 1, 'The view stores the definition, not the data.'],
    ['Which joins EMP to DEPT the Mark 2 way?', ['SELECT ename, dname FROM EMP, DEPT WHERE EMP.dno = DEPT.dno;', 'SELECT ename, dname FROM EMP INNER JOIN DEPT ON EMP.dno = DEPT.dno;', 'SELECT ename, dname FROM EMP JOIN DEPT WHERE dno;', 'SELECT ename, dname FROM EMP ON DEPT;'], 1, 'Mark 2 uses INNER JOIN … ON.'],
  ],
  blanks: [
    'Aggregate functions can only appear in the SELECT and {{HAVING}} clauses.',
    'HAVING can only be used when a {{GROUP BY}} clause is present.',
    'To remove duplicate rows from a result, use SELECT {{DISTINCT}}.',
    'In a Mark 2 join the join condition goes in an {{ON}} clause.',
    'A nested query is evaluated from the {{bottom|inner|lowest}} query block upwards.',
    'Use {{IN}} to link query blocks when the inner query can return more than one value.',
    'Joining three tables needs {{2|two}} join conditions.',
    'A {{view}} is a virtual table stored as a query definition in the data dictionary.',
    'A table joined to itself is a {{self join|self-join}}.',
    'To find employees not on project 121, use enum {{NOT IN}} (SELECT enum FROM WORKS_ON WHERE pnum = 121).',
  ],
  exercises: [
    {
      title: 'Lab 6: grouping and aggregates (projemp)',
      task: `Using «EMP (eno, ename, salary, age, supno, dno*)», write:
a. How many employees are there in each department?
b. Departments (by number) with a total salary of more than £300,000.
c. How many employees earn £20,000 or £25,000?
d. Projects (from WORKS) with fewer than 9 employees.`,
      solution: `~~~
SELECT dno, COUNT(eno) FROM EMP
GROUP BY dno;

SELECT dno FROM EMP
GROUP BY dno
HAVING SUM(salary) > 300000;

SELECT COUNT(eno) FROM EMP
WHERE salary IN (20000, 25000);

SELECT pno FROM WORKS
GROUP BY pno
HAVING COUNT(eno) < 9;          -- p13, p15 and p26
~~~`
    },
    {
      title: 'Lab 6: joins',
      task: `Write each query both as a Mark 1 join and as a Mark 2 (INNER JOIN) join:
d. Employee names with their department names.
e. The same, only for employees earning more than £25,000.
f. Project names with the names of all employees on them.
Also: the names of all projects worked on by 'pearse'.`,
      solution: `~~~
-- d
SELECT ename, dname FROM EMP, DEPT
WHERE EMP.dno = DEPT.dno;
SELECT ename, dname FROM EMP INNER JOIN DEPT ON EMP.dno = DEPT.dno;

-- e
SELECT ename, dname FROM EMP INNER JOIN DEPT ON EMP.dno = DEPT.dno
WHERE salary > 25000;

-- f
SELECT pname, ename
FROM PROJ INNER JOIN WORKS ON PROJ.pno = WORKS.pno
INNER JOIN EMP ON WORKS.eno = EMP.eno;

-- pearse
SELECT pname
FROM EMP, WORKS, PROJ
WHERE EMP.eno = WORKS.eno
AND WORKS.pno = PROJ.pno
AND ename = 'pearse';
~~~`
    },
    {
      title: 'Lab 6: nested queries',
      task: `g. How many employees are in the 'information' department? (single block and nested)
h. Employee names for the projects named 'payroll' or 'database'.
i. Names of employees with an above-average salary.
j. Names and salaries of 'information' employees earning above the 'information' average.
k. 'information' employees earning more than the maximum salary in 'service'.`,
      solution: `~~~
-- g
SELECT COUNT(eno) FROM EMP
WHERE dno IN (SELECT dno FROM DEPT WHERE dname = 'information');

-- h
SELECT ename FROM EMP
WHERE eno IN
  (SELECT eno FROM WORKS
   WHERE pno IN
     (SELECT pno FROM PROJ WHERE pname IN ('payroll', 'database')));

-- i
SELECT ename FROM EMP
WHERE salary > (SELECT AVG(salary) FROM EMP);

-- j
SELECT ename, salary
FROM EMP INNER JOIN DEPT ON EMP.dno = DEPT.dno
WHERE dname = 'information'
AND salary >
  (SELECT AVG(salary)
   FROM EMP INNER JOIN DEPT ON EMP.dno = DEPT.dno
   WHERE dname = 'information');

-- k
SELECT ename, salary
FROM EMP INNER JOIN DEPT ON EMP.dno = DEPT.dno
WHERE dname = 'information'
AND salary >
  (SELECT MAX(salary)
   FROM EMP INNER JOIN DEPT ON EMP.dno = DEPT.dno
   WHERE dname = 'service');
~~~
For (h) with OR instead of IN, bracket it: «AND (pname = 'payroll' OR pname = 'database')». Without the brackets the OR applies to the whole WHERE.`
    },
    {
      title: 'Predict the result (lecture data)',
      task: `Using the lecture's EMPLOYEE / WORKS_ON / PROJECT data, what does each return?
1. «SELECT ename FROM EMPLOYEE WHERE salary > (SELECT AVG(salary) FROM EMPLOYEE);»
2. «SELECT ename, salary FROM EMPLOYEE INNER JOIN WORKS_ON ON EMPLOYEE.enum = WORKS_ON.enum INNER JOIN PROJECT ON WORKS_ON.pnum = PROJECT.pnum WHERE leader = 'Gates';»
3. «SELECT ename FROM EMPLOYEE WHERE floor NOT IN (1, 3);»`,
      solution: `1. The average is 20604.29, so **White, Adams, Evans**.
2. Gates leads project 121: **Smith 15000, White 25100, Doyle 11650**.
3. Floors 2 and 4: **White, Doyle, Evans**.`
    },
  ]
},

/* ------------------------------------------------------------------ */
{
  id: 'db8', week: 7, title: 'Set operators, LIKE, NULL and outer joins',
  summary: 'UNION, INTERSECT and EXCEPT; LIKE wildcards; IS NULL; inner, left, right and full outer joins; grouping and negation in nested queries; updating through views.',
  notes: `
## Set operators
Combine the results of two queries. Both queries must have the **same number of columns**, and each pair of columns must be on the **same domain** (compatible type).

| Operator | Returns |
|---|---|
| «UNION» | Rows in **either** query. Duplicates removed («UNION ALL» keeps them) |
| «INTERSECT» | Rows in **both** queries |
| «EXCEPT» | Rows in the **first** query but **not** the second |

~~~
SELECT s_name FROM SUPPLIER
EXCEPT
SELECT c_name FROM CUSTOMER;     -- suppliers that are not also customers

SELECT s_name FROM SUPPLIER
INTERSECT
SELECT c_name FROM CUSTOMER;     -- Microsoft, Apple

SELECT s_name FROM SUPPLIER
UNION
SELECT c_name FROM CUSTOMER;     -- all 10 distinct names
~~~
Order matters for EXCEPT (A EXCEPT B ≠ B EXCEPT A), not for UNION or INTERSECT.

## LIKE: pattern matching
| Wildcard | Matches |
|---|---|
| «%» | Any string of characters (including none) |
| «_» | Exactly one character |
| «[a-m]» | One character in the range (SQL Server) |
| «[^a-m]» | One character **not** in the range (SQL Server) |
~~~
WHERE ename LIKE 'S%'       -- starts with S
WHERE ename LIKE '%row%'    -- contains "row"
WHERE ename LIKE 'D_le'     -- Dale, Dole
WHERE ename LIKE '%[m-s]%'  -- contains any letter m to s
~~~
LIKE works in the WHERE of SELECT, INSERT, UPDATE and DELETE.

## NULL
NULL is **not a value**: it marks a value as unknown or missing. It is not a zero or a space.
~~~
WHERE club_id IS NULL
WHERE club_id IS NOT NULL
~~~
Never write «= NULL»; it is never true.

## Join types
«FROM table1 join_type table2 ON join_condition». The join condition is usually a PK/FK match with «=» (an **equi-join**). ANSI SQL has five types: INNER, LEFT OUTER, RIGHT OUTER, FULL OUTER and CROSS (not covered).

Example: «CLUB (club_id, club_name)» with C1 Tennis, C2 Archery, C3 Judo; «MEMBER (member_id, member_name, club_id*)» with Jones and Brown in no club.

| Join | Returns | Rows here |
|---|---|---|
| **INNER** | Only rows that match in both tables | 4 (no Jones, Brown or Archery) |
| **LEFT OUTER** | All rows from the left table, plus matches (NULLs if none) | 6 (Jones, Brown with NULL club) |
| **RIGHT OUTER** | All rows from the right table, plus matches | 5 (Archery with NULL member) |
| **FULL OUTER** | All rows from both, matched where possible | 7 |

- The order of the tables matters: «MEMBER RIGHT JOIN CLUB» gives the same rows as «CLUB LEFT JOIN MEMBER».
- Explicit (Mark 2) joins are best practice because the join conditions stay separate from the WHERE tests. Outer joins **must** be written explicitly.

## Finding things with no match
~~~
-- members in no club
SELECT member_id, member_name
FROM MEMBER LEFT OUTER JOIN CLUB
ON MEMBER.club_id = CLUB.club_id
WHERE CLUB.club_id IS NULL;

-- clubs with no members (aliases M and C)
SELECT C.club_id, club_name
FROM MEMBER AS M RIGHT OUTER JOIN CLUB AS C
ON M.club_id = C.club_id
WHERE M.member_id IS NULL;
~~~

## INTERSECT vs INNER JOIN
INTERSECT compares whole rows of compatible columns; a join combines columns from different tables. "Suppliers that are also customers" can be done either way (join on «s_name = c_name»). "Members **with** their club names" can't be done with INTERSECT, because it needs columns from both tables.

## Nested queries with grouping (Lab 7)
~~~
SELECT ename, salary FROM EMP
WHERE eno IN
  (SELECT eno FROM WORKS
   GROUP BY eno
   HAVING COUNT(pno) > 2);      -- employees on more than two projects
~~~

## Double negation (Lab 7)
"Employees who **don't** work as a consultant on **any** project". This is wrong:
~~~
SELECT DISTINCT eno FROM WORKS WHERE role <> 'consultant';
~~~
It still returns anyone who has some *other* role too (e.g. e12 and e18). Correct: find everyone who **is** a consultant, then take those **NOT IN** that list:
~~~
SELECT eno FROM EMP
WHERE eno NOT IN
  (SELECT eno FROM WORKS WHERE role = 'consultant');
~~~

## Updating through views (Lab 7)
~~~
CREATE VIEW RICHEMP (empnum, empname, pay)
AS SELECT eno, ename, salary FROM EMP WHERE salary > 45000;

INSERT INTO RICHEMP VALUES ('e40', 'young', 60000);   -- row goes into EMP; age, supno, dno are NULL
UPDATE RICHEMP SET pay = 75000 WHERE empname = 'young';
DELETE FROM RICHEMP WHERE empname = 'young';
DROP VIEW RICHEMP;
~~~
Changes through a simple single-table view change the **base table**.

## Natural language queries
A natural language query describes **what the user wants**, never how the SQL works. "Find the average salary in each department" is fine; "This query uses an aggregate and a GROUP BY…" is not.

## Watch out
- The lecture's «SELECT *» join results show «club_id» once. In SQL Server, «SELECT *» on a join shows **both** «MEMBER.club_id» and «CLUB.club_id».
- In the Lab 7 solutions, (i) puts «e.salary > 40000» in the **ON** clause. That's deliberate: in a WHERE it would remove the departments with no high earners and undo the outer join.
- Lab 7 solution (f) uses «COUNT(CASE WHEN w.role = 'programmer' THEN 1 END)». COUNT skips NULLs, so only programmer rows are counted.
`,
  cards: [
    ['UNION', 'Rows returned by either query, with duplicates removed.'],
    ['UNION ALL', 'Like UNION but keeps duplicate rows.'],
    ['INTERSECT', 'Rows returned by both queries.'],
    ['EXCEPT', 'Rows from the first query that are not in the second.'],
    ['Two rules for set operators', 'Same number of columns in each query; each pair of columns on the same (compatible) domain.'],
    ['LIKE wildcard %', 'Any string of characters, including none.'],
    ['LIKE wildcard _', 'Exactly one character.'],
    ['LIKE [a-m] and [^a-m]', 'One character in the range a to m; one character NOT in that range (SQL Server).'],
    ['Names beginning with S', "WHERE ename LIKE 'S%'"],
    ['What is NULL?', 'A marker meaning the value is unknown or missing. Not zero and not a space.'],
    ['How do you test for NULL?', 'IS NULL or IS NOT NULL (never = NULL).'],
    ['INNER JOIN returns…', 'Only rows that have a match in both tables.'],
    ['LEFT OUTER JOIN returns…', 'Every row of the left table, with matching right-table values or NULLs.'],
    ['RIGHT OUTER JOIN returns…', 'Every row of the right table, with matching left-table values or NULLs.'],
    ['FULL OUTER JOIN returns…', 'Every row of both tables, matched where possible, NULLs elsewhere.'],
    ['A RIGHT JOIN B is the same as…', 'B LEFT JOIN A.'],
    ['Find members in no club', 'MEMBER LEFT OUTER JOIN CLUB ON … WHERE CLUB.club_id IS NULL'],
    ['What is an equi-join?', 'A join whose condition uses =.'],
    ['Why is explicit (Mark 2) join notation best practice?', 'It keeps join conditions in ON, separate from the other tests in WHERE.'],
    ['Employees who never work as a consultant', "SELECT eno FROM EMP WHERE eno NOT IN (SELECT eno FROM WORKS WHERE role = 'consultant');"],
    ['Why is WHERE role <> \'consultant\' wrong for "never a consultant"?', 'It still returns employees who have some other role as well as consultant.'],
    ['Inserting through a view', 'The row goes into the base table; columns not in the view are NULL.'],
    ['What makes a good natural language query?', 'It says what the user wants, with no mention of tables, joins or other implementation details.'],
  ],
  mcq: [
    ['SUPPLIER has Microsoft and Apple; CUSTOMER also has Microsoft and Apple. SELECT s_name FROM SUPPLIER INTERSECT SELECT c_name FROM CUSTOMER returns…', ['All suppliers', 'Microsoft and Apple', 'Suppliers except Microsoft and Apple', 'All suppliers and customers'], 1, 'INTERSECT gives rows in both results.'],
    ['Which gives suppliers that are NOT also customers?', ['SUPPLIER UNION CUSTOMER', 'SUPPLIER INTERSECT CUSTOMER', 'SELECT s_name FROM SUPPLIER EXCEPT SELECT c_name FROM CUSTOMER', 'SELECT c_name FROM CUSTOMER EXCEPT SELECT s_name FROM SUPPLIER'], 2, 'First query minus the second; the order matters.'],
    ['6 suppliers and 6 customers share 2 names. How many rows does UNION return? And UNION ALL?', ['12 and 10', '10 and 12', '10 and 10', '2 and 12'], 1, 'UNION removes the 2 duplicates; UNION ALL keeps them.'],
    ['Which is required for UNION?', ['Both queries use the same table', 'Same number of compatible columns', 'A WHERE clause in each query', 'A primary key in the result'], 1, 'The two results must line up column by column.'],
    ["Which pattern matches both 'Dale' and 'Dole' but not 'Doyle'?", ["'D%le'", "'D_le'", "'D[a-o]%'", "'%le'"], 1, '_ is exactly one character. % would also match Doyle.'],
    ['Which finds employees with no department?', ['WHERE dno = NULL', 'WHERE dno IS NULL', "WHERE dno = ''", 'WHERE dno = 0'], 1, 'NULL is not a value, so = never matches it.'],
    ['MEMBER has 6 rows (2 with no club). CLUB has 3 rows (Archery has no members). How many rows does MEMBER LEFT OUTER JOIN CLUB return?', ['4', '5', '6', '7'], 2, 'Every member appears: 4 matched plus Jones and Brown with NULLs.'],
    ['Same data. How many rows does MEMBER FULL OUTER JOIN CLUB return?', ['4', '6', '7', '18'], 2, '4 matches, 2 members with no club, 1 club with no members.'],
    ['Which lists clubs that have no members?', ['MEMBER INNER JOIN CLUB … WHERE member_id IS NULL', 'MEMBER RIGHT OUTER JOIN CLUB … WHERE MEMBER.member_id IS NULL', 'MEMBER LEFT OUTER JOIN CLUB … WHERE CLUB.club_id IS NULL', 'CLUB INNER JOIN MEMBER … WHERE club_name IS NULL'], 1, 'The right join keeps every club; the unmatched ones have NULL member columns.'],
    ['MEMBER RIGHT OUTER JOIN CLUB returns the same rows as…', ['CLUB RIGHT OUTER JOIN MEMBER', 'CLUB LEFT OUTER JOIN MEMBER', 'MEMBER INNER JOIN CLUB', 'MEMBER FULL OUTER JOIN CLUB'], 1, 'Swapping the tables swaps LEFT and RIGHT.'],
    ['"Employees who don\'t work as a consultant on any project". Which is right?', ["SELECT DISTINCT eno FROM WORKS WHERE role <> 'consultant';", "SELECT eno FROM EMP WHERE eno NOT IN (SELECT eno FROM WORKS WHERE role = 'consultant');", "SELECT eno FROM WORKS WHERE role NOT LIKE 'consultant';", "SELECT eno FROM EMP WHERE role IS NULL;"], 1, 'Double negation: find who is a consultant, then everyone NOT IN that list.'],
    ["INSERT INTO RICHEMP VALUES ('e40', 'young', 60000); where RICHEMP is a view on EMP (eno, ename, salary). What happens?", ['Error: you can\'t insert into a view', 'A row is added to EMP with NULL age, supno and dno', 'A new table RICHEMP is created', 'Only the view changes'], 1, 'A simple view passes the insert to its base table.'],
    ['Which is a valid natural language query?', ['"Join EMP to DEPT and filter on salary"', '"Find the names of employees in Belfast departments"', '"Use GROUP BY on dno with AVG"', '"Select ename from the EMP table"'], 1, 'It describes what the user wants, not how the SQL works.'],
    ['Lab 7(i) keeps every department but only shows employees over £40,000. Where must the salary test go?', ['In the WHERE clause', 'In the ON clause of the outer join', 'In a HAVING clause', 'In the SELECT'], 1, 'A WHERE test on the right table would drop the departments with NULLs, turning the outer join back into an inner one.'],
  ],
  blanks: [
    '{{UNION ALL}} combines two results and keeps duplicate rows.',
    '{{EXCEPT}} returns rows from the first query that are not in the second.',
    'In LIKE, {{%}} matches any string of characters and {{_}} matches exactly one.',
    'To test for a missing value, write WHERE column {{IS NULL}}.',
    'A {{LEFT|LEFT OUTER}} join returns every row of the first table, with NULLs where there is no match.',
    'A join whose condition uses = is called an {{equi-join|equijoin|equi join}}.',
    'MEMBER RIGHT JOIN CLUB gives the same rows as CLUB {{LEFT|LEFT OUTER}} JOIN MEMBER.',
    'To find employees who are never consultants, use {{NOT IN}} with a subquery that finds the consultants.',
    'Set operators need the same number of columns, each pair on the same {{domain|data type|type}}.',
  ],
  exercises: [
    {
      title: 'Lab 7 Part 2: grouping in nested queries',
      task: `Using projemp:
1. Employee numbers of employees on more than two projects.
2. Names and salaries of those employees.
3. How many such employees are there?
4. Names and budgets of projects with more than seven employees.
5. How many departments have an average salary above 25000?`,
      solution: `~~~
SELECT eno FROM WORKS
GROUP BY eno
HAVING COUNT(pno) > 2;

SELECT ename, salary FROM EMP
WHERE eno IN (SELECT eno FROM WORKS GROUP BY eno HAVING COUNT(pno) > 2);

SELECT COUNT(eno) FROM EMP
WHERE eno IN (SELECT eno FROM WORKS GROUP BY eno HAVING COUNT(pno) > 2);

SELECT pname, budget FROM PROJ
WHERE pno IN (SELECT pno FROM WORKS GROUP BY pno HAVING COUNT(eno) > 7);
-- payroll 520000, graphics 650000, registration 790000

SELECT COUNT(dno) FROM DEPT
WHERE dno IN (SELECT dno FROM EMP GROUP BY dno HAVING AVG(salary) > 25000);   -- 2
~~~`
    },
    {
      title: 'Lab 7: negation',
      task: `1. Projects that have no programmer working on them.
2. How many departments have no employee earning exactly £33,000?
3. Explain why «SELECT DISTINCT pno FROM WORKS WHERE role <> 'programmer';» is the wrong answer to (1).`,
      solution: `~~~
SELECT pno FROM PROJ
WHERE pno NOT IN (SELECT pno FROM WORKS WHERE role = 'programmer');   -- p15, p31

SELECT COUNT(dno) FROM DEPT
WHERE dno NOT IN (SELECT dno FROM EMP WHERE salary = 33000);          -- 1
~~~
3. It returns every project with **any** non-programmer on it, which includes projects that also have programmers. It also misses p31, which has nobody in WORKS at all. Starting from PROJ with NOT IN catches both.`
    },
    {
      title: 'Lab 7 Parts 5 to 7: inner and outer joins',
      task: `Using aliases (EMP e, DEPT d, WORKS w, PROJ p):
a. Employee names with the names of their projects.
d. All employees and their project names, including employees with no projects.
e. Every department with a count of its employees, including empty departments.
h. Every employee with their supervisor's name (supno is the supervisor's eno), including top-level employees.`,
      solution: `~~~
-- a
SELECT e.ename, p.pname
FROM EMP e
INNER JOIN WORKS w ON e.eno = w.eno
INNER JOIN PROJ p ON w.pno = p.pno;

-- d
SELECT e.ename, p.pname
FROM EMP e
LEFT OUTER JOIN WORKS w ON e.eno = w.eno
LEFT OUTER JOIN PROJ p ON w.pno = p.pno;

-- e
SELECT d.dname, COUNT(e.eno) AS employee_count
FROM DEPT d
LEFT OUTER JOIN EMP e ON d.dno = e.dno
GROUP BY d.dno, d.dname;

-- h (self join)
SELECT e1.ename, e2.ename AS supervisor_name
FROM EMP e1
LEFT OUTER JOIN EMP e2 ON e1.supno = e2.eno;
~~~
In (e) use «COUNT(e.eno)», not «COUNT(*)»: an empty department still has one row with a NULL eno, and only COUNT(column) gives 0 for it. The lab writes (h) as «EMP e2 RIGHT OUTER JOIN EMP e1», which is the same thing.`
    },
    {
      title: 'Set operators and LIKE (lecture data)',
      task: `Using WORKS_ON (enum, pnum, role):
1. Projects that have both a Manager and an Assistant.
2. Projects (from PROJECT) with no Manager, using EXCEPT.
3. Employee names whose second letter is "o".`,
      solution: `~~~
SELECT pnum FROM WORKS_ON WHERE role = 'Manager'
INTERSECT
SELECT pnum FROM WORKS_ON WHERE role = 'Assistant';     -- 121, 216

SELECT pnum FROM PROJECT
EXCEPT
SELECT pnum FROM WORKS_ON WHERE role = 'Manager';       -- 135

SELECT ename FROM EMPLOYEE WHERE ename LIKE '_o%';      -- Jones, Doyle
~~~`
    },
  ]
},

/* ------------------------------------------------------------------ */
{
  id: 'db9', week: 8, title: 'Stored procedures and triggers',
  summary: 'T-SQL stored procedures with input and OUTPUT parameters, EXEC, @@ROWCOUNT; AFTER and INSTEAD OF triggers with the inserted and deleted tables; IDENTITY columns; how the MySQL versions differ.',
  notes: `
These notes use the course's **SQL Server (T-SQL)** syntax. If you're writing MySQL (for example in coursework), see the comparison table at the end: the ideas are the same but the syntax is not.

## Stored procedures
A **stored procedure** is one or more SQL statements saved **on the server** under a name, then run on demand. Good for repetitive tasks.

**Advantages**
- **Performance**: precompiled; only the name and parameters cross the network.
- **Reuse**: input and output parameters let one procedure work with different values.
- **Security**: the clauses are fixed, which helps prevent SQL injection.
- **Maintenance**: modular, and the logic lives on the server, so fix it once and every program gets the fix.

**Commands**: «CREATE PROCEDURE», «ALTER PROCEDURE», «DROP PROCEDURE», run with «EXEC» (or «EXECUTE»). The list is in «sys.procedures».

**Two kinds**
- **System** procedures: built in, stored in the master database, prefixed «sp_». «sp_helptext 'objectname'» shows the code of a procedure, trigger or view; «sp_who» shows who is running what.
- **User-defined** procedures: the ones you write.

«SET NOCOUNT ON» at the start stops the "n rows affected" messages; «@@ROWCOUNT» still tells you how many rows the last statement affected.

## Syntax
~~~
CREATE PROCEDURE ProcName (@param1 datatype, @param2 datatype OUTPUT)
AS
BEGIN
    SQL statement(s)
END;

EXEC ProcName @param1 = value, @param2 = @var OUTPUT;
DROP PROCEDURE ProcName;
~~~
- Parameters start with «@» and use the **same data types** as the matching columns.
- Parameters are **input by default**. Write «OUTPUT» **after** the type for one that sends a value back. (The slides' «[INPUT @parameter]» line is just notation; T-SQL has no INPUT keyword.)
- INSERT, UPDATE and DELETE procedures need only input parameters.

## Examples
~~~
-- no parameters
CREATE PROCEDURE GetEmp
AS
SELECT * FROM EMP;

EXEC GetEmp;

-- input parameter
CREATE PROCEDURE GetEnameBySal (@sal decimal(7,2))
AS
SELECT ename FROM EMP WHERE salary > @sal;

EXEC GetEnameBySal @sal = 20000;

-- INSERT
CREATE PROCEDURE InsDept (@dnum tinyint, @dname char(15), @numemp tinyint)
AS
INSERT INTO DEPT VALUES (@dnum, @dname, @numemp);

EXEC InsDept @dnum = 41, @dname = 'finance', @numemp = 0;

-- UPDATE
CREATE PROCEDURE UpdateEmp (@ename char(15), @sal int)
AS
UPDATE EMP SET salary = @sal WHERE ename = @ename;

EXEC UpdateEmp @ename = 'anderson', @sal = 33333;
~~~

## OUTPUT parameters
~~~
CREATE PROCEDURE GetSalByEnum (@enum tinyint, @sal int OUTPUT)
AS
SELECT @sal = salary FROM EMP WHERE enum = @enum;

DECLARE @salary int;
EXEC GetSalByEnum @enum = 111, @sal = @salary OUTPUT;
SELECT @salary;
~~~
The pattern is **DECLARE** a variable, **EXEC** with «OUTPUT» on that argument too, then **SELECT** the variable.

## Triggers
A **trigger** is a special stored procedure that runs **automatically** (fires) when an event happens on a table. You never EXEC it.
- **DML** events: INSERT, UPDATE, DELETE.
- **DDL** events: CREATE, ALTER, DROP.

Uses: archive deleted rows, keep an **audit trail**, automatic updates (e.g. reduce stock when an order is placed), block invalid changes, enforce business rules, notify people.

Commands: «CREATE», «ALTER», «DROP», «ENABLE» and «DISABLE TRIGGER». List them with «SELECT * FROM sys.triggers;».

~~~
CREATE TRIGGER triggername ON table
AFTER | INSTEAD OF  INSERT | UPDATE | DELETE
AS
BEGIN
    SQL statement(s)
END;
~~~
- **AFTER**: runs after the change has happened.
- **INSTEAD OF**: runs in place of the change.

## The inserted and deleted tables
| Operation | «deleted» holds | «inserted» holds |
|---|---|---|
| INSERT | nothing | the new rows |
| DELETE | the removed rows | nothing |
| UPDATE | the **old** values | the **new** values |

They exist only while the trigger runs, and can hold **many rows** if one statement changed many rows.

## Trigger examples
~~~
-- archive deleted accounts
CREATE TRIGGER tr1_ArchiveOnDelete ON ACCOUNT
AFTER DELETE
AS
BEGIN
    INSERT INTO ARCHACC (accnum, custname, balance)
    SELECT accnum, custname, balance FROM deleted;
END;

-- audit balance changes
CREATE TRIGGER tr2_AuditOnUpdate ON ACCOUNT
AFTER UPDATE
AS
BEGIN
    INSERT INTO AUDIT (accnum, old_balance, new_balance)
    SELECT d.accnum, d.balance, i.balance
    FROM deleted d
    JOIN inserted i ON d.accnum = i.accnum;
END;

-- keep a department head count up to date (Lab)
CREATE TRIGGER tr1 ON EMP
AFTER INSERT
AS
BEGIN
    UPDATE DEPT
    SET numemp = (SELECT COUNT(*) FROM EMP WHERE EMP.dnum = DEPT.dnum);
END;
~~~
«INSERT INTO … SELECT … FROM» copies rows from a query instead of typing «VALUES».

## IDENTITY columns (audit tables)
~~~
CREATE TABLE AUDIT (
  id int not null IDENTITY,     -- same as IDENTITY(1,1): start at 1, add 1
  accnum int,
  old smallint,
  new smallint,
  atime datetime,
  CONSTRAINT pk_audit PRIMARY KEY (id));
~~~
SQL Server fills «id» for you, so leave it out of the INSERT column list. «IDENTITY(1000, 2)» starts at 1000 and goes up in 2s. «GETDATE()» gives the current date and time.

## T-SQL vs MySQL
| | SQL Server (this course) | MySQL |
|---|---|---|
| Parameters | «@dnum tinyint», input by default, «@x int OUTPUT» | «IN p_dnum TINYINT», «OUT p_x INT» |
| Run a procedure | «EXEC InsDept @dnum = 41, …» | «CALL InsDept(41, …);» |
| Get an output value | «DECLARE @s int; EXEC P @sal = @s OUTPUT; SELECT @s;» | «CALL P(111, @s); SELECT @s;» |
| Body | «AS BEGIN … END» | «BEGIN … END», wrapped in «DELIMITER //» … «//» in the client |
| Trigger timing | «AFTER» or «INSTEAD OF» | «BEFORE» or «AFTER» |
| Trigger runs | once **per statement** | «FOR EACH ROW» (once per row) |
| Old / new values | «deleted» / «inserted» tables | «OLD.column» / «NEW.column» |
| Current time | «GETDATE()» | «NOW()» |
| Auto number | «IDENTITY» | «AUTO_INCREMENT» |
| Rows affected | «@@ROWCOUNT» | «ROW_COUNT()» |

The audit trigger in MySQL:
~~~
DELIMITER //
CREATE TRIGGER tr2_AuditOnUpdate
AFTER UPDATE ON ACCOUNT
FOR EACH ROW
BEGIN
    INSERT INTO AUDIT (accnum, old_balance, new_balance)
    VALUES (OLD.accnum, OLD.balance, NEW.balance);
END //
DELIMITER ;
~~~

## Watch out: slips in the slides and lab
- Slide 9's comment says it gets the salary of employee 111, but the EXEC passes «@enum = 5».
- Slide 14 and lab triggers tr3 and tr5 use «FROM deleted, inserted» with **no join condition**. That's fine for a one-row update but pairs every old row with every new row when several rows change. Join them on the key, as slide 19 does: «FROM deleted d JOIN inserted i ON d.accnum = i.accnum».
- Lab solution B is broken: it is missing a comma between the parameters and sets «ename = @age». It should be «CREATE PROCEDURE UpdEmp2 (@age tinyint, @enam char(15)) AS UPDATE EMP SET age = @age WHERE ename = @enam;».
- The lab says «SET IDENTITY_INSERT tablename OFF» lets you insert your own id values. It's the other way round: «ON» allows manual values, «OFF» goes back to automatic.
- Slide 4's «[INPUT @parameter]» and «[OUTPUT @parameter]» lines are notation. In real T-SQL there's no INPUT keyword, and OUTPUT goes after the data type.
`,
  cards: [
    ['What is a stored procedure?', 'One or more SQL statements saved on the server under a name and run on demand with EXEC.'],
    ['Four advantages of stored procedures', 'Performance (precompiled, less network traffic), reuse via parameters, security (fixed clauses help stop SQL injection), easier maintenance (modular, logic on the server).'],
    ['How do you run a stored procedure in T-SQL?', 'EXEC ProcName @param = value; (or EXECUTE)'],
    ['How are T-SQL parameters written?', 'With an @ and a data type, e.g. @dnum tinyint. Input by default; add OUTPUT after the type to return a value.'],
    ['Steps to use an OUTPUT parameter', 'DECLARE @var type; EXEC Proc @out = @var OUTPUT; SELECT @var;'],
    ['What prefix do system stored procedures use?', 'sp_ (stored in the master database).'],
    ['What does sp_helptext do?', 'Shows the definition (code) of a procedure, trigger, view or function.'],
    ['What does SET NOCOUNT ON do?', 'Stops the "n rows affected" messages, reducing network traffic.'],
    ['What is @@ROWCOUNT?', 'A system variable holding the number of rows affected by the last statement.'],
    ['What is a trigger?', 'A special stored procedure that fires automatically on a database event such as INSERT, UPDATE or DELETE.'],
    ['Five uses of triggers', 'Archive deleted data, audit trail of changes, automatic updates (e.g. stock), prevent invalid transactions, enforce rules or notifications.'],
    ['AFTER vs INSTEAD OF trigger', 'AFTER runs once the change has happened; INSTEAD OF runs in place of the change.'],
    ['During an UPDATE, what do deleted and inserted hold?', 'deleted holds the old values; inserted holds the new values.'],
    ['During a DELETE, which virtual table has rows?', 'deleted.'],
    ['How do you list the triggers in a SQL Server database?', 'SELECT * FROM sys.triggers;'],
    ['What does IDENTITY do?', 'Generates a number automatically for each new row, starting at 1 and adding 1 by default. IDENTITY(1000,2) starts at 1000 and adds 2.'],
    ['T-SQL function for the current date and time', 'GETDATE()'],
    ['MySQL equivalents of inserted / deleted', 'NEW.column and OLD.column, inside a FOR EACH ROW trigger.'],
    ['How do you run a procedure in MySQL?', 'CALL ProcName(arguments);'],
    ['Copying deleted rows into an archive table', 'INSERT INTO ARCHACC (accnum, balance) SELECT accnum, balance FROM deleted;'],
  ],
  mcq: [
    ['Which correctly runs InsDept in SQL Server?', ["CALL InsDept(41, 'finance', 0);", "EXEC InsDept @dnum = 41, @dname = 'finance', @numemp = 0;", "RUN InsDept 41, 'finance', 0;", "SELECT InsDept(41, 'finance', 0);"], 1, 'T-SQL uses EXEC with @name = value. CALL is MySQL.'],
    ['Where does the OUTPUT keyword go in a T-SQL parameter list?', ['Before the @name', 'After the data type', 'After AS', 'It is not needed'], 1, 'e.g. @sal int OUTPUT. It must also be written in the EXEC call.'],
    ['A stored procedure for an UPDATE needs…', ['Only OUTPUT parameters', 'Input parameters', 'No parameters ever', 'A trigger'], 1, 'It receives the values to use; it returns nothing.'],
    ['Which is NOT an advantage of stored procedures?', ['Precompiled, so faster', 'Less network traffic', 'Helps protect against SQL injection', 'They run automatically when a table changes'], 3, 'That describes a trigger.'],
    ['In an AFTER UPDATE trigger, where are the old values?', ['inserted', 'deleted', 'OLD', 'AUDIT'], 1, 'deleted holds the old row values; inserted holds the new.'],
    ['In an AFTER INSERT trigger, the deleted table…', ['Holds the new rows', 'Is empty', 'Holds the whole table', 'Holds the old rows'], 1, 'An insert removes nothing.'],
    ['A trigger is run by…', ['EXEC triggername', 'CALL triggername', 'The DBMS automatically when its event happens', 'SELECT * FROM sys.triggers'], 2, 'Triggers fire on events; you never call them.'],
    ['Why is FROM deleted, inserted (no join) risky in an audit trigger?', ['It is a syntax error', 'When several rows are updated it pairs every old row with every new row', 'deleted is empty on UPDATE', 'It stops the update'], 1, 'Join on the key: FROM deleted d JOIN inserted i ON d.accnum = i.accnum.'],
    ['An AUDIT table id column is defined int IDENTITY. When you insert an audit row you should…', ['Supply the next id yourself', 'Leave id out of the column list', 'Set id to NULL', 'Use GETDATE() for id'], 1, 'SQL Server generates it.'],
    ['Which shows the code of a stored procedure?', ["EXEC sp_who", "EXEC sp_helptext 'GetEmp'", "SELECT * FROM GetEmp", "DROP PROCEDURE GetEmp"], 1, 'sp_helptext returns an object\'s definition.'],
    ['MySQL trigger syntax differs from T-SQL because MySQL uses…', ['inserted and deleted tables', 'FOR EACH ROW with NEW and OLD', 'INSTEAD OF only', 'EXEC'], 1, 'T-SQL triggers fire once per statement and use the inserted/deleted tables.'],
    ['Which T-SQL variable holds the number of rows the last statement changed?', ['@@ROWCOUNT', 'ROW_COUNT()', '@@IDENTITY', 'COUNT(*)'], 0, 'ROW_COUNT() is the MySQL version.'],
  ],
  blanks: [
    'A stored procedure is run in SQL Server with the {{EXEC|EXECUTE}} command.',
    'T-SQL parameter names begin with the {{@}} symbol.',
    'A parameter that sends a value back is marked {{OUTPUT}} after its data type.',
    'System stored procedures are prefixed {{sp_}}.',
    'In a trigger on UPDATE, the old values are in the {{deleted}} table and the new values in the {{inserted}} table.',
    'An {{AFTER}} trigger runs once the data change has happened; an {{INSTEAD OF}} trigger runs in its place.',
    'A column defined with {{IDENTITY}} gets an automatic number for each new row.',
    'The T-SQL function {{GETDATE()|GETDATE}} returns the current date and time.',
    'In MySQL you run a procedure with {{CALL}} instead of EXEC.',
  ],
  exercises: [
    {
      title: 'Week 9 lab: procedures',
      task: `In the proc3 database, «EMP (enum, ename, salary, age, dnum)» and «DEPT (dnum, dname, numemp)»:
A. Add department 13 'finance' with 0 employees using InsDept.
B. Write UpdEmp2 to change the age of an employee with a given name.
C. Use it to set Smith's age to 42.
D. Write and run GetAcc to show every ACCOUNT row.
E. Write InsAcc and use it to add account 67890 with balance 2500.`,
      solution: `~~~
EXEC InsDept @dnum = 13, @dnam = 'finance', @num = 0;

CREATE PROCEDURE UpdEmp2 (@age tinyint, @enam char(15))
AS
BEGIN
    UPDATE EMP
    SET age = @age
    WHERE ename = @enam
END;

EXEC UpdEmp2 @age = 42, @enam = 'Smith';

CREATE PROCEDURE GetAcc
AS
SELECT * FROM ACCOUNT;

EXEC GetAcc;

CREATE PROCEDURE InsAcc (@ano int, @bal smallint)
AS
BEGIN
    INSERT INTO ACCOUNT VALUES (@ano, @bal)
END;

EXEC InsAcc @ano = 67890, @bal = 2500;
~~~
The posted solution for B has two bugs (no comma between the parameters, and «SET ename = @age»); the version above fixes both.`
    },
    {
      title: 'Week 9 lab: archive and audit triggers',
      task: `F. Create ARCHEMP with the same columns as EMP, and a trigger tr4 that copies deleted EMP rows into it.
G. Create «EMPAUDIT (id, enum, oldsalary, newsalary, changetime)» with id as an IDENTITY column, and a trigger tr5 that records every salary change.
Test both.`,
      solution: `~~~
CREATE TABLE ARCHEMP (
  enum tinyint not null,
  ename char(15),
  salary decimal(7,2),
  age tinyint,
  dnum tinyint,
  CONSTRAINT pk_archemp PRIMARY KEY (enum));

CREATE TRIGGER tr4 ON EMP AFTER DELETE AS
BEGIN
    INSERT INTO ARCHEMP (enum, ename, salary, age, dnum)
    SELECT enum, ename, salary, age, dnum FROM deleted
END;

DELETE FROM EMP WHERE enum = 2;

CREATE TABLE EMPAUDIT (
  id int not null IDENTITY,
  enum tinyint,
  oldsalary decimal(7,2),
  newsalary decimal(7,2),
  changetime datetime,
  CONSTRAINT pk_empaudit PRIMARY KEY (id));

CREATE TRIGGER tr5 ON EMP AFTER UPDATE AS
BEGIN
    INSERT INTO EMPAUDIT (enum, oldsalary, newsalary, changetime)
    SELECT d.enum, d.salary, i.salary, GETDATE()
    FROM deleted d JOIN inserted i ON d.enum = i.enum
END;

UPDATE EMP SET salary = 99999.00 WHERE enum = 1;
~~~
Joining deleted and inserted on «enum» keeps the audit right when one UPDATE changes several rows.`
    },
    {
      title: 'Write it in MySQL',
      task: `Rewrite these two T-SQL objects in MySQL syntax:
1. «CREATE PROCEDURE GetSalByEnum (@enum tinyint, @sal int OUTPUT) AS SELECT @sal = salary FROM EMP WHERE enum = @enum;» and the code to call it for employee 111.
2. The tr4 archive trigger.`,
      solution: `~~~
DELIMITER //
CREATE PROCEDURE GetSalByEnum (IN p_enum TINYINT, OUT p_sal INT)
BEGIN
    SELECT salary INTO p_sal FROM EMP WHERE enum = p_enum;
END //

CREATE TRIGGER tr4
AFTER DELETE ON EMP
FOR EACH ROW
BEGIN
    INSERT INTO ARCHEMP (enum, ename, salary, age, dnum)
    VALUES (OLD.enum, OLD.ename, OLD.salary, OLD.age, OLD.dnum);
END //
DELIMITER ;

CALL GetSalByEnum(111, @s);
SELECT @s;
~~~
Key differences: IN/OUT instead of @ and OUTPUT, «SELECT … INTO», CALL instead of EXEC, FOR EACH ROW with OLD/NEW instead of the deleted table, and DELIMITER around the definitions.`
    },
  ]
},

/* ------------------------------------------------------------------ */
{
  id: 'db10', week: 9, title: 'Database security and GDPR',
  summary: 'Threats to a database, computer-based countermeasures (authorisation, access control, views, backup, integrity, encryption, RAID), GDPR and the DPA 2018, GRANT and REVOKE, and SQL injection.',
  notes: `
## Why security matters
Data is a valuable corporate resource. Some of it is strategic or confidential, and there may be legal, ethical or regulatory duties to protect it. Recent breaches (Manchester Airports Group, Companies House, the PSNI's accidental publication of staff data and its £750k fine) show the cost.

**Database security** is protecting the database against intentional or accidental threats, using computer-based and non-computer-based controls. It guards against:
- theft and fraud
- loss of **confidentiality** (organisational secrets)
- loss of **privacy** (data about individuals)
- loss of **integrity** (correctness)
- loss of **availability**

Organisations have a **Business Continuity Plan** and a **Disaster Recovery Plan**, and databases are central to both.

## Types of threat
| Area | Examples |
|---|---|
| Hardware | Fire, flood, power failure or surge, physical loss or damage |
| Software | Viruses, worms, Trojans, malware |
| Communication | Message interception |
| Users | Unauthorised access (industrial espionage, data protection breaches) |

## Computer-based countermeasures
1. **Authorisation**: granting a right or privilege so a user can legitimately access the system or an object in it. Backed by passwords, keycards, biometrics.
2. **Access control**: granting and revoking privileges. Most DBMSs use **Discretionary Access Control (DAC)** through «GRANT» and «REVOKE». Give users only the privileges their job needs.
3. **Views**: a virtual relation produced on request. Hide columns or rows from users who shouldn't see them.
4. **Backup and recovery**: copy the database and log file to offline storage regularly. **Journalling** keeps a log of all changes so the database can be recovered after a failure.
5. **Integrity**: constraints stop data becoming invalid.
6. **Encryption**: encode data so it can't be read without the decryption key.
7. **RAID** (Redundant Array of Independent Disks): fault-tolerant hardware with redundant components, so the DBMS keeps running if a disk fails.

## SQL for users and privileges
~~~
GRANT SELECT ON EMP TO brian;
GRANT ALL ON Emp_NoSalaries TO PUBLIC;
REVOKE UPDATE ON Emp_NoSalaries FROM PUBLIC;
~~~
Privileges: «SELECT», «INSERT», «UPDATE», «DELETE», «ALL». Revoke anything that isn't needed.

The slide's «CREATE USER 'brian'@'localhost' IDENTIFIED BY 'bananas';» is **MySQL** syntax. In SQL Server you create a login, then a database user for it:
~~~
CREATE LOGIN brian WITH PASSWORD = 'Str0ng!Pass';
CREATE USER brian FOR LOGIN brian;
~~~

## Views for security
~~~
CREATE VIEW Emp_NoSalaries AS
SELECT empnum, ename, deptnum FROM EMP;

SELECT * FROM Emp_NoSalaries;                       -- EMP without salaries
INSERT INTO Emp_NoSalaries VALUES (1011, 'Smith', 2); -- adds to EMP with no salary
~~~
Combine views with GRANT: let most users only SELECT from the view, and only a few change data. **Statistical databases** let people see totals and averages (e.g. census data) without seeing individual records.

## Encryption
- The algorithms are normally public; the **keys** are kept secret.
- **Symmetric**: the same key encrypts and decrypts. Faster, but the key has to be shared, so it's often combined with asymmetric encryption.
- **Asymmetric (public key)**: different keys.
  - **Confidentiality**: encrypt with the public key, only the holder of the secret key can decrypt.
  - **Authenticity** (digital signatures): encrypt with the secret key, anyone can check with the public key.

## SQL injection
Attackers type SQL into a web form so it becomes part of the query.
~~~
SELECT * FROM users WHERE name = 'tom' AND password = '' OR '1'='1';
~~~
Typing «' OR '1'='1» as the password makes the WHERE always true, so the query returns rows without a valid password.

Defences:
- Validate input strictly: limit length, exclude characters, check patterns with regular expressions.
- Use **parameterised queries** («?» placeholders, as in the Week 12 pyodbc lab) or **stored procedures**, so input is treated as a value, never as SQL.
- Give the application's database account only the privileges it needs.

## Legal requirements (UK)
- **UK GDPR** and the **Data Protection Act 2018** (the UK's implementation of GDPR).
- **Freedom of Information Act**: public access to information held by public authorities.
- Sector rules, e.g. banks must produce detailed financial records for regulators.

## The seven GDPR principles (Article 5)
1. **Lawfulness, fairness and transparency**
2. **Purpose limitation**: collected for specified, explicit, legitimate purposes only
3. **Data minimisation**: adequate, relevant, limited to what's needed
4. **Accuracy**: kept accurate and up to date; errors fixed or erased without delay
5. **Storage limitation**: kept in identifiable form no longer than needed
6. **Integrity and confidentiality**: appropriate security against unauthorised processing, loss or damage
7. **Accountability**: the controller must be able to **demonstrate** compliance

**Database implications**: accuracy and storage limitation drive input validation, transaction management, backup and recovery, and archiving policy. Integrity and confidentiality need security that fits the sensitivity of the data, clear responsibility, physical and technical controls, trained staff and a breach-response process.

## GDPR terms
| Term | Meaning |
|---|---|
| **Data controller** | Decides the purposes and means of processing personal data |
| **Data processor** | Processes personal data on the controller's behalf |
| **Data subject** | The person the data is about |
| **Personal data** | Any information that can directly or indirectly identify a person |
| **Sensitive (special category) data** | Racial or ethnic origin, political opinions, religious or philosophical beliefs, trade union membership, health, sex life or sexual orientation, genetic and biometric data |
| **Personal data breach** | Accidental or unlawful access, loss, destruction or misuse of personal data. Must be reported to the ICO (the DPA 1998 didn't require this) |
| **Data Protection Officer** | Oversees data protection compliance; a legal requirement in some organisations |
| **ICO** | Information Commissioner's Office, the UK regulator |

GDPR came into force on **25 May 2018**, replacing the 1995 EU directive (in the UK, the DPA 1998). It includes a **right to be forgotten**, covers non-EU companies processing EU residents' data, and allows fines of up to **€20 million or 4% of worldwide turnover**, whichever is greater.

## Watch out: slips in the lecture
- One slide says "authorization is the mechanism that determines whether a user is who he or she claims to be". That is **authentication**. Authorisation decides what an authenticated user is **allowed to do**.
- The second SQL injection example has a typo («name= = ''»). The idea is that «' OR '1'='1» in both boxes makes the whole WHERE true.
`,
  cards: [
    ['Database security', 'Protecting the database against intentional or accidental threats using computer-based and non-computer-based controls.'],
    ['Five losses security guards against', 'Theft and fraud; loss of confidentiality; loss of privacy; loss of integrity; loss of availability.'],
    ['Four categories of threat', 'Hardware (fire, flood, power), software (malware), communication (interception), users (unauthorised access).'],
    ['Seven computer-based countermeasures', 'Authorisation, access control, views, backup and recovery, integrity, encryption, RAID.'],
    ['Authentication vs authorisation', 'Authentication checks who you are (password, biometrics). Authorisation decides what you are allowed to do.'],
    ['Discretionary Access Control (DAC)', 'Access control by granting and revoking privileges, using GRANT and REVOKE.'],
    ['Give brian read access to EMP', 'GRANT SELECT ON EMP TO brian;'],
    ['Remove UPDATE from everyone on a view', 'REVOKE UPDATE ON Emp_NoSalaries FROM PUBLIC;'],
    ['How do views help security?', 'They show only some columns or rows, and permissions can be granted on the view rather than the base table.'],
    ['What is journalling?', 'Keeping a log of all changes to the database so it can be recovered after a failure.'],
    ['What is RAID for?', 'Fault tolerance: redundant disks let the DBMS keep running if one fails.'],
    ['Symmetric vs asymmetric encryption', 'Symmetric uses one key for both (faster). Asymmetric uses a public and a private key.'],
    ['Public key encryption for confidentiality', 'Encrypt with the public key; only the secret key holder can decrypt.'],
    ['Digital signatures use which key to encrypt?', 'The secret (private) key; anyone checks with the public key.'],
    ['What is SQL injection?', 'Putting malicious SQL into input fields so it becomes part of the query, e.g. \' OR \'1\'=\'1.'],
    ['Defences against SQL injection', 'Validate input (length, characters, patterns), use parameterised queries or stored procedures, least privilege.'],
    ['The seven GDPR principles', 'Lawfulness, fairness and transparency; purpose limitation; data minimisation; accuracy; storage limitation; integrity and confidentiality; accountability.'],
    ['Data controller vs data processor', 'The controller decides why and how data is processed; the processor processes it on the controller\'s behalf.'],
    ['Data subject', 'The person the personal data is about.'],
    ['Maximum GDPR fine', '€20 million or 4% of worldwide annual turnover, whichever is greater.'],
    ['UK law implementing GDPR', 'The Data Protection Act 2018.'],
    ['Who is the UK data protection regulator?', 'The Information Commissioner\'s Office (ICO).'],
    ['When did GDPR come into force?', '25 May 2018.'],
  ],
  mcq: [
    ['Which is authentication rather than authorisation?', ['Granting SELECT on EMP to a user', 'Checking a password at login', 'Revoking UPDATE from PUBLIC', 'Letting managers see salaries'], 1, 'Authentication confirms identity; authorisation sets what that identity may do.'],
    ['GRANT and REVOKE are examples of…', ['Mandatory access control', 'Discretionary access control', 'Encryption', 'Journalling'], 1, 'Most DBMSs use DAC through GRANT and REVOKE.'],
    ['Which GDPR principle says collect only the data you need?', ['Purpose limitation', 'Data minimisation', 'Storage limitation', 'Accuracy'], 1, 'Adequate, relevant and limited to what is necessary.'],
    ['Deleting customer records once they are no longer needed supports which principle?', ['Storage limitation', 'Accountability', 'Lawfulness', 'Data minimisation'], 0, 'Don\'t keep identifiable data longer than necessary.'],
    ['Which principle requires the controller to be able to demonstrate compliance?', ['Transparency', 'Integrity and confidentiality', 'Accountability', 'Accuracy'], 2, 'Article 5(2).'],
    ['A company that runs payroll for another firm, following its instructions, is a…', ['Data controller', 'Data processor', 'Data subject', 'DPO'], 1, 'It processes data on the controller\'s behalf.'],
    ['Which is special category (sensitive) personal data?', ['Postcode', 'Health information', 'Job title', 'Email address'], 1, 'Health, ethnicity, religion, politics, union membership, sexuality, genetic and biometric data.'],
    ['Entering \' OR \'1\'=\'1 as a password works because…', ['It is the default admin password', 'The WHERE clause becomes always true', 'It deletes the users table', 'It encrypts the query'], 1, 'OR \'1\'=\'1\' is always true, so rows come back without a valid password.'],
    ['Which best prevents SQL injection?', ['Longer passwords', 'Parameterised queries with placeholders', 'RAID', 'Using SELECT *'], 1, 'Input is passed as a value, never spliced into the SQL text.'],
    ['RAID protects mainly against…', ['SQL injection', 'Disk failure', 'Unauthorised access', 'Lost updates'], 1, 'Redundant disks give fault tolerance.'],
    ['For a digital signature, the sender encrypts with…', ['The receiver\'s public key', 'Their own private key', 'A shared symmetric key only', 'No key'], 1, 'Anyone can verify with the sender\'s public key.'],
    ['CREATE USER \'brian\'@\'localhost\' IDENTIFIED BY \'bananas\'; is written for…', ['SQL Server', 'MySQL', 'Both', 'Neither'], 1, 'SQL Server uses CREATE LOGIN … WITH PASSWORD then CREATE USER … FOR LOGIN.'],
    ['Maximum GDPR fine?', ['£500,000', '€20m or 4% of worldwide turnover, whichever is greater', '€10m flat', '1% of UK turnover'], 1, 'Whichever is greater.'],
  ],
  blanks: [
    'Most DBMSs provide {{Discretionary Access Control|DAC}} through the GRANT and REVOKE commands.',
    'To take a privilege away, use {{REVOKE}}.',
    'Keeping a log of all changes for recovery is called {{journalling|journaling}}.',
    '{{RAID}} uses redundant disks so the DBMS keeps running if one fails.',
    '{{Symmetric}} encryption uses the same key to encrypt and decrypt.',
    'The GDPR principle of {{data minimisation}} means collecting only what is necessary.',
    'The person that personal data is about is the data {{subject}}.',
    'In the UK, GDPR is implemented by the Data Protection Act {{2018}}.',
    'Breaches must be reported to the {{ICO|Information Commissioner\'s Office|Information Commissioner}}.',
    'Typing \' OR \'1\'=\'1 into a login box is an example of SQL {{injection}}.',
  ],
  exercises: [
    {
      title: 'Lock down an employee table',
      task: `EMP (empnum, ename, salary, deptnum). Write SQL so that:
1. Everyone can read employee details except salaries.
2. Only the user hr_admin can see and change salaries.
3. Nobody else can update through the view.`,
      solution: `~~~
CREATE VIEW Emp_NoSalaries AS
SELECT empnum, ename, deptnum FROM EMP;

GRANT SELECT ON Emp_NoSalaries TO PUBLIC;
GRANT SELECT, UPDATE ON EMP TO hr_admin;
REVOKE INSERT, UPDATE, DELETE ON Emp_NoSalaries FROM PUBLIC;
~~~
Nobody but hr_admin is granted anything on EMP itself, so the view is the only way in for everyone else.`
    },
    {
      title: 'Match the GDPR principle',
      task: `Which principle does each break?
1. A gym keeps ex-members' bank details for ten years "just in case".
2. A sign-up form for a newsletter asks for date of birth and religion.
3. Customer addresses are never updated after people move.
4. Data collected for orders is sold to a marketing firm without telling customers.
5. A firm can't show the ICO any record of how it protects data.`,
      solution: `1. **Storage limitation**
2. **Data minimisation** (and religion is special category data)
3. **Accuracy**
4. **Purpose limitation** (and lawfulness, fairness and transparency)
5. **Accountability**`
    },
  ]
},

/* ------------------------------------------------------------------ */
{
  id: 'db11', week: 10, title: 'Transaction management',
  summary: 'What a transaction is, ACID properties, the lost update and uncommitted dependency problems, schedules and serializability, shared and exclusive locks, and recovery with logs and checkpoints.',
  notes: `
## What is a transaction?
A **transaction** is a logical unit of work: one action or a series of actions, by a user or program, that reads or updates the database. It takes the database from one **consistent state** to another, though consistency may be broken part-way through.

Example: transferring £100 from A10 to A25 is **two** UPDATEs that must succeed or fail together.
~~~
UPDATE ACCOUNT SET balance = balance - 100 WHERE account_num = 'A10';
UPDATE ACCOUNT SET balance = balance + 100 WHERE account_num = 'A25';
~~~
If the first works and the second fails, £100 vanishes. Adding an order (new customer, order row, order lines) is another multi-statement transaction.

## Outcomes
- **Committed**: success; the database reaches a new consistent state.
- **Aborted**: failure; the database is **rolled back** to the state before the transaction started.

States: **Active → Partially committed → Committed**, or **Active / Partially committed → Failed → Aborted**.

In T-SQL:
~~~
BEGIN TRANSACTION;
  UPDATE ACCOUNT SET balance = balance - 100 WHERE account_num = 'A10';
  UPDATE ACCOUNT SET balance = balance + 100 WHERE account_num = 'A25';
COMMIT;          -- or ROLLBACK; to undo both
~~~

## ACID
| Property | Meaning | Bank transfer example |
|---|---|---|
| **Atomicity** | All or nothing | If the system fails after the debit, the money goes back to A10 (rollback) |
| **Consistency** | From one consistent state to another | The total across all accounts stays the same |
| **Isolation** | Partial effects aren't visible to other transactions | A teller can't see the balance mid-withdrawal |
| **Durability** | Committed changes survive later failures | Transaction logs can re-create committed work after a crash |

## Concurrency
Multi-user DBMSs **interleave** transactions to share the processor and maximise throughput. Each transaction may be correct on its own, yet interleaving can give wrong results. **Concurrency control** manages simultaneous operations so they don't interfere.

## Lost update problem
Stock level 10. TA sells 3, TB sells 5.

| Time | TA | TB |
|---|---|---|
| t1 | Read R (10) | |
| t2 | | Read R (10) |
| t3 | Update R = 7 | |
| t4 | | Update R = 5 |

Final value 5; it should be 2. **TA's update is lost** because TB overwrote it.

## Uncommitted dependency (dirty read)
| Time | TA | TB |
|---|---|---|
| t1 | | Update R = 10 − 5 = 5 |
| t2 | Read R (5) | |
| t3 | Update R = 5 − 3 = 2 | |
| t4 | | ROLLBACK (R back to 10) |

TA used a value that was **never committed**. TA's result is wrong and has to be redone.

## Schedules and serializability
- A **schedule** is the sequence of operations from concurrent transactions, keeping each transaction's own order.
- **Serial**: one transaction finishes before the next starts. Always correct, but slow.
- **Non-serial**: operations are interleaved.
- **Serializable**: a non-serial schedule that gives the **same result as some serial schedule**. That's the goal: the speed of interleaving with the correctness of serial execution.

## Locking
Aims: prevent interference (enforce serializability) **and** allow as much concurrency as possible.

| Lock | Holder can | Others can |
|---|---|---|
| **Shared** (read) | Read only | Also take shared locks and read |
| **Exclusive** (write) | Read and update | Nothing: not even read |

- **Granularity**: lock a record, page, table or whole database. Bigger locks are easier to manage but allow less concurrency.
- The **transaction manager** keeps a **lock table**: a transaction asks for a lock, gets it if nobody else holds a conflicting one, otherwise waits; locks are released when the transaction ends.

**Locking fixes lost update**: TA locks R, TB's request is denied and it waits until TA finishes. The two are effectively serialised. If they touch **different** records, neither waits.

**Locking fixes uncommitted dependency**: TB locks R while updating; TA waits; TB rolls back and releases the lock; TA then reads the original value 10.

## Recovery
Recovery tools:
- **Backups**: periodic copies of some or all of the database, used after **media failure**.
- **Transaction log**: every transaction with **before** and **after** values.
- **Checkpoints**: periodically force the database buffers and log to disk and record which transactions are active.

| Operation | Log holds |
|---|---|
| INSERT | after value only |
| DELETE | before value only |
| UPDATE | before and after |
| SELECT | nothing (no change) |

- **UNDO (rollback)**: put back the before values, working **backwards**. Undo an insert by deleting; undo a delete by inserting.
- **REDO**: reapply the after values.

## After a system failure (course model)
Run the log backwards from the failure to the last checkpoint:
| Class | Transaction | Action |
|---|---|---|
| 1 | Finished **before** the checkpoint | None (already on disk) |
| 2 | **Active across** the checkpoint | **Undo** then **redo** |
| 3 | Started **after** the checkpoint | **Redo** |

## After a media failure
Restore the last **backup**, then use the log to **redo** transactions that completed after the backup.

## Watch out
- The course's checkpoint rule is a simplification. In Connolly & Beggs (and in real DBMSs) transactions that were **still running when the system failed** are undone, and transactions that **committed after the checkpoint** are redone. Use the course version in this module's assessments.
- The serializability slide says it lets transactions run "without interleaving one another". It means interleaved transactions behave **as if** they hadn't been interleaved.
`,
  cards: [
    ['What is a transaction?', 'A logical unit of work: one or more reads or updates that take the database from one consistent state to another.'],
    ['Two outcomes of a transaction', 'Committed (new consistent state) or aborted (rolled back to the state before it started).'],
    ['ACID', 'Atomicity, Consistency, Isolation, Durability.'],
    ['Atomicity', 'All or nothing: every operation happens or none does.'],
    ['Consistency', 'A transaction takes the database from one consistent state to another.'],
    ['Isolation', 'Partial effects of an incomplete transaction are not visible to others.'],
    ['Durability', 'Committed changes are permanent and survive later failures.'],
    ['Lost update problem', 'Two transactions read the same value and both update it; the second overwrites the first, so the first update is lost.'],
    ['Uncommitted dependency', 'A transaction uses a value written by another transaction that is later rolled back (a dirty read).'],
    ['Serial schedule', 'Transactions run one after another with no interleaving. Always correct but inefficient.'],
    ['Serializable schedule', 'An interleaved schedule that produces the same result as some serial schedule.'],
    ['Shared lock', 'Read only. Several transactions can hold shared locks on the same item.'],
    ['Exclusive lock', 'Read and update. No other transaction can even read the item.'],
    ['Lock granularity', 'The size of what is locked: record, page, table or database. Larger is simpler but allows less concurrency.'],
    ['What does the transaction manager keep to control locks?', 'A lock table recording which transactions hold locks on which items.'],
    ['Three recovery components', 'Backups, the transaction log (before and after values), checkpoints.'],
    ['What is a checkpoint?', 'A point where buffers and the log are forced to disk and active transactions are recorded.'],
    ['What does the log hold for INSERT, DELETE and UPDATE?', 'INSERT: after value. DELETE: before value. UPDATE: both.'],
    ['UNDO vs REDO', 'UNDO puts back the before values (rollback); REDO reapplies the after values.'],
    ['Course recovery rule: transaction active over the last checkpoint', 'Undo it, then redo it.'],
    ['Course recovery rule: transaction started after the last checkpoint', 'Redo it.'],
    ['Recovering from media failure', 'Restore the last backup, then redo the transactions in the log that completed since.'],
    ['T-SQL commands for a transaction', 'BEGIN TRANSACTION … COMMIT; or ROLLBACK;'],
  ],
  mcq: [
    ['A transfer debits A10 but the system crashes before crediting A25. Which property requires the debit to be undone?', ['Atomicity', 'Isolation', 'Durability', 'Consistency only'], 0, 'All or nothing.'],
    ['A teller must not see a balance mid-withdrawal. Which property?', ['Atomicity', 'Consistency', 'Isolation', 'Durability'], 2, 'Partial effects are hidden from other transactions.'],
    ['A committed order must survive a power cut. Which property?', ['Atomicity', 'Durability', 'Isolation', 'Consistency'], 1, 'Committed changes are permanent.'],
    ['Stock is 10. TA reads 10, TB reads 10, TA writes 7, TB writes 5. This is…', ['Uncommitted dependency', 'Lost update', 'Deadlock', 'A serial schedule'], 1, 'TA\'s update is overwritten; the right answer was 2.'],
    ['TB updates R, TA reads the new value, then TB rolls back. This is…', ['Lost update', 'Uncommitted dependency', 'Media failure', 'A checkpoint'], 1, 'TA depended on an uncommitted value.'],
    ['A non-serial schedule is serializable if…', ['It has no reads', 'It gives the same result as some serial schedule', 'It uses table locks', 'It runs on one processor'], 1, 'That is the definition.'],
    ['TA holds a shared lock on R. TB asks for a shared lock on R. Result?', ['Denied', 'Granted', 'TA is aborted', 'TB gets an exclusive lock'], 1, 'Reads don\'t conflict.'],
    ['TA holds an exclusive lock on R. TB asks to read R. Result?', ['Granted', 'Denied: TB waits', 'TB reads the old value', 'TA is rolled back'], 1, 'An exclusive lock blocks even reads.'],
    ['Locking a whole table instead of single records…', ['Increases concurrency', 'Reduces concurrency but is simpler', 'Removes the need for a log', 'Prevents media failure'], 1, 'Coarser granularity, less concurrency.'],
    ['What does the log record for a DELETE?', ['Only the after value', 'Only the before value', 'Both', 'Nothing'], 1, 'The row\'s old value is needed to undo it.'],
    ['Under the course rule, a transaction that started after the last checkpoint must be…', ['Ignored', 'Undone only', 'Redone', 'Undone then redone'], 2, 'None of its updates reached disk.'],
    ['Under the course rule, a transaction active across the last checkpoint must be…', ['Ignored', 'Undone then redone', 'Redone only', 'Deleted from the log'], 1, 'Some of its updates may be on disk.'],
    ['After a disk is destroyed, recovery starts by…', ['Running the log backwards to the checkpoint', 'Restoring the last backup', 'Rolling back every transaction', 'Rebuilding indexes'], 1, 'Then redo the logged transactions since the backup.'],
  ],
  blanks: [
    'ACID stands for Atomicity, Consistency, {{Isolation}} and Durability.',
    '{{Atomicity}} is the "all or nothing" property.',
    'When an update is overwritten by another transaction, this is the {{lost update}} problem.',
    'A schedule with no interleaving is called {{serial}}.',
    'An interleaved schedule that gives the same result as a serial one is {{serializable|serialisable}}.',
    'A {{shared}} lock allows reading only; an {{exclusive}} lock allows reading and updating.',
    'To undo changes, the DBMS uses the {{before}} values in the log.',
    'A {{checkpoint}} forces the buffers and the log to disk.',
    'After media failure, restore the last {{backup}} and redo the logged transactions.',
    'In T-SQL, {{ROLLBACK}} undoes a transaction and {{COMMIT}} makes it permanent.',
  ],
  exercises: [
    {
      title: 'Spot the problem',
      task: `Balance starts at £500. Say what goes wrong and what the right final value is.
1. T1 reads 500. T2 reads 500. T1 adds 100 and writes 600. T2 subtracts 50 and writes 450.
2. T1 adds 100 and writes 600. T2 reads 600, subtracts 50 and writes 550. T1 rolls back.
3. How would locking prevent each one?`,
      solution: `1. **Lost update.** T1's deposit is overwritten. It should be **550**.
2. **Uncommitted dependency.** T2 used T1's uncommitted 600. After the rollback the balance should be **450** (500 − 50); T2's 550 is wrong and must be redone.
3. In (1) T1 gets an exclusive lock, T2 waits until T1 finishes, then reads 600 and writes 550. In (2) T1's exclusive lock makes T2 wait; T1 rolls back and releases the lock; T2 then reads 500 and writes 450.`
    },
    {
      title: 'Recovery after a crash',
      task: `A checkpoint was taken at 10:00 and the system failed at 10:20.
- T1 ran 09:40 to 09:55
- T2 ran 09:50 to 10:10
- T3 started 09:58 and was still running at 10:20
- T4 ran 10:05 to 10:15
- T5 started 10:12 and was still running at 10:20
Using the course's rules, what happens to each?`,
      solution: `- **T1**: finished before the checkpoint, so **no action**.
- **T2** and **T3**: active across the checkpoint, so **undo then redo**.
- **T4** and **T5**: started after the checkpoint, so **redo**.

(Textbook DBMSs would instead undo T3 and T5, which never committed, and redo T2 and T4.)`
    },
    {
      title: 'Write the log',
      task: `Write the log entries (operation, before value, after value) for:
1. Inserting account A30 with balance 0.
2. Moving £100 from A10 (£1000) to A25 (£1000).
3. Deleting A30.`,
      solution: `| Op | Before | After |
|---|---|---|
| INSERT A30 | none | A30, 0 |
| BEGIN TRANSACTION | | |
| UPDATE A10 | A10, 1000 | A10, 900 |
| UPDATE A25 | A25, 1000 | A25, 1100 |
| END TRANSACTION | | |
| DELETE A30 | A30, 0 | none |

To roll back the transfer, work backwards: set A25 back to 1000, then A10 back to 1000.`
    },
  ]
},

/* ------------------------------------------------------------------ */
{
  id: 'db12', week: 11, title: 'Storage structures',
  summary: 'Physical design and disk access, pages and records, file organisations: heap, sequential, hash, ISAM and B+ trees, binary search, and choosing a structure.',
  notes: `
## Physical database design
Choosing how tables are **stored on disk**. The goals are efficiency and performance: store records efficiently and retrieve them as fast as possible. You need to know the common queries and how often they run.

## Disk access
- **Disk access time = seek time + rotational delay.**
  - **Seek time**: moving the head to the right track.
  - **Rotational delay**: waiting for the block to spin under the head.
- Disk is far slower than main memory, so the main performance aim is to **minimise disk accesses (I/Os)**.

## Pages and records
- A **page** (or **block**) is the smallest unit of disk access. It holds several records.
- **Physical record**: the unit transferred between disk and memory (a page).
- **Logical record**: one database row (a set of attribute values).
- The **file manager** (OS or DBMS) works with stored records and files; the **disk manager** (OS) does the physical I/O with page addresses.
- A database is a collection of files; a file is a collection of blocks; a block is a collection of records.

## Fixed vs variable length records
| | Fixed length | Variable length |
|---|---|---|
| Example | All «char» columns, e.g. 400 bytes each | Includes «text» or «varchar» |
| Pro | Easy to calculate where each record starts | Uses only the space needed |
| Con | Wastes space | Harder to find a record (block header stores offsets) |

## File organisations
**Heap (pile)**
- New records go at the **end**, in no order; when a block is full, use a new one.
- Very fast inserts; finding a record means scanning every block. Fine for small tables and bulk loading.

**Sequential (sorted)**
- Records kept in key order. **Physical sequence**: stored in order, so inserting means re-sorting. **Logical sequence**: linked in order by pointers, so inserting means redirecting pointers.
- Great for processing most records at once (e.g. a payroll run) and for range searches; slow inserts.
- Allows **binary search**.

**Hash**
- A **hash function** on a key field gives the address of the block (bucket) to store or find the record.
- Usually **one disk read** to find a record by exact key. Useless for ranges or in-order processing.
- **Collision**: two keys hash to the same bucket. When the bucket is full, use an **overflow block** linked by a pointer (chaining), which costs an extra read.

Example: «h(key) = key MOD 5», 5 buckets of 2 records. Insert 12, 7, 23, 15, 18, 22:
| Bucket | Keys |
|---|---|
| 0 | 15 |
| 1 | |
| 2 | 12, 7 → overflow: 22 |
| 3 | 23, 18 |
| 4 | |

**ISAM (Indexed Sequential Access Method)**
- Records sorted in blocks, plus a small **index** holding the highest key in each block.
- Find a record: look up the index, read that one block. E.g. find 31 with index ≤20 → B1, ≤40 → B2, ≤60 → B3: read B2. Two reads.
- The index is **static**; new records that don't fit go to an **overflow area**, which slows searches until the file is reorganised.

**B-tree / B+ tree**
- A balanced tree of nodes. In a **B+ tree** the records (or pointers to them) are all in the **leaf** nodes, which are linked in sorted order; the internal nodes only guide the search.
- Few disk reads to find any record, and very fast range searches along the linked leaves.
- Grows and shrinks automatically; **rebalancing** means overflow is never a problem. Some maintenance overhead.

## Tree terms
- **Root**: the top node. **Leaf**: a node with no children.
- **Depth**: the number of levels from root to leaf. **Balanced**: every leaf is at the same depth.
- **Order (degree) n**: the maximum number of children per node.
- In a B-tree of order n, every node except the root and leaves has between **⌈n/2⌉ and n** children; a non-root, non-leaf root must have at least 2.
- A non-leaf node holds **one fewer key than pointers**.

## Binary search
On a sorted file: look at the middle record, then the middle of the half that must contain the key, and so on, halving each time.
- Sequential search averages **n/2** reads.
- Binary search takes about **log₂ n**: about 10 reads for 1,000 records, 20 for a million.
- For small files sequential can be quicker (less overhead); for more than about 100 records binary search wins.

## Choosing a structure
| Structure | Find one | Range search | Insert | Best for |
|---|---|---|---|---|
| Heap | Slow (scan) | Slow | Very fast | Small tables, bulk loading |
| Sequential | Binary search | Fast | Slow | Batch jobs like payroll |
| Hash | Fastest (≈1 read) | Poor | Fast (watch collisions) | Exact-match lookups |
| ISAM | Fast via index | Fast | Overflow slows it | Mostly static data |
| B+ tree | Fast (few reads) | Very fast | Good | Large, changing tables |

**No single structure is best.** Choose by table size, the kind of search (exact or range) and how often the data changes.

## Indexes in SQL
The slide's «CREATE INDEX indexname ON tablename (columnname) USING BTREE|HASH» is **MySQL** syntax. In SQL Server:
~~~
CREATE INDEX ix_emp_dno ON EMP (dno);                  -- nonclustered B-tree by default
CREATE CLUSTERED INDEX ix_emp_eno ON EMP (eno);        -- rows stored in this order
~~~
SQL Server's normal indexes are B+ trees; a primary key gets a clustered index by default.

## Watch out: slips in the slides
- Slide 17 says "a **root** having no children is called a leaf node". It should say any **node** with no children is a leaf.
- The hash slide's pros and cons are muddled: "inefficient for large databases" is copied from the heap slide. Hashing's real weaknesses are **range queries** and **collisions**.
- In the hash diagram, 22 is drawn near bucket 4 but it is **bucket 2's overflow** (22 MOD 5 = 2).
`,
  cards: [
    ['Disk access time =', 'Seek time + rotational delay.'],
    ['Seek time', 'Time to move the disk head to the right track.'],
    ['Rotational delay', 'Time waiting for the block to rotate under the head.'],
    ['Main performance objective in physical design', 'Minimise the number of disk accesses (I/Os).'],
    ['Smallest unit of disk access', 'A page (block), which holds several records.'],
    ['Physical vs logical record', 'Physical: the page transferred between disk and memory. Logical: one row of attribute values.'],
    ['Fixed vs variable length records', 'Fixed: easy to locate, wastes space. Variable: saves space, harder to locate (needs offsets).'],
    ['Heap file', 'Records added at the end in no order. Fast inserts, slow searches.'],
    ['Sequential file', 'Records kept in key order. Good for batch processing and ranges; inserts are slow.'],
    ['Hash file', 'A hash function on the key gives the bucket address. Fastest exact-match lookup, poor for ranges.'],
    ['Hash collision', 'Two keys hash to the same bucket. A full bucket overflows into a linked overflow block (chaining).'],
    ['Which bucket does key 22 go to with h(key) = key MOD 5?', 'Bucket 2.'],
    ['ISAM', 'Sorted blocks plus a static index of the highest key per block. Overflow area slows it as it fills.'],
    ['B+ tree', 'Balanced tree; data in sorted, linked leaf nodes; internal nodes guide the search. Good for large, changing tables.'],
    ['Why is overflow not a problem for B-trees?', 'They rebalance themselves on insert and delete.'],
    ['Leaf node', 'A node with no children.'],
    ['Balanced tree', 'Every path from root to leaf has the same depth.'],
    ['Children per node in a B-tree of order n', 'Between ⌈n/2⌉ and n (except the root and leaves).'],
    ['Average sequential search cost', 'n/2 reads.'],
    ['Binary search cost', 'About log₂ n reads, e.g. about 20 for a million records.'],
    ['Best structure for exact-match lookups', 'Hashing.'],
    ['Best structure for large, frequently updated tables', 'B+ tree.'],
    ['SQL Server index syntax', 'CREATE [CLUSTERED|NONCLUSTERED] INDEX name ON table (column); (USING BTREE/HASH is MySQL).'],
  ],
  mcq: [
    ['Disk access time is made of…', ['Seek time + rotational delay', 'CPU time + seek time', 'Rotational delay + network time', 'Read time + write time'], 0, 'Moving the head, then waiting for the block.'],
    ['The main objective of physical design is to…', ['Minimise disk accesses', 'Use the least RAM', 'Avoid indexes', 'Store fixed-length records only'], 0, 'Disk access is the slowest part of a query.'],
    ['Which organisation gives the fastest single-record lookup by exact key?', ['Heap', 'Sequential', 'Hash', 'ISAM'], 2, 'Usually one disk read.'],
    ['Which is worst for "all employees with salary between 20000 and 30000"?', ['B+ tree on salary', 'Sequential file sorted by salary', 'Hash on salary', 'ISAM on salary'], 2, 'Hashing scatters neighbouring values across buckets.'],
    ['h(key) = key MOD 5. Which keys collide with 12?', ['15 and 23', '7 and 22', '18 and 23', '13 and 14'], 1, '7 MOD 5 = 2, 22 MOD 5 = 2, same as 12.'],
    ['A bucket is full and a new key hashes to it. The record goes…', ['Into the next empty bucket at random', 'Into an overflow block linked by a pointer', 'Nowhere: the insert fails', 'Into bucket 0'], 1, 'Chaining; finding it now costs an extra read.'],
    ['Why does ISAM slow down over time?', ['The index grows too big for memory', 'New records pile up in the overflow area because the index is static', 'Hash collisions', 'The tree becomes unbalanced'], 1, 'The file needs reorganising.'],
    ['Which structure rebalances itself so overflow is not a problem?', ['ISAM', 'Heap', 'B-tree', 'Sequential'], 2, 'That is why it suits dynamic tables.'],
    ['In a B+ tree the actual records (or pointers to them) are in…', ['The root only', 'Internal nodes only', 'The leaf nodes', 'An overflow area'], 2, 'Leaves are linked in key order, which makes range searches fast.'],
    ['A sorted file has 1,024 records. Roughly how many reads does a binary search need at most?', ['512', '100', '10', '1'], 2, '2^10 = 1024.'],
    ['Best choice for a small table loaded in bulk and rarely searched?', ['Heap', 'Hash', 'B+ tree', 'ISAM'], 0, 'Inserts are fastest and the table is small.'],
    ['CREATE INDEX ix ON EMP (dno) USING HASH; is the syntax of…', ['SQL Server', 'MySQL', 'Both', 'Neither'], 1, 'SQL Server uses CREATE [CLUSTERED|NONCLUSTERED] INDEX.'],
  ],
  blanks: [
    'Disk access time = {{seek time}} + rotational delay.',
    'The smallest unit of disk access is a {{page|block}}.',
    'In a {{heap|pile}} file, new records are added at the end in no particular order.',
    'When two keys hash to the same bucket it is called a {{collision}}.',
    'With h(key) = key MOD 5, key 23 goes to bucket {{3}}.',
    'ISAM stands for Indexed {{Sequential}} Access Method.',
    'A node with no children is a {{leaf}} node.',
    'A tree where every leaf is at the same depth is {{balanced}}.',
    'A sequential search of n records takes about {{n/2}} reads on average.',
    'For large, frequently changing tables the best structure is usually a {{B+ tree|B-tree|B tree|B+tree}}.',
  ],
  exercises: [
    {
      title: 'Hash it',
      task: `h(key) = key MOD 7, 7 buckets (0 to 6), 2 records per bucket, overflow by chaining.
Insert 14, 21, 9, 16, 30, 23, 35.
1. Which bucket does each go to?
2. Which records end up in overflow?
3. How many reads does it take to find 35?`,
      solution: `1. 14 → 0, 21 → 0, 9 → 2, 16 → 2, 30 → 2, 23 → 2, 35 → 0.
2. Bucket 0 holds 14 and 21, so **35** overflows. Bucket 2 holds 9 and 16, so **30 and 23** overflow.
3. **2 reads**: bucket 0, then its overflow block.`
    },
    {
      title: 'Pick a structure',
      task: `Choose heap, sequential, hash, ISAM or B+ tree for each, and say why.
1. A library looks up books only by exact ISBN.
2. An online shop's order table grows by thousands of rows a day and is searched by date range.
3. A month-end payroll run processes every employee in employee-number order.
4. A one-off import of 50,000 log lines that will be summarised once.
5. A product catalogue that changes twice a year and is searched by product code range.`,
      solution: `1. **Hash** on ISBN: exact match, about one read.
2. **B+ tree** on date: large, growing, and needs range searches; it rebalances.
3. **Sequential** by employee number: processes nearly every record in order.
4. **Heap**: fastest to load and only read once.
5. **ISAM**: mostly static, sorted, fast range access through the index.`
    },
  ]
},

/* ------------------------------------------------------------------ */
{
  id: 'db13', week: 12, title: 'SQL Server from Jupyter Notebook',
  summary: 'Running SQL from Python with pyodbc: connection strings, cursors, execute, ? parameters, commit, close, and showing results as a pandas DataFrame. Plus the lab\'s outer join and NULL exercises.',
  notes: `
## Same SQL, new place
In SSMS you type SQL in a query window and click Execute. In **Jupyter Notebook** you put the **same SQL** inside Python code and run the cell. The results come back into Python.

## Jupyter basics
- A free web app; a **notebook** (.ipynb) is a list of **cells**: code cells (Python), Markdown cells (notes) and raw cells.
- The **kernel** runs the code and remembers variables between cells. Kernel → Restart clears everything; run the import cell again afterwards or you'll get a NameError.
- The **dashboard** is the home page for files and notebooks.
- «In [ ]» not run yet; «In [*]» still running (don't click again); «In [3]» finished, 3rd cell run.
- **Shift + Enter** runs the cell.

## How it fits together
Notebook → Python kernel → **pyodbc** (the bridge) → SQL Server → projemp.

~~~
import pyodbc
import pandas as pd

connStr = r"Driver={SQL Server};Server=localhost\\SQLEXPRESS;Database=projemp;Trusted_Connection=yes"
# lab machines: ...;Database=projemp;uid=sa;pwd=Labuser1
~~~
- «r"..."» is a raw string, so the backslash in «localhost\\SQLEXPRESS» is kept.
- **Windows authentication**: «Trusted_Connection=yes», no password in the code.
- **SQL Server authentication**: «uid=…;pwd=…». Never put real passwords in code; use environment variables or a config file.
- Other ways to connect: **SQLAlchemy** («create_engine» then «pd.read_sql_query») and **SQL magic** («%load_ext sql», «%%sql»). All need an ODBC driver.

## The five steps
~~~
conn = pyodbc.connect(connStr)                  # 1 connect
cursor = conn.cursor()                          # 2 cursor
result = cursor.execute("SELECT * FROM emp")    # 3 execute
for row in result:
    print(f'{row}')
# 4 conn.commit()  -- only for INSERT, UPDATE, DELETE
conn.close()                                    # 5 close
~~~
The **cursor** is the object that sends SQL and holds the results.

## Changing data with ? parameters
~~~
conn = pyodbc.connect(connStr)
cursor = conn.cursor()
insertQuery = "INSERT INTO emp (eno, ename, salary, age, supno, dno) VALUES (?, ?, ?, ?, ?, ?);"
values = ['e22', 'watson', 35000.00, 43, 'e1', 'd3']
cursor.execute(insertQuery, values)
conn.commit()          # without this the row is never saved
conn.close()

cursor.execute("UPDATE emp SET salary = ? WHERE eno = ?;", [50000.00, 'e22'])
cursor.execute("DELETE FROM emp WHERE eno = ?;", 'e22')
~~~
- Each «?» is a **placeholder** filled from the values **in order**.
- Placeholders pass input as **values, not SQL text**, which is how you stop **SQL injection** (Week 9).
- **commit()** saves INSERT, UPDATE and DELETE (this is the transaction COMMIT from Week 10). A SELECT needs no commit.
- Running the same INSERT twice gives a **primary key error**.

## Parameters in a SELECT
~~~
selectQuery = """
SELECT ename, pname
FROM EMP INNER JOIN WORKS ON EMP.eno = WORKS.eno
INNER JOIN PROJ ON WORKS.pno = PROJ.pno
WHERE pname = ?;
"""
result = cursor.execute(selectQuery, 'database')
~~~
Triple quotes let the SQL run over several lines, laid out as in SSMS.

## Showing results as a table
~~~
result = cursor.execute("SELECT * FROM emp")
resultList = []
for row in result:
    resultList.append(list(row))

cols = ["Employee Number", "Employee Name", "Salary", "Age", "Supervisor Number", "Department Number"]
display(pd.DataFrame(resultList, columns=cols))
~~~
- «resultList[0]» is the first row (Python counts from 0).
- A pandas **DataFrame** shows a neat table like the SSMS results grid and can feed charts (Matplotlib, Seaborn, Plotly).

## SSMS vs Jupyter
| | SSMS | Jupyter |
|---|---|---|
| Connect | Connect dialog | «pyodbc.connect(connStr)» |
| SQL goes | Query window | In quotes in a Python cell |
| Run | Execute (F5) | Shift + Enter |
| Results | Results grid | «print()» or a DataFrame |
| Save changes | Automatic | Only after «conn.commit()» |
| Finish | Close window | «conn.close()» |

## Good habits
- Keep passwords out of code.
- Fetch only what you need: name columns instead of «SELECT *», filter with WHERE, use «TOP» while testing.
- Always close the connection; in bigger programs use try / except.
- Add Markdown notes explaining each query.
- Retype curly quotes copied from a PDF as straight quotes.

## Lab exercises: outer joins and NULL
The lab's queries are ordinary SQL; only the Python wrapper is new.
- Count employees per department **including empty ones** with a LEFT JOIN and «COUNT(eno)». «COUNT(*)» wrongly gives 1 for an empty department, because the outer join still produces one row (full of NULLs) for it.
- Departments with no employees: «DEPT LEFT JOIN EMP … WHERE EMP.dno IS NULL».
- Employees who supervise nobody: self join «EMP LEFT JOIN EMP AS TEMP ON EMP.eno = TEMP.supno WHERE TEMP.eno IS NULL».
- Employees on no project: «EMP LEFT JOIN WORKS … WHERE WORKS.eno IS NULL».

## Watch out
- Solution (g) writes «values = [‘e0’, ‘pat’, 35]» with curly quotes. Python will reject that; use «['e0', 'pat', 35]».
- The solutions use «"…localhost\\SQLEXPRESS…"» without the «r» prefix. It happens to work because «\\S» isn't an escape code, but newer Python versions warn about it. Use a raw string.
- The exercises notebook is labelled "Worksheet 9" in its filename but is Worksheet 12.
`,
  cards: [
    ['What is pyodbc?', 'A Python package that connects to databases such as SQL Server through ODBC: the bridge between Python and SQL Server.'],
    ['Five steps to run SQL from Python', 'Connect, get a cursor, execute, commit (for changes only), close.'],
    ['What is a cursor?', 'The object that sends SQL to the database and holds the result.'],
    ['When is conn.commit() needed?', 'After INSERT, UPDATE or DELETE. Without it the change is not saved. SELECT doesn\'t need it.'],
    ['What does ? mean in a pyodbc query?', 'A placeholder (parameter) filled from the values passed to execute, in order.'],
    ['Why use ? placeholders?', 'Input is sent as a value, not SQL text, which prevents SQL injection.'],
    ['Windows vs SQL Server authentication in a connection string', 'Windows: Trusted_Connection=yes. SQL Server: uid=...;pwd=...'],
    ['Why r"..." for the connection string?', 'A raw string keeps the backslash in localhost\\SQLEXPRESS exactly as typed.'],
    ['What do In [ ], In [*] and In [3] mean?', 'Not run yet; still running; finished (3rd cell run).'],
    ['Shortcut to run a Jupyter cell', 'Shift + Enter.'],
    ['What does the kernel do?', 'Runs the code in each cell and remembers variables between cells.'],
    ['Three Jupyter cell types', 'Code, Markdown, Raw.'],
    ['How do you show query results as a table?', 'Collect the rows into a list, then pd.DataFrame(rows, columns=[...]) and display() it.'],
    ['Running the same INSERT cell twice gives…', 'A primary key error, because the row is already there.'],
    ['Why COUNT(eno) not COUNT(*) after a LEFT JOIN?', 'COUNT(*) counts the NULL row an empty group gets, giving 1 instead of 0.'],
    ['Employees who supervise nobody', 'EMP LEFT JOIN EMP AS TEMP ON EMP.eno = TEMP.supno WHERE TEMP.eno IS NULL'],
    ['Two other ways to use SQL from Jupyter', 'SQLAlchemy (create_engine + pd.read_sql_query) and SQL magic (%load_ext sql, %%sql).'],
  ],
  mcq: [
    ['You run an INSERT through pyodbc but the row never appears in SSMS. Most likely you forgot…', ['cursor.close()', 'conn.commit()', 'import pandas', 'the semicolon'], 1, 'Changes are only saved after commit.'],
    ['Which runs an UPDATE safely with parameters?', ['cursor.execute("UPDATE emp SET salary = " + s + " WHERE eno = " + e)', 'cursor.execute("UPDATE emp SET salary = ? WHERE eno = ?;", [s, e])', 'cursor.execute("UPDATE emp SET salary = s WHERE eno = e")', 'cursor.commit("UPDATE emp ...")'], 1, 'Placeholders keep input as values, preventing injection.'],
    ['values = [50000.00, \'e22\'] with "UPDATE emp SET salary = ? WHERE eno = ?". Which ? gets \'e22\'?', ['The first', 'The second', 'Both', 'Neither'], 1, 'Placeholders are filled in order.'],
    ['Which line opens the connection?', ['cursor = conn.cursor()', 'conn = pyodbc.connect(connStr)', 'result = cursor.execute(q)', 'conn.close()'], 1, 'connect() opens it; cursor() comes next.'],
    ['A cell shows In [*]. What should you do?', ['Click Run again', 'Wait: it is still running', 'Restart the kernel straight away', 'Delete the cell'], 1, 'The number appears when it finishes.'],
    ['After restarting the kernel, running a query cell gives NameError: name \'pyodbc\' is not defined. Why?', ['pyodbc isn\'t installed', 'The import cell hasn\'t been run since the restart', 'The SQL is wrong', 'commit() is missing'], 1, 'A restart clears all variables and imports.'],
    ['Which connection string uses your Windows login?', ['...;uid=sa;pwd=Labuser1', '...;Trusted_Connection=yes', '...;Windows=true', '...;Login=me'], 1, 'No username or password needed.'],
    ['After DEPT LEFT JOIN EMP, department d4 has no employees. GROUP BY dno with COUNT(*) gives d4…', ['0', '1', 'NULL', 'an error'], 1, 'The NULL row still counts. COUNT(eno) correctly gives 0.'],
    ['Which SELECT needs conn.commit()?', ['All of them', 'None of them', 'Only joins', 'Only those with ?'], 1, 'A SELECT changes nothing.'],
    ['Which is a good habit from the lecture?', ['Put the sa password in every cell', 'Use SELECT * on big tables while testing', 'Close the connection at the end of each cell', 'Never add Markdown notes'], 2, 'Always conn.close().'],
  ],
  blanks: [
    'The Python package used to connect to SQL Server in the lab is {{pyodbc}}.',
    'In pyodbc, a {{?}} in the SQL is a placeholder for a value.',
    'Changes made by INSERT, UPDATE or DELETE are saved only after conn.{{commit()|commit}}.',
    'The {{cursor}} object sends SQL to the database and holds the results.',
    'Every cell should end with conn.{{close()|close}}.',
    'Windows authentication adds {{Trusted_Connection=yes|Trusted_Connection}} to the connection string.',
    'Press Shift + {{Enter}} to run a cell.',
    'pd.{{DataFrame}}(rows, columns=cols) turns the result into a table.',
  ],
  exercises: [
    {
      title: 'Lab 12: outer joins, self joins and NULL',
      task: `Write the SQL (to paste into a pyodbc cell) for:
a. Number of employees in each department (by dno).
c. Departments with no employees.
d. Every department with its number of employees, including empty ones. Does COUNT(*) or COUNT(eno) give the right answer?
e. Every project with its number of employees, including projects with none.
f. Employees who don't supervise anyone.
h. Employees not working on any project.`,
      solution: `~~~
-- a
SELECT dno, COUNT(*) FROM EMP GROUP BY dno;

-- c
SELECT DEPT.dno, dname
FROM DEPT LEFT OUTER JOIN EMP ON DEPT.dno = EMP.dno
WHERE EMP.dno IS NULL;

-- d
SELECT DEPT.dno, COUNT(eno)
FROM DEPT LEFT OUTER JOIN EMP ON DEPT.dno = EMP.dno
GROUP BY DEPT.dno;

-- e
SELECT PROJ.pno, COUNT(eno)
FROM PROJ LEFT OUTER JOIN WORKS ON PROJ.pno = WORKS.pno
GROUP BY PROJ.pno;

-- f
SELECT EMP.eno, EMP.ename
FROM EMP LEFT OUTER JOIN EMP AS TEMP ON EMP.eno = TEMP.supno
WHERE TEMP.eno IS NULL;

-- h
SELECT EMP.eno, ename
FROM EMP LEFT OUTER JOIN WORKS ON EMP.eno = WORKS.eno
WHERE WORKS.eno IS NULL;
~~~
(d) **COUNT(eno)** is right. COUNT(*) gives an empty department a count of 1, because the outer join produces one row of NULLs for it; COUNT(eno) ignores NULLs and gives 0.`
    },
    {
      title: 'Insert and check in one cell',
      task: `Write one notebook cell that inserts employee e23 (Corr, 55000, age 21, supervisor e4, dept d1), then selects e23 and shows it as a pandas table.`,
      solution: `~~~
conn = pyodbc.connect(connStr)
cursor = conn.cursor()

cursor.execute("INSERT INTO emp (eno, ename, salary, age, supno, dno) VALUES (?, ?, ?, ?, ?, ?);",
               ['e23', 'Corr', 55000.00, 21, 'e4', 'd1'])
conn.commit()

result = cursor.execute("SELECT * FROM emp WHERE eno = ?", 'e23')
rows = [list(row) for row in result]
cols = ["Employee Number", "Employee Name", "Salary", "Age", "Supervisor Number", "Department Number"]
display(pd.DataFrame(rows, columns=cols))

conn.close()
~~~
Run it twice and the INSERT fails with a primary key error; delete e23 first.`
    },
  ]
},

  ]
});
