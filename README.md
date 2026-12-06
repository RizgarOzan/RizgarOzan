<p align="center"><img src="assets/hero.gif" width="880" alt="Rızgar Ozan — Systems, AI & Game Programmer. G1 Soundwave rendered in colored letter-art."></p>

**Systems, AI & game programmer — I build measurable backend services, evaluation harnesses, and deterministic engines.**<br>
Final-year student at Hacettepe University (graduating June 2027) · Software Engineering Intern at **Barko Elektronik** (Jul–Aug 2026) · open to backend, AI systems, and game/tools roles in Turkey & Europe.

<!-- summary:start -->
**167 pull requests merged** into 44 projects I don't own, among them mteb, kornia, docling and unity-mcp. 10 more in review.
<!-- summary:end -->

`C# / .NET 10` `Go` `C++20` `Python` `PostgreSQL` `Docker` `Prometheus` `Unity` `WebAssembly` `RAG / Eval`

[rizgarozan.github.io](https://rizgarozan.github.io) · [LinkedIn](https://www.linkedin.com/in/rizgarozan/) · [Hugging Face](https://huggingface.co/RizgarOzan) · [itch.io](https://rizgarozan.itch.io)

### Featured work

<p align="center">
  <a href="https://rizgarozan.github.io/nobet/"><img src="assets/card-nobet.svg" width="420" alt="Nöbet: 90/90 Top-1 root-cause accuracy, 99.5% alert compression, live Chaos & Time-Travel demo"></a>
  <a href="https://github.com/RizgarOzan/insider-notification"><img src="assets/card-notif.svg" width="420" alt="Notification Service: Go + Postgres SKIP LOCKED, 0 lost messages under 20% 503s and SIGKILL"></a><br>
  <a href="https://github.com/RizgarOzan/turkish-rag-eval"><img src="assets/card-rag.svg" width="420" alt="Turkish RAG Eval: nDCG@10 0.78 vs 0.50, MTEB task"></a>
  <a href="https://rizgarozan.github.io/lockstep-tactics/"><img src="assets/card-lockstep.svg" width="420" alt="Lockstep Tactics: 1000/1000 bit-identical matches across MSVC, Apple clang and WebAssembly"></a>
</p>

Also shipped: [**Match3 Lab**](https://github.com/RizgarOzan/match3-lab) (pure C# rules core + bot simulator, [WebGL demo](https://rizgarozan.github.io/match3-lab/)) · [**TMP Glyph Audit**](https://github.com/RizgarOzan/tmp-glyph-audit) (Unity C# font auditor on [OpenUPM](https://openupm.com/packages/com.rizgarozan.tmp-glyph-audit/)) · [**playcal**](https://github.com/RizgarOzan/playcal) (edit-settle-verify loop & MCP server on [PyPI](https://pypi.org/project/playcal/)).

### Experience

**Barko Elektronik** · Software Engineering Intern (Jul–Aug 2026, Ankara): deployed a local LLM stack (7 benchmarked models) behind Open WebUI + LDAP, built containerized FastAPI/Docker services feeding Oracle data into live Power BI dashboards, and unified internal apps behind Active Directory RBAC.

---

### Duel: Soundwave vs Shockwave

Visitors play Soundwave together against Shockwave's planning AI ([engine](https://github.com/RizgarOzan/RizgarOzan/tree/main/game)). Pick a move — a GitHub Action plays the turn in ~1 minute.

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
