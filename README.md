# Smart Schema Designer — Natural-Language Architecture & SQL Studio

Natural-language database architecture and full-stack boilerplate generator that transforms plain-English application descriptions into **relational SQL schemas, interactive Entity-Relationship (ER) diagrams, REST API specs, Express.js / Mongoose models, Three.js 3D system layers, and container deployment configs**.

- **Live Web Application:** [kaushalpandey.co.in/smart-schema-designer](https://kaushalpandey.co.in/smart-schema-designer/)

---

## Pipeline Overview

```mermaid
flowchart LR
  Prompt["Plain-English App Spec"] --> Parser["Domain Entity & Relationship Extractor"]
  Parser --> ER["Interactive ER Diagram (@xyflow/react)"]
  Parser --> SQL["Normalized SQL DDL (Tables, FKs, Indexes)"]
  Parser --> Code["Express Routes + Mongoose Models + REST Specs"]
  Parser --> Infra["3D System View (Three.js) + Docker / Edge Configs"]
```

## Key Capabilities

- **Natural-Language Domain Parsing:** Converts multi-entity prompts (e.g., logistics, food delivery, SaaS marketplaces) into normalized tables with primary/foreign key constraints and indexes.
- **Interactive Visual Canvas:** Inspect and modify tables, cardinalities (`1:N`, `N:M`), and field types on an interactive flow graph.
- **Full-Stack Export:** Generates SQL DDL, Express.js REST endpoints, Mongoose ODM schemas, and starter deployment templates in one workflow.

## Tech Stack

`Next.js` · `React` · `TypeScript` · `@xyflow/react` · `Three.js` · `Tailwind CSS` · `SQL` · `Express.js` · `MongoDB`

## License

MIT License — Sanitized public showcase (deployment IDs and environment configs omitted).
