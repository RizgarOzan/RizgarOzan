<p align="center"><img src="assets/hero.gif" width="880" alt="Rızgar Ozan — Systems, Cloud &amp; AI Engineer. G1 Soundwave rendered in animated colored ASCII."></p>

**I build backend systems and tools for evaluating search.** I’m finishing my degree at Hacettepe University in June 2027 and looking for software engineering roles in Europe and Turkey.

[Portfolio](https://rizgarozan.github.io) · [CV (PDF)](https://rizgarozan.github.io/assets/cv/Rizgar_Ozan_CV.pdf) · [LinkedIn](https://www.linkedin.com/in/rizgarozan/) · [Hugging Face](https://huggingface.co/RizgarOzan) · [Email](mailto:rizgarozan7@gmail.com)

## Selected work

| Project | What you can check |
|---|---|
| [Nöbet](https://github.com/RizgarOzan/nobet) · C# / .NET | [Replay a database outage](https://rizgarozan.github.io/nobet/) and trace 136 simulated alerts back to one incident across ten services. |
| [RAG Regression Check](https://github.com/marketplace/actions/rag-regression-check) · `Python` | [Run it on a pull request](https://github.com/RizgarOzan/rag-regression-check#add-the-check-to-a-pull-request) to catch a drop in search quality. It compares ranked IDs across languages without a model or API key. |
| [Turkish RAG Eval](https://github.com/RizgarOzan/turkish-rag-eval) · Retrieval | [Explore 58 questions](https://github.com/RizgarOzan/turkish-rag-eval#readme) and see when keyword search beats a hybrid ranker. [MTEB integrated the benchmark](https://github.com/embeddings-benchmark/mteb/pull/5615). |
| [Telco Billing Engine](https://github.com/RizgarOzan/telco-billing-engine) · Java / Kafka | [Try the billing console](https://rizgarozan.github.io/telco-billing-engine/). The engine uses event IDs to prevent a retry from charging a customer twice. |
| [Lockstep Tactics](https://github.com/RizgarOzan/lockstep-tactics) · `C++20` / WebAssembly | [Check the determinism tests](https://github.com/RizgarOzan/lockstep-tactics/blob/main/.github/workflows/determinism.yml). All 1,000 seeded matches produced matching final hashes on MSVC, Apple Clang and WebAssembly. |

## Open source

<!-- summary:start -->
**168 pull requests merged** into 44 projects I don't own, among them mteb, kornia, docling and unity-mcp. 10 more open.
<!-- summary:end -->

Here are three of my fixes.

- [Docling](https://github.com/docling-project/docling/pull/4761) keeps AsciiDoc tables intact across blank lines and wrapped rows.
- [Kornia](https://github.com/kornia/kornia/pull/5794) keeps histogram matching output within the template’s range.
- [MTEB](https://github.com/embeddings-benchmark/mteb/pull/5633) preserves the benchmark when joining revisions of a result.

## Experience and writing

At **Barko Elektronik** (Jul-Aug 2026), I worked with seven local language models, Open WebUI + LDAP and FastAPI + Docker. I also helped move data from Oracle to Power BI.

[Why the same C++ simulation diverged across compilers](https://rizgarozan.github.io/yazilar/msvc-unordered-map.html) · [When an embedding model beat BM25 in Turkish](https://rizgarozan.github.io/yazilar/turkce-bm25.html)

<details>
<summary>More projects, including game development</summary>

[Match3 Lab](https://github.com/RizgarOzan/match3-lab) (`Unity`) · [Notification Service](https://github.com/RizgarOzan/insider-notification) · [WaveBench](https://github.com/RizgarOzan/wavebench) · [.NET PR Reviewer](https://github.com/RizgarOzan/dotnet-ai-pr-reviewer)

</details>

<details>
<summary>Play a turn in the GitHub Actions game behind this profile</summary>

## Duel: Soundwave vs Shockwave

Live stateful turn engine &amp; planning AI running on GitHub Actions ([source](https://github.com/RizgarOzan/RizgarOzan/tree/main/game)). Pick a move — the workflow plays your turn in ~1 minute.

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

<details><summary>How Shockwave thinks</summary>

Each round Soundwave moves, then Shockwave answers. Shockwave doesn't pick at random: he plans his next move from what you just did. Guard twice in a row and he crushes the guard, sit on full EP and he jams it, fall low and he goes for the finish, get him low and he repairs. MIND SCAN shows his next move and his reasoning. When he charges the LOGIC CANNON, GUARD or MIND SCAN.

</details>

<sub>Letter art inspired by [@jin_22ee](https://github.com/JIN2-ASCII). Soundwave and Shockwave are Hasbro's Transformers; this is fan art.</sub>

</details>
