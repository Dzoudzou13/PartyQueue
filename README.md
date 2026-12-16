# PartyQueue

**[Otvoriť aplikáciu](https://dzoudzou13.github.io/PartyQueue/)** · [Katalóg hier](https://dzoudzou13.github.io/PartyQueue/#/hry) · [Správa partie](https://dzoudzou13.github.io/PartyQueue/#/partia)

PartyQueue pomáha vybrať hru na spoločný večer. Porovná knižnice hráčov a odporučí hry, ktoré majú všetci a do ktorých sa zmestí celá partia.

[![Lobby PartyQueue odporúča Rocket League pre Jozefa, Nikolu, Tomáša a Mareka so zhodou 4 zo 4.](docs/lobby.png)](https://dzoudzou13.github.io/PartyQueue/)

## Ako funguje výber hry

Odznak **3 zo 4** znamená, že hru vlastnia traja zo štyroch hráčov v aktuálnej zostave. V časti **Partia** nájdeš aj takéto čiastočné zhody. Medzi najlepšími zhodami sú hry vhodné pre veľkosť partie, ktoré má aspoň jeden člen. Hry s najväčším počtom vlastníkov sú na začiatku zoznamu.

V **Lobby** nájdeš len vhodné hry s úplnou zhodou. Ak ich je viac, tlačidlo **Vybrať inú** náhodne vyberie jednu z ostatných hier.

### Vyskúšaj si zmenu zostavy

Pri prvom otvorení hráš za Jozefa. V partii sú s tebou Nikola, Tomáš a Marek.

1. Otvor [Deep Rock Galactic](https://dzoudzou13.github.io/PartyQueue/#/hry/deep-rock-galactic). Hra chýba iba Jozefovi, takže vidíš **3 zo 4**.
2. Klikni na **Pridať do knižnice**. Zhoda sa zmení na **4 zo 4** a hra pribudne medzi spoločné hry. Ak bola na wishliste, aplikácia ju z neho odstráni.
3. V časti [Partia](https://dzoudzou13.github.io/PartyQueue/#/partia) vyber Romana a klikni na **+ Pridať hráča**. Vráť sa do [Lobby](https://dzoudzou13.github.io/PartyQueue/). Jedinou spoločnou hrou zostane **Among Us**. Hru **Overcooked! 2** síce vlastnia všetci piati, ale zahrať si ju môžu najviac štyria.

## Katalóg a knižnica

V [katalógu](https://dzoudzou13.github.io/PartyQueue/#/hry) môžeš kombinovať vyhľadávanie podľa názvu s filtrami žánru a platformy. Detail hry zobrazuje podporované platformy, počet hráčov aj to, komu z partie hra chýba. Rovnaké filtre v časti [Moja knižnica](https://dzoudzou13.github.io/PartyQueue/#/moja-kniznica) platia súčasne pre vlastnené hry aj wishlist.

Aplikácia obsahuje **16 hier a 5 ukážkových hráčov**. Zmeny Jozefovej knižnice, wishlistu a zostavy ukladá do `localStorage` pod kľúčom `partyqueue:v1`. Údaje zostávajú v danom prehliadači. Pôvodnú zostavu si môžeš vyskúšať v novom súkromnom okne.

## Lokálne spustenie

Potrebuješ Git, npm a Node.js 22.x od verzie 22.18.0 alebo Node.js 24.12.0 či novší. Presný rozsah uvádza [package.json](package.json). Na spustenie nepotrebuješ vlastný backend ani API kľúč.

```sh
git clone https://github.com/Dzoudzou13/PartyQueue.git
cd PartyQueue
npm ci
npm run dev
```

Otvor lokálnu adresu, ktorú Vite vypíše v termináli.

| Príkaz | Účel |
| --- | --- |
| `npm run type-check` | Skontroluje typy v súboroch TypeScript a komponentoch Vue. |
| `npm run build` | Spustí kontrolu typov a vytvorí produkčnú verziu v priečinku `dist/`. |
| `npm run preview` | Spustí lokálny náhľad posledného produkčného zostavenia. |

## Technické riešenie

Projekt vznikol cez `npm create vue@latest` a používa **Vue 3**, **Composition API** a **TypeScript**.

| Časť projektu | Implementácia |
| --- | --- |
| [Spoločný stav](src/stores/party.ts) | [Pinia](https://pinia.vuejs.org/core-concepts/#setup-stores) spravuje hráčov, vlastníctvo hier a wishlist. Výpočty cez `computed` reagujú na zmenu zostavy a `watch` ukladá zmeny do prehliadača. |
| [Výber hier](src/views/LobbyView.vue) | V [store](src/stores/party.ts) počíta `ownersByGameId` vlastníkov podľa ID a `gameMatches` overuje limity hráčov. Lobby vyberá tip zo zoznamu `commonGames`. |
| [Navigácia](src/router/index.ts) | Vue Router prepája päť obrazoviek. Trasa `/hry/:id` používa jeden komponent detailu pre všetky hry. |
| [Komponenty](src/components/) | `GameCard` prijíma hru cez prop, `PlayerChip` posiela udalosť `remove` a `FilterBar` používa tri [pomenované väzby `v-model`](https://vuejs.org/guide/components/v-model.html#multiple-v-model-bindings). Obsah komponentov `MatchBadge` a `SectionHeading` určujú sloty. |
| [Vzhľad](src/style.css) | Tailwind CSS zabezpečuje responzívne rozloženie. Vuetify poskytuje odznak zhody `VChip` a upozornenie `VAlert` pri prázdnom výsledku. |

### Nasadenie

Po odoslaní zmien do vetvy `main` spustí [GitHub Actions](https://github.com/Dzoudzou13/PartyQueue/actions/workflows/deploy.yml) inštaláciu závislostí, kontrolu typov a zostavenie aplikácie. Po úspešnom zostavení zverejní obsah `dist/` na GitHub Pages.

[Konfigurácia nasadenia](.github/workflows/deploy.yml) vychádza z [návodu Vite pre GitHub Pages](https://vite.dev/guide/static-deploy.html#github-pages). Vďaka [relatívnym cestám vo Vite](vite.config.ts) a navigácii cez `createWebHashHistory()` funguje aj priame otvorenie a obnovenie stránky s detailom hry.

## Údaje a zdroje

[Katalóg hier](src/data/games.json) vychádza z verejných stránok IGDB a podkladov vydavateľov. Slovenské opisy a kategórie sú prispôsobené projektu. Obrázky hier sa načítavajú zo serverov služby Steam. [Ukážkové profily](src/data/demoData.ts) obsahujú zoznamy vlastnených hier podľa ID.

Počet hráčov sa vzťahuje na vybraný herný režim. Pri kooperácii a režime Online Free Play počíta PartyQueue aspoň s dvoma hráčmi. Údaj o bezplatnej hre sa vzťahuje na základnú verziu pre PC. Platformy sú zoskupené podľa rodín zariadení. Aplikácia neoveruje, či hráči na rôznych platformách môžu hrať spolu.

<details>
<summary>Zdroje a herné režimy pre všetkých 16 hier</summary>

| Hra | Rozsah pre partiu | Zdroje |
| --- | --- | --- |
| Rocket League | 2–8, Online Free Play | [IGDB](https://www.igdb.com/games/rocket-league) · [Psyonix](https://www.rocketleague.com/news/patch-notes-v2-46) · [Epic Games Store](https://store.epicgames.com/p/rocket-league?lang=en-US) |
| Overcooked! 2 | 2–4, online kooperácia | [IGDB](https://www.igdb.com/games/overcooked-2/presskit) · [Team17](https://www.team17.com/news/overcooked-2-faq) · [Steam](https://store.steampowered.com/app/728880/Overcooked_2/) |
| Among Us | 4–15, klasická online hra | [IGDB](https://www.igdb.com/games/among-us/presskit) · [Innersloth](https://www.innersloth.com/games/among-us/) · [Steam](https://store.steampowered.com/app/945360/Among_Us/) |
| Deep Rock Galactic | 2–4, online kooperácia | [IGDB](https://www.igdb.com/games/deep-rock-galactic/presskit) · [Steam](https://store.steampowered.com/app/548430/Deep_Rock_Galactic/) |
| R.E.P.O. | 2–6, online kooperácia | [IGDB](https://www.igdb.com/games/332780/presskit) · [Steam](https://store.steampowered.com/app/3241660/) |
| PEAK | 2–4, online kooperácia | [IGDB](https://www.igdb.com/games/peak--1) · [Steam](https://store.steampowered.com/app/3527290/) · [Landfall](https://www.youtube.com/watch?v=KtNDqRE0GBg) |
| Lethal Company | 2–4, online kooperácia | [IGDB](https://www.igdb.com/games/lethal-company) · [Steam](https://store.steampowered.com/app/1966720/) |
| Phasmophobia | 2–4, online kooperácia | [IGDB](https://www.igdb.com/games/phasmophobia) · [Steam](https://store.steampowered.com/app/739630/) · [Kinetic Games](https://kineticgames.zendesk.com/hc/en-gb/articles/4803235899935-Which-platforms-is-Phasmophobia-available-on) |
| It Takes Two | 2, kooperácia pre dvojicu | [IGDB](https://www.igdb.com/games/it-takes-two) · [Steam](https://store.steampowered.com/app/1426210/) · [EA](https://help.ea.com/en/articles/it-takes-two/it-takes-two/how-to-play/) |
| Split Fiction | 2, kooperácia pre dvojicu | [IGDB](https://www.igdb.com/games/split-fiction) · [Steam](https://store.steampowered.com/app/2001120/) · [EA](https://www.ea.com/games/split-fiction/split-fiction/news/out-now-on-nintendo-switch-2) |
| Stardew Valley | 2–8, online kooperácia na PC | [IGDB](https://www.igdb.com/games/stardew-valley) · [Steam](https://store.steampowered.com/app/413150/) · [Stardew Valley Wiki](https://stardewvalleywiki.com/Multiplayer) |
| PlateUp! | 2–4, online kooperácia | [IGDB](https://www.igdb.com/games/plateup) · [Steam](https://store.steampowered.com/app/1599600/) · [Yogscast Games](https://www.yogscast.games/plateup) |
| Brawlhalla | 2–8, súkromný online zápas | [IGDB](https://www.igdb.com/games/brawlhalla) · [Steam](https://store.steampowered.com/app/291550/) |
| Goose Goose Duck | 5–16, klasická online hra | [IGDB](https://www.igdb.com/games/goose-goose-duck) · [Steam](https://store.steampowered.com/app/1568590/) · [Gaggle Studios](https://steamcommunity.com/app/1568590/eventcomments/4031347296570245822/) |
| Valheim | 2–10, online kooperácia | [IGDB](https://www.igdb.com/games/valheim) · [Steam](https://store.steampowered.com/app/892970/) · [Iron Gate](https://www.valheimgame.com/support/valheim-1-0-faq/) |
| Unrailed! | 2–4, online kooperácia | [IGDB](https://www.igdb.com/games/unrailed) · [Steam](https://store.steampowered.com/app/1016920/) · [Xbox](https://www.xbox.com/en-US/games/store/unrailed/9NRLQNVKCGWC) |

</details>

---

**[Jozef Kušnierik](https://github.com/Dzoudzou13)** · Semestrálny projekt z predmetu Frontendové technológie
