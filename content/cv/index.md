---
title: Research CV
description: Zheng Mingliang’s research CV, including education, research projects, engineering experience, technical skills, and awards.
layout: cv
location: Singapore
sections:
  - title: Education
    entries:
      - title: National University of Singapore
        dates: Aug 2026 – present
        detail: Master of Science (Artificial Intelligence for Science)
      - title: Wuhan University
        dates: Sep 2022 – Jun 2026
        detail: Bachelor of Science in Pharmacy | GPA 3.52/4.00
  - title: Selected research and projects
    entries:
      - title: Agent–tool co-evolution for molecular generation
        dates: 2026 – present
        detail: Blue Whale Lab, National University of Singapore | AI for Science research project
        bullets:
          - Built a framework in which an LLM solves molecular tasks and a second agent examines past attempts, proposes reusable Python tools and submits them for sandbox testing.
          - Developed RDKit-based checks for generated structures. Combined molecular formula and fingerprint comparisons with tool-call histories to investigate structural errors in model predictions.
          - Designed adaptive in-context learning experiments using a pool of 1,000 ChEBI-20 description–structure pairs to compare retrieval methods, example rankings and the number of examples per query.
      - title: MoodCut | Multi-agent dialogue revision
        dates: '2026'
        detail: NUS natural language processing team project | [GitHub repository](https://github.com/zhengads/MoodCut-dsa4213)
        bullets:
          - Co-developed the core workflow for dialogue revision. Character agents critique their own dialogue, a shared writer revises it, and the agents review the edits. The team compared character-specific and generic feedback against a common starting draft across 12 scenarios.
      - title: High-throughput screening of α-halofuranone coupling reactions
        dates: Aug 2025 – May 2026
        detail: Wuhan University | Undergraduate thesis, supervised by Prof. Yingfu Lin
        bullets:
          - Screened nickel catalysts, ligands, reductants and temperature. Identified conditions under which NiBr₂·glyme outperformed NiI₂ and obtained 2.0–2.6% product yields in scale-up experiments.
      - title: Quantum chemical calculations on chiral ligands
        dates: Aug 2024 – Jun 2025
        detail: Wuhan University | Volunteer research trainee, Lin Research Group
        bullets:
          - Optimized ligand geometries in Gaussian 16 using density functional theory and checked for imaginary frequencies. Used Python to extract HOMO and LUMO energies and NBO charges from Gaussian output.
      - title: Synthesis and purification of oxazole derivatives
        dates: Oct 2023 – Jul 2025
        detail: Wuhan University | Undergraduate researcher, supervised by Prof. Zou
        bullets:
          - Synthesized and purified oxazole precursors, recorded yields of 30–45%, and compared reaction conditions to identify factors affecting yield.
  - title: Engineering experience
    entries:
      - title: Agent Engineer | Wuhan Guixin Technology
        dates: Jun 2026 – present
        bullets:
          - Independently delivered four modules for a certification platform using Next.js, FastAPI and PostgreSQL. Restructured the competency framework, added version control for agent configurations and question banks, and built a dashboard for reviewing scores.
  - title: Technical skills
    skills:
      - { area: Cheminformatics, tools: 'RDKit, SMILES, molecular fingerprints, Gaussian 16, GaussView' }
      - { area: Machine learning, tools: 'Python, PyTorch, scikit-learn, NumPy, pandas, vLLM' }
      - { area: Research computing, tools: 'Linux, Git, PBS, Slurm' }
  - title: Selected awards
    awards:
      - Third Prize, Wuhan University “Volcano Cup” AI Agent Competition (2026)
      - National Bronze Award, “Challenge Cup” QinChuangYuan entrepreneurship competition (2024)
---
