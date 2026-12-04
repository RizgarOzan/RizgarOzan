<p align="center"><img src="assets/hero.gif" width="880" alt="Rızgar Ozan, AI systems and game programmer. C#, Python, Unity. Soundwave drawn one letter per pixel."></p>

**AI systems and game programmer. C#, Python, Unity. I also build LLM eval tooling: [Turkish RAG Eval](https://github.com/RizgarOzan/turkish-rag-eval) is now an MTEB task.**<br>
Final year at Hacettepe University, graduating June 2027 · software intern at Barko Elektronik, Jul-Aug 2026 · looking for game/tools programmer and LLM-eval internships and new-grad roles in Europe and Turkey.

<!-- summary:start -->
**167 pull requests merged** into 44 projects I don't own, among them mteb, kornia, docling and unity-mcp. 10 more in review.
<!-- summary:end -->

`C#` `Unity` `C++20` `WebAssembly` `Python` `Go` `FastAPI` `Postgres` `Docker` `local LLMs / RAG`

[rizgarozan.github.io](https://rizgarozan.github.io) · [LinkedIn](https://www.linkedin.com/in/rizgarozan/) · [itch.io](https://rizgarozan.itch.io)

<p><img src="assets/chip-1.svg" width="880" alt="Work"></p>

<p align="center">
<a href="https://github.com/RizgarOzan/turkish-rag-eval"><img src="assets/card-rag.svg" width="400" alt="Turkish RAG Eval: nDCG@10 0.78 vs 0.50"></a>
<a href="https://rizgarozan.github.io/lockstep-tactics/"><img src="assets/card-lockstep.svg" width="400" alt="Lockstep Tactics: 1000 of 1000 matches bit-identical"></a>
<a href="https://github.com/RizgarOzan/match3-lab"><img src="assets/card-match3.svg" width="400" alt="Match3 Lab: greedy bot 100% vs random 70% on level 01"></a>
</p>

| Project | What it is | Proof |
|---|---|---|
| [Turkish RAG Eval](https://github.com/RizgarOzan/turkish-rag-eval) | Turkish retrieval benchmark, in MTEB | nDCG@10 0.78 vs 0.50 |
| [Lockstep Tactics](https://github.com/RizgarOzan/lockstep-tactics) | C++20 lockstep tactics game | 1000/1000 matches bit-identical · [play](https://rizgarozan.github.io/lockstep-tactics/) |
| [Match3 Lab](https://github.com/RizgarOzan/match3-lab) | match-3 core, Unity tools, bot sim | greedy bot wins 50–100% vs random 3–70%, 7 levels, 1000 games each |
| [TMP Glyph Audit](https://github.com/RizgarOzan/tmp-glyph-audit) | finds TextMeshPro text your fonts can't draw | 33 core tests |
| [Notification service](https://github.com/RizgarOzan/insider-notification) | Go service: SMS, email and push over HTTP, queued in Postgres, retries, per-channel rate limits, idempotency | 1000 messages sent in 10.5 s at the 100/s limit; all 1000 still sent with 20% provider failures |
| [playcal](https://github.com/RizgarOzan/playcal) | edit-settle-verify loop for AI agents working in Unity and Godot, flaky-vs-real playtests | [on PyPI](https://pypi.org/project/playcal/) · 7 releases |

<p><img src="assets/chip-2.svg" width="880" alt="Last mission"></p>

<p align="center"><img src="assets/intercept-log.svg" width="440" alt="Internship log: Barko Elektronik, complete."></p>

**Barko Elektronik**, software intern, Jul-Aug 2026: local LLMs behind Open WebUI + LDAP, an Oracle to Power BI pipeline, FastAPI + Docker services.

## Duel: Soundwave vs Shockwave

<p align="center"><img src="assets/shockwave-radar.gif" width="880" alt="Shockwave is scanning"></p>

Everyone who visits plays Soundwave in the same duel against Shockwave's planning AI. Turn engine and AI are in [game/](https://github.com/RizgarOzan/RizgarOzan/tree/main/game). Pick a move and a GitHub Action plays it in about a minute. If the picture looks unchanged, give it a few seconds and refresh.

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

Each round Soundwave moves, then Shockwave answers. Shockwave doesn't pick at random: he plans his next move from what you just did. Guard twice in a row and he crushes the guard, sit on full EP and he jams it, fall low and he goes for the finish, get him low and he repairs. MIND SCAN shows his next move and his reasoning. When he charges the LOGIC CANNON, GUARD or MIND SCAN. If someone moved before you, the page tells you and you pick again from the fresh board.

</details>

<sub>Letter art inspired by [@jin_22ee](https://github.com/JIN2-ASCII). Soundwave and Shockwave are Hasbro's Transformers; this is fan art.</sub>
