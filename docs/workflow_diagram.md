# T-GUIDE Workflow

Render this with any Mermaid-capable viewer (GitHub, VS Code Mermaid preview,
https://mermaid.live, Obsidian, etc.). For a vector figure, export from
mermaid.live as SVG/PDF.

```mermaid
flowchart TB
    %% ============ CLIENT: INPUT ============
    subgraph CLIENT_IN["Client (Browser)"]
        direction TB
        A1["User input<br/>Gene name / Coordinates / Pasted sequence"]
        A2["Select target genome (33 genomes)<br/>and TnpB ortholog (TAM motif)"]
        A3["Fetch genomic sequence + exon/CDS<br/>annotation (Ensembl REST API)"]
        A4["Find guides: scan both strands for<br/>TAM + 20-nt spacer; classify each as<br/>Exon / UTR / Intron"]
        A1 --> A2 --> A3 --> A4
    end

    A4 -- "Submit candidate guides<br/>(POST /api/submit_job)" --> B0

    %% ============ SERVER: ANALYSIS ============
    subgraph SERVER["Server (Backend)"]
        direction TB
        B0["Job queue<br/>(sequential, single worker)"]
        B1["Off-target search<br/>Cas-OFFinder vs genome .2bit<br/>(up to 3 mismatches)"]
        B2["Efficiency scoring<br/>CNN + RNN ensemble (TEEP)"]
        B3["Primer design<br/>Primer3 validation primers"]
        B4["Filter on-target self-hit;<br/>count off-targets by mismatch (MM0-MM4)"]
        B5["Save results.json<br/>status = completed"]
        B0 --> B1 --> B2 --> B3 --> B4 --> B5
    end

    B5 -- "Return results<br/>(poll /status, GET /results)" --> C1

    %% ============ CLIENT: OUTPUT ============
    subgraph CLIENT_OUT["Client (Browser)"]
        direction TB
        C1["Ranked guide table<br/>(efficiency, off-targets, GC, region)"]
        C2["Genome browser track"]
        C3["Primer view"]
        C4["UCSC export"]
        C1 --> C2
        C1 --> C3
        C1 --> C4
    end

    %% ============ STYLING ============
    classDef client fill:#eaf2fb,stroke:#3b6ea5,stroke-width:1px,color:#1b2a3a;
    classDef server fill:#f3f0fa,stroke:#6b5ca5,stroke-width:1px,color:#241b3a;
    class A1,A2,A3,A4,C1,C2,C3,C4 client;
    class B0,B1,B2,B3,B4,B5 server;
```
