# 🐷 PiggyWise

**PiggyWise** (*Sparbank & Beslutssimulator för Barn*) is a bilingual (Swedish / English) child-friendly allowance manager and "what-if" spending simulator built with React and Vite. It helps kids build healthy money habits by visualizing coins, weighing purchases against opportunity costs, completing chores, and saving toward dream goals—while giving parents a PIN-protected dashboard to manage allowances, chores, interest, and multiple child profiles across devices on the local network.

---

## ✨ Features

### 👧 Child View
- **Multi-Child Switcher & Avatars**: Switch between sibling profiles directly from the header when multiple profiles exist, each with its own avatar, balance, dream goal, chores, stars, and ledger.
- **Interactive Piggy Bank (`Min Spargris` / `My Piggy Bank`)**: Displays the child's spendable balance alongside a visual tray of golden coins (matching the configured `coinValue` and currency symbol) that plink when tapped, plus a squeaking piggy bank with voice read-aloud.
- **"What-If" Spending Simulator (`Tänk efter innan du handlar!` / `Think before you buy!`)**: Clicking a picture treat card or entering a custom price shows concrete trade-offs before buying:
  - How many lollipops/candies the purchase equals
  - How many weeks it delays the child's Dream Goal
  - How much money will remain in the piggy bank
  - Choosing **"JAG SPARAR!" / "I'LL SAVE IT!"** triggers confetti, a celebratory fanfare, and awards a **Wisdom Star (`⭐`)**
- **Wisdom Star Milestone Badges**: Earn collectible rank badges (`🌱` 1⭐, `🐥` 5⭐, `🦊` 10⭐, `🦉` 25⭐, `👑` 50⭐) with optional automatic parent cash bonuses.
- **Dream Goal Vault & Trophy Shelf (`Mitt Stora Drömmål` / `My Big Dream Goal`)**: Customizable goal icon, name, and target price, progress bar, optional weekly savings interest badge, deposit/withdraw modals, and a **"Claim Dream Goal"** celebration flow that archives completed goals onto a **Trophy Shelf (`🏆`)**.
- **Chores Board (`Tjäna Extra Mynt` / `Earn Extra Coins`)**: Kids can view household chores and tap **"Jag är klar! / I'm done!"** to send a completion request for parent approval.
- **Adventure Ledger (`Spar-Boken` / `Savings Ledger`)**: Filterable transaction history (`Alla` / `All`, `⭐ Sparat` / `Saved`, `🛍️ Handlat` / `Spent`, `🎁 Fått` / `Earned`).
- **Bilingual Audio & Voice (`🇸🇪 SV` / `🇬🇧 EN`)**: Toggle between Swedish and English UI copy, synthesized Web Audio API sound effects, and matching `sv-SE` / `en-US` Web Speech API narration.

### 🛡️ Parent Portal (`Föräldrapanelen` / `Parent Dashboard`)
- **PIN & Math Gate**: Protected by a 4-digit PIN (default `1234` in clean state, with backspace support) and an `8 × 7` multiplication fallback.
- **Allowance, Star Bonus & Savings Interest**: Configure automatic weekly allowance aligned to a chosen weekday (`dayOfWeek`), trigger instant payouts, enable automatic Wisdom Star milestone bonuses, and enable weekly compounding savings interest on the Dream Goal vault.
- **Treat Cards**: Add or remove visual treat cards used in the child's simulator.
- **Chores & Requests**: Approve or decline pending kid chore requests, grant one-tap chore rewards, add/delete custom chores, or make manual adjustments to either the piggy bank or Dream Goal vault.
- **Profiles, Currency & PIN**: Create/switch/delete child profiles with custom avatars, configure currency symbol (`kr`, `$`, `€`, `£`), coin denomination (`coinValue`), and parent PIN, or reset to a clean initial state.

---

## 🛠️ Tech Stack & Architecture

- **Frontend**: React 19, Vite 8, `canvas-confetti`, CSS custom design system (`src/index.css`)
- **Linting & Tests**: `oxlint` (`npm run lint`) and Node.js built-in test runner (`npm test`)
- **State & Persistence**:
  - `vite.config.js` includes a `databaseApiPlugin` middleware exposing `GET /api/state` and `POST /api/state` in both `vite dev` and `vite preview`.
  - Application state is stored on disk in `data/economy.json` (auto-seeded from `createCleanState()` if missing), auto-saved with a 300ms debounce, and polled every 10 seconds using `lastUpdated` timestamps so multiple devices on the same network stay in sync.
  - Legacy single-child `data/economy.json` files are automatically migrated to the multi-profile format on load without losing existing balances or history.
  - Sound/speech mute preferences are stored in `localStorage`.

---

## 🚀 Getting Started

### Prerequisites
- Node.js & npm

### Install & Run Locally
```bash
npm install
npm run dev
```

### Run on Local Network (LAN)
Use the included helper script to bind Vite to all network interfaces on port `5173` (for phones/tablets on the same Wi-Fi):
```bash
./start.sh
```
Or run directly:
```bash
npm run dev -- --host --port 5173
```

An example systemd unit file is also provided in [`piggywise.service`](./piggywise.service) (update `WorkingDirectory` and `PATH` to match your host environment before use).

### Test, Lint & Build
```bash
npm test       # Run unit tests (node --test)
npm run lint   # Run oxlint
npm run build  # Build production bundle to dist/
npm run preview
```

---

## 📁 Project Structure

```text
├── data/
│   └── economy.json              # Persisted JSON state (profiles, balances, goals, chores, transactions)
├── public/                       # Static assets (favicon.svg, manifest.json)
├── src/
│   ├── components/
│   │   ├── child/                # Child-facing UI (header, wallet, treats, simulator, goal, chores, ledger)
│   │   ├── common/               # Shared UI (GoldenCoin / CoinTray, ToastNotification)
│   │   └── parent/               # ParentPinGate & ParentDashboard
│   ├── context/
│   │   └── EconomyContext.jsx    # Global economy state, scheduled payouts, sync & actions
│   ├── utils/
│   │   ├── defaultState.js       # Shared clean state & profile factory
│   │   ├── economyHelpers.js     # Allowance schedule, interest, stars & currency formatting
│   │   ├── i18n.js               # Swedish / English localization dictionary
│   │   ├── profileHelpers.js     # Multi-profile migration, syncing & scheduled payout processor
│   │   ├── soundEffects.js       # Web Audio API sound effects & Web Speech narration
│   │   └── storage.js            # /api/state client
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── tests/
│   └── economy.test.mjs          # Unit tests for scheduling, interest, stars, profiles & i18n
├── index.html
├── package.json
├── piggywise.service             # Sample systemd service unit
├── start.sh                      # LAN dev-server startup script
└── vite.config.js                # Vite config + /api/state JSON persistence middleware
```
