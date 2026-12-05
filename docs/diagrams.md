# Design diagrams (Mermaid source)

## Sitemap
```mermaid
flowchart TD
  H[Home: All about me] --> A[About me + sticky notes]
  H --> E[Education: KBTU, Lyceum No. 44]
  H --> S[Subjects: 9 folders]
  H --> P[Projects: CapyClass, Smart Campus]
  H --> B[Hobbies: drawing, reading, music + achievements]
  H --> F[Future plans: ikigai clover]
  H --> C[Contact + privacy]
  L((Language switch kk / ru / en)) -.available on every section.- H
```

## Sequence diagram — switching the language
```mermaid
sequenceDiagram
  actor V as Visitor
  participant B as Language buttons
  participant M as main.js
  participant D as i18n.js (I18N)
  participant S as localStorage
  V->>B: click "ҚАЗ"
  B->>M: applyLanguage("kk")
  M->>D: read I18N.kk
  M->>M: set html lang, title, meta, every [data-i18n] via textContent
  M->>S: save kn-lang = kk (try/catch)
  M-->>V: page shown in Kazakh, typing text and folder preview restarted
```

## Component diagram
```mermaid
flowchart LR
  subgraph Browser
    HTML[index.html<br/>structure + data-i18n keys]
    CSS[css/style.css<br/>layout, palette, animations]
    I18N[js/i18n.js<br/>texts kk/ru/en]
    MAIN[js/main.js<br/>i18n, menu, slideshow,<br/>typer, counters, folders]
    LS[(localStorage<br/>kn-lang)]
  end
  IMG[img/ photos, icons, stickers]
  GF[Google Fonts]
  HOST[InfinityFree htdocs over HTTPS]
  HOST --> HTML
  HTML --> CSS
  HTML --> MAIN
  MAIN --> I18N
  MAIN --> LS
  HTML --> IMG
  CSS --> GF
```
