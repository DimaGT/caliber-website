# Mermaid Theme — Caliber Systems

Use this init block at the top of every Mermaid diagram. It maps Mermaid's theme variables to the Caliber palette so architecture, sequence, and flowchart diagrams read as part of the brand.

---

## Init block (paste verbatim at the top of every diagram)

For diagrams on **ink/deep** backgrounds (slides, dark documents):

```
%%{init: {'theme':'base', 'themeVariables': {
  'background': '#0A0B0D',
  'primaryColor': '#FF3B00',
  'primaryTextColor': '#F4F6F8',
  'primaryBorderColor': '#FF0000',
  'secondaryColor': '#1A1B1F',
  'secondaryTextColor': '#F4F6F8',
  'secondaryBorderColor': '#FF3B00',
  'tertiaryColor': '#0A0B0D',
  'tertiaryTextColor': '#F4F6F8',
  'tertiaryBorderColor': 'rgba(244, 246, 248, 0.18)',
  'lineColor': '#FF3B00',
  'textColor': '#F4F6F8',
  'mainBkg': '#FF3B00',
  'edgeLabelBackground': '#0A0B0D',
  'fontFamily': 'IBM Plex Sans, sans-serif',
  'fontSize': '14px'
}}}%%
```

For diagrams on **paper/light** backgrounds (proposals, one-pagers, A4 docs):

```
%%{init: {'theme':'base', 'themeVariables': {
  'background': '#F4F6F8',
  'primaryColor': '#FF3B00',
  'primaryTextColor': '#F4F6F8',
  'primaryBorderColor': '#FF0000',
  'secondaryColor': '#FFFFFF',
  'secondaryTextColor': '#0A0B0D',
  'secondaryBorderColor': '#0A0B0D',
  'tertiaryColor': '#F4F6F8',
  'tertiaryTextColor': '#0A0B0D',
  'tertiaryBorderColor': 'rgba(10, 11, 13, 0.18)',
  'lineColor': '#0A0B0D',
  'textColor': '#0A0B0D',
  'mainBkg': '#FF3B00',
  'edgeLabelBackground': '#F4F6F8',
  'fontFamily': 'IBM Plex Sans, sans-serif',
  'fontSize': '13px'
}}}%%
```

---

## Example: Architecture diagram (deep surface)

```mermaid
%%{init: {'theme':'base', 'themeVariables': {
  'background': '#0A0B0D',
  'primaryColor': '#FF3B00',
  'primaryTextColor': '#F4F6F8',
  'primaryBorderColor': '#FF0000',
  'lineColor': '#FF3B00',
  'textColor': '#F4F6F8',
  'fontFamily': 'IBM Plex Sans, sans-serif'
}}}%%
flowchart LR
    A[Next.js<br/>frontend] --> B[Node.js API]
    B --> C[(PostgreSQL)]
    B --> D[Redis cache]
    B --> E{OpenAI API}
```

## Example: Sequence diagram (auth flow)

```mermaid
%%{init: {'theme':'base', 'themeVariables': {
  'background': '#0A0B0D',
  'primaryColor': '#FF3B00',
  'primaryTextColor': '#F4F6F8',
  'lineColor': '#FF3B00',
  'textColor': '#F4F6F8',
  'fontFamily': 'IBM Plex Sans, sans-serif'
}}}%%
sequenceDiagram
    User->>Frontend: Login request
    Frontend->>AuthService: Credentials
    AuthService->>DB: Verify
    DB-->>AuthService: User row
    AuthService-->>Frontend: JWT
    Frontend-->>User: Session
```

---

## Rules

- **Always** include the init block. Default Mermaid colors break the brand.
- **Never** use `theme: dark` alone — it sets cyan/purple highlights.
- For mixed-surface decks (some slides dark, some light), use separate init blocks per diagram, not one global config.
- Keep node labels short — 1–4 words. Mono detail goes in subtitles below the diagram, not inside nodes.
- For flowcharts, **left-to-right (LR)** reads better than top-down in slide format.
