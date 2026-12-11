# PartyQueue

PartyQueue pomáha partii hráčov vybrať hru na spoločný večer.

Projekt vznikol cez `npm create vue@latest`. Používa Vue 3, TypeScript, Composition API, Vue Router, Pinia, Tailwind CSS a komponenty Vuetify. Katalóg obsahuje 16 hier a zostava partie používa ukážkové údaje.

## Lokálny náhľad

```sh
npm ci
npm run dev
```

Príkazy spusti v koreňovom priečinku repozitára. Otvor adresu, ktorú vypíše Vite.

Produkčný build vytvoríš príkazom `npm run build`.

## Prehľad implementácie

Nasledujúce kroky opisujú, ako sú jednotlivé časti projektu prepojené. Pinia počíta zhody a komponenty zobrazujú výsledok. Počty vlastníkov sa spočítajú raz pre celú partiu a pri každej hre sa vyhľadajú podľa jej ID. Odznak zhody používa Vuetify `VChip` a stav bez výsledkov v katalógu používa `VAlert`.

### 01 · Typy a ukážkové dáta

Súbory [src/types/partyqueue.ts](src/types/partyqueue.ts), [src/data/games.json](src/data/games.json) a [src/data/demoData.ts](src/data/demoData.ts).

- Definuj `Game` podľa polí v JSON a `Player` podľa komentára v TypeScripte. Pre žáner, platformu a farbu použi `string`, aby sa importovaný JSON dal priradiť k `Game[]`.
- V `demoData.ts` použi `import games from './games.json'` a exportuj importované pole ako `demoGames` typu `Game[]`. Katalóg je súčasťou projektu a funguje bez API kľúča. [Import JSON vo Vite](https://vite.dev/guide/features.html#json)
- Do `demoPlayers: Player[]` pridaj Jozefa, Mareka, Niku, Tomáša a jedného náhradníka. Jozef je aktuálny hráč. Prvé tri hry majú všetci členovia úvodnej partie. Deep Rock Galactic majú Marek, Nika a Tomáš. Náhradníkovi daj inú zostavu hier, aby sa jeho pridaním zmenila zhoda.
- **Hotovo, keď** vlastníctvo zapisuješ cez ID hier a `npm run type-check` prejde.

#### Zdroje katalógu

Katalóg vznikol z verejných stránok IGDB a podkladov vydavateľov. Slovenské popisy, kategórie filtrov, emoji a farby sú prispôsobené PartyQueue. Platformy sú zoskupené podľa rodín zariadení. Zoznam platforiem nepotvrdzuje, že môžu hrať navzájom. `isFree` označuje dostupnosť základnej hry zadarmo na PC.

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

Minimálne dvaja hráči pri kooperácii a Online Free Play sú pravidlom nášho výberu pre partiu. Niektoré z týchto hier podporujú aj hranie osamote.

### 02 · Spoločný stav v Pinia

Súbor [src/stores/party.ts](src/stores/party.ts).

- Vytvor `usePartyStore` cez `defineStore` so setup funkciou. Katalóg inicializuj z `demoGames`. V `ref` drž katalóg, hráčov, ID aktívnej partie a ID hier na wishliste. Jozefovo vlastníctvo drž v jeho `ownedGameIds`.
- Cez `computed` odvoď aktuálneho hráča, aktívnych hráčov, vlastnené hry a wishlist. V `gameMatches` nech má každá položka tvar `{ game, ownedCount, playerCount, isSuitable }`. Vlastníkov počítaj z aktívnej partie. `isSuitable` určuje, či počet aktívnych hráčov spadá do rozsahu medzi `minPlayers` a `maxPlayers`.
- V `commonGames` vráť pole hier z vhodných zhôd, pri ktorých má hru každý člen neprázdnej partie. Syntax opisuje [návod na setup store](https://pinia.vuejs.org/core-concepts/#setup-stores).
- **Hotovo, keď** v store vieš ukázať rozdiel medzi zhodou `4 zo 4` a `3 zo 4` a vieš vysvetliť, prečo sa zhoda počíta cez `computed`.

### 03 · Props, sloty a formulár

Súbory [GameCard.vue](src/components/GameCard.vue), [PlayerChip.vue](src/components/PlayerChip.vue), [MatchBadge.vue](src/components/MatchBadge.vue) a [FilterBar.vue](src/components/FilterBar.vue). [SectionHeading.vue](src/components/SectionHeading.vue) už zdieľa nadpis cez sloty.

- Kartu, hráča a odznak uprav tak, aby prijímali typované props. Kým migruješ stránky, nechaj nové props voliteľné a pri ich absencii zobraz dnešný obsah zo slotov. Po kroku 08 môžeš zmeniť props na povinné a odstrániť už nepoužívané sloty. Slot `footer` na karte ponechaj.
- Pre filter priprav pomenované modely `search`, `genre` a `platform`. Žáner a platforma majú možnosť „Všetky“ s prázdnou hodnotou. Ponúkni žánre a platformy, ktoré používa katalóg. Použi `defineModel` a [pomenované v-model väzby](https://vuejs.org/guide/components/v-model.html#multiple-v-model-bindings).
- Filter sprístupni pre každú stránku až po pripojení jej filtrovania v kroku 04 alebo 06. Na prechodné obdobie môžeš stav `disabled` ovládať propom.
- **Hotovo, keď** aplikácia stále zobrazí ukážkové karty, hráčov aj odznaky a komponenty vedia prijať údaje od rodiča.

### 04 · Katalóg a vyhľadávanie

Súbor [GamesView.vue](src/views/GamesView.vue).

- Vytvor tri lokálne `ref` s prázdnou hodnotou a prepoj ich s `FilterBar`. Cez `computed` filtruj výsledky zo store podľa názvu, žánru a platformy naraz. Pri názve odignoruj veľké písmená a medzery na krajoch.
- Statické karty nahraď jedným `GameCard` s `v-for` a `:key` podľa ID hry. Dynamicky zobraz aj počet výsledkov, odznak zhody a stav bez výsledkov.
- **Hotovo, keď** vyhľadanie ` rocket ` zobrazí Rocket League a doplnenie žánru Party zobrazí stav bez výsledkov.

### 05 · Detail hry, vlastníctvo a wishlist

Súbory [router/index.ts](src/router/index.ts), [GameDetailView.vue](src/views/GameDetailView.vue), [GamesView.vue](src/views/GamesView.vue) a [stores/party.ts](src/stores/party.ts).

- Zmeň segment `rocket-league` na `:id`. V katalógu otvor detail každej hry cez pomenovanú route `game-detail` s jej ID. V detaile nájdi hru cez `useRoute` a zobraz údaje z katalógu. Pre neplatné ID zobraz stav s odkazom späť.
- Pridaj tlačidlá na zmenu vlastníctva a wishlistu. Po kliknutí zavolaj akciu v store. Hra môže byť na wishliste, kým ju hráč nevlastní. Keď ju označí ako vlastnenú, odstráň ju z wishlistu.
- Pri každom aktívnom hráčovi zobraz, či hru má. Odznak preber zo spoločného výpočtu v store.
- **Hotovo, keď** sa otvorí detail dvoch rôznych hier, neznáme ID zobrazí správu a označenie Deep Rock Galactic za vlastnenú hru zmení počet vlastníkov z 3 na 4.

### 06 · Moja knižnica

Súbor [LibraryView.vue](src/views/LibraryView.vue).

- Zobraz dve sekcie zo store: hry, ktoré vlastním, a hry, ktoré si chcem zahrať. V každej nahradíš ukážkové položky komponentom `GameCard` vo `v-for` s odkazom na detail.
- Zapoj `FilterBar` pre obe sekcie. Použi rovnaké pravidlá ako v katalógu. Keď obe stránky fungujú, môžeš spoločné pravidlá filtrovania presunúť do jednej funkcie. Je to jednoduché zlepšenie, ktoré vieš ukázať na prezentácii.
- **Hotovo, keď** po kliknutí na „Chcem si zahrať“ pri nevlastnenej hre vidíš hru na wishliste a po označení „Vlastním“ sa presunie do druhej sekcie.

### 07 · Správa partie a zhoda

Súbory [PartyView.vue](src/views/PartyView.vue), [PlayerChip.vue](src/components/PlayerChip.vue), [stores/party.ts](src/stores/party.ts) a [App.vue](src/App.vue).

- Zostavu vykresli zo store. Pridaj výber z dostupných hráčov a odošli jeho hodnotu do akcie `addPlayer`. Hostiteľ zostáva v partii. Pre ostatných hráčov pridaj v `PlayerChip` tlačidlo, ktoré cez `defineEmits` odošle `remove` s ID. `PartyView` udalosť zachytí a zavolá `removePlayer`.
- Najlepšie zhody ber zo store. Vypíš vhodné hry s aspoň jedným vlastníkom a zoraď ich zostupne podľa počtu vlastníkov. Meno a iniciálu v hlavičke preber z aktuálneho hráča.
- **Hotovo, keď** vieš pridať náhradníka a hráča odobrať bez duplicít, počet členov sa zmení a zhoda sa prepočíta aj po návrate do katalógu.

### 08 · Lobby a výber hry

Súbor [LobbyView.vue](src/views/LobbyView.vue).

- Vypíš aktívnych hráčov a spoločné hry zo store. Prvá spoločná hra je úvodný tip. Odkazy v tipe aj na kartách smerujú na detail konkrétnej hry.
- `Vybrať inú` vyberie náhodne spomedzi ostatných spoločných hier. Pri jedinej možnosti je tlačidlo vypnuté. Ak partia nemá spoločnú hru, zobraz správu s odkazom na katalóg. Ak sa zostava zmení a starý tip prestane vyhovovať, použi prvú dostupnú hru.
- **Hotovo, keď** vieš ukázať výber inej hry, stav s jednou hrou aj stav bez spoločnej hry.

### 09 · Bonus za perzistenciu

Súbor [stores/party.ts](src/stores/party.ts).

- Pod kľúčom `partyqueue:v1` ulož iba ID vlastnených hier aktuálneho hráča, ID wishlistu a ID aktívnych hráčov. Na uloženie použi JSON. Údaje načítaj pri vytvorení store a zmeny ukladaj cez `watch`.
- Pri chýbajúcich alebo poškodených údajoch použi ukážkový stav. Pri obnove zahoď neznáme ID a duplicity. Ponechaj hostiteľa v partii.
- **Hotovo, keď** po obnovení ostane vlastníctvo, wishlist aj zostava. Skús aj poškodenú hodnotu kľúča. Stránka má naďalej fungovať.

### 10 · Kontrola a odovzdanie

- Spusti `npm run type-check` a `npm run build`. V prehliadači prejdi všetkých päť obrazoviek s otvorenou konzolou a pozri, či neobsahuje chyby ani varovania. Skús vyprázdniť výsledky filtra a priamo otvoriť platný aj neplatný detail.
- Na GitHube nastav **Settings → Pages → Source → GitHub Actions**. Pridaj `.github/workflows/deploy.yml`, ktorý použije verziu Node podľa `engines.node` v `package.json`, spustí `npm ci` a `npm run build` a nasadí priečinok `dist`. Použi [postup pre Vite a GitHub Pages](https://vite.dev/guide/static-deploy.html#github-pages).
- Over verejný prístup k repozitáru a obnov na zverejnenom webe priamo detail hry cez adresu s `#/hry/rocket-league`. Do README pridaj odkaz na web a krátky popis ovládania.
- Na prezentáciu si priprav jeden príklad pre props, emit udalosti, `v-model`, `computed`, spoločný stav v Pinia a parameter detailu vo Vue Routeri.
