<p align="center"><img src="assets/hero.gif" width="880" alt="Rızgar Ozan — Systems, AI & Game Programmer. G1 Soundwave rendered in animated colored ASCII."></p>

**Software Engineer — backend systems, AI evaluation harnesses, and deterministic engines.**<br>
Final-year B.Sc. student at Hacettepe University (June 2027) · Former Software Engineering Intern at **Barko Elektronik** · Ankara, Turkey.<br>
[Portfolio](https://rizgarozan.github.io) · [CV (PDF)](https://rizgarozan.github.io/assets/cv/Rizgar_Ozan_CV.pdf) · [LinkedIn](https://www.linkedin.com/in/rizgarozan/) · [Hugging Face](https://huggingface.co/RizgarOzan) · [Email](mailto:rizgarozan7@gmail.com)

<!-- summary:start -->
**167 pull requests merged** into 44 projects I don't own, among them mteb, kornia, docling and unity-mcp. 10 more in review.
<!-- summary:end -->

| Area | Stack | Measured proof |
|---|---|---|
| **Backend & Distributed** | `C# / .NET 10` `Go` `PostgreSQL` `Docker` `Prometheus` | 0 lost SMS under SIGKILL & 20% 503s · 99.5% NOC alert compression across 30 scenarios |
| **AI & Retrieval** | `Python` `BM25 / Hybrid RAG` `Local LLMs` `Open WebUI + LDAP` | Turkish retrieval task merged into [MTEB](https://github.com/embeddings-benchmark/mteb/pull/5615) · 7 local models benchmarked in production |
| **Engines & Tooling** | `C++20` `C# / Unity` `WebAssembly` `WebRTC` | 1,000/1,000 bit-identical hashes across 3 compilers · packages live on OpenUPM & PyPI |

### Selected work

<p align="center">
  <a href="https://rizgarozan.github.io/nobet/"><img src="assets/card-nobet.svg" width="400" alt="Nöbet: 90/90 Top-1 root-cause accuracy, 99.5% alert compression, live Chaos & Time-Travel demo"></a>
  <a href="https://github.com/RizgarOzan/insider-notification"><img src="assets/card-notif.svg" width="400" alt="Notification Service: Go + Postgres SKIP LOCKED, 0 lost messages under 20% 503s and SIGKILL"></a><br>
  <a href="https://github.com/RizgarOzan/turkish-rag-eval"><img src="assets/card-rag.svg" width="400" alt="Turkish RAG Eval: nDCG@10 0.78 vs 0.50, MTEB task"></a>
  <a href="https://rizgarozan.github.io/lockstep-tactics/"><img src="assets/card-lockstep.svg" width="400" alt="Lockstep Tactics: 1000/1000 bit-identical matches across MSVC, Apple clang and WebAssembly"></a>
</p>

Also shipped: [**Match3 Lab**](https://github.com/RizgarOzan/match3-lab) (pure C# rules core + 14k-game bot simulator, [WebGL demo](https://rizgarozan.github.io/match3-lab/)) · [**TMP Glyph Audit**](https://github.com/RizgarOzan/tmp-glyph-audit) (Unity C# font CI auditor on [OpenUPM](https://openupm.com/packages/com.rizgarozan.tmp-glyph-audit/)) · [**playcal**](https://github.com/RizgarOzan/playcal) (edit-settle-verify loop & MCP server on [PyPI](https://pypi.org/project/playcal/)).

### Experience

**Software Engineering Intern · Barko Elektronik** *(Jul–Aug 2026, Ankara — 2-person intern team)*
- Benchmarked 7 open-weight local LLMs on company hardware and deployed a company-wide assistant behind **Open WebUI + LDAP** for CV triage and internal record-inconsistency checks.
- Built containerised **FastAPI + Docker** data services pulling from **Oracle** into live **Power BI** dashboards, replacing manual reporting workflows.
- Unified internal department web apps into one portal integrated with **Active Directory** and role-based access control.

### Technical writing

- [**It worked on MSVC**](https://rizgarozan.github.io/yazilar/msvc-unordered-map.html) — how an `unordered_map` bug broke 0 matches on MSVC, 881 on gcc and 860 on WebAssembly, plus compiler-flag float drift.
- [**The model that beat BM25 in Turkish**](https://rizgarozan.github.io/yazilar/turkce-bm25.html) — comparing 5-char prefix-stemmed BM25, multilingual MiniLM, and Turkish retrieval models on a 58-question hand-labelled set.

---

<details>
<summary><b>Side experiment: stateful turn engine &amp; planning AI running on GitHub Actions</b> (Soundwave vs Shockwave — click to play a turn)</summary>

<br>

Visitors play Soundwave together against Shockwave's rule-based planning AI ([source](https://github.com/RizgarOzan/RizgarOzan/tree/main/game)). Pick a move — a GitHub Action plays the turn in ~1 minute.

<!-- boss:start -->
**Round 8** · Soundwave 1581/3000 HP, 28 EP · Shockwave 1911/3750. Pick Soundwave's move ↓

<p align="center"><img src="assets/scene-7.svg" width="880" alt="Duel scene. Shockwave uses ARM CANNON. 255 damage."></p>

| Move | Cost | Effect |
|---|---|---|
| [**ATTACK**](https://github.com/RizgarOzan/RizgarOzan/issues/new?title=boss%3A%20soundwave%20atk&body=Just%20press%20Submit.%20A%20GitHub%20Action%20plays%20the%20move%20and%20updates%20the%20README%20in%20about%20a%20minute.) | – | SONIC BLASTER: hit for 200–260 |
| [**LASERBEAK**](https://github.com/RizgarOzan/RizgarOzan/issues/new?title=boss%3A%20soundwave%20skill1&body=Just%20press%20Submit.%20A%20GitHub%20Action%20plays%20the%20move%20and%20updates%20the%20README%20in%20about%20a%20minute.) | 14 EP | Hit twice for 110–140 each |
| [**MIND SCAN**](https://github.com/RizgarOzan/RizgarOzan/issues/new?title=boss%3A%20soundwave%20skill2&body=Just%20press%20Submit.%20A%20GitHub%20Action%20plays%20the%20move%20and%20updates%20the%20README%20in%20about%20a%20minute.) | 8 EP | Hit for 90–120, take half damage this round (even from CRUSHING GRIP), and see Shockwave's plan and reasoning for next round |
| [**GUARD**](https://github.com/RizgarOzan/RizgarOzan/issues/new?title=boss%3A%20soundwave%20guard&body=Just%20press%20Submit.%20A%20GitHub%20Action%20plays%20the%20move%20and%20updates%20the%20README%20in%20about%20a%20minute.) | – | Take a third of the damage this round, +10 EP, +15% limit. CRUSHING GRIP goes through it |
| LIMIT: CASSETTE ASSAULT | 46% | Locked, fills as you attack, guard and take hits |

<sub>Each move opens a prefilled issue: press **Submit** and a GitHub Action plays it, usually within a minute.</sub>

**Last moves**
- Shockwave uses ARM CANNON. 255 damage.
- @RizgarOzan · Soundwave uses SONIC BLASTER. 223 damage.
- Shockwave uses ARM CANNON. 258 damage.

<details><summary>earlier</summary>

- @RizgarOzan · Soundwave ejects every cassette at once. 742 damage.
- Shockwave uses LOGIC CANNON. 205 damage.
- @RizgarOzan · Soundwave braces, recovers 10 EP and builds his limit.
- Shockwave diverts all power to his arm cannon. LOGIC CANNON next turn. Guard!
- @RizgarOzan · Soundwave probes Shockwave's mind for 119 damage: POWER DIVERT is coming, and his next plan will show. Incoming damage halved this round.

</details>

**Top damage this duel**: 🥇 @RizgarOzan 1569 · 🥈 @SemihAsln 270
<!-- boss:end -->

<sub>How Shockwave thinks: he plans from your previous move — guards twice get crushed, full EP gets jammed, low HP triggers repairs or finishers. Letter art inspired by [@jin_22ee](https://github.com/JIN2-ASCII). Soundwave &amp; Shockwave are Hasbro's Transformers (fan art).</sub>

</details>
