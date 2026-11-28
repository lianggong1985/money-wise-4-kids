# 🐷 PiggyWise

**PiggyWise** (*Sparbank & Beslutssimulator för Barn*) is a child-friendly Swedish-language allowance manager and "what-if" spending simulator built with React and Vite. It helps kids build healthy money habits by visualizing coins, weighing purchases against opportunity costs, and saving toward a dream goal—while giving parents a PIN-protected dashboard to manage allowances, chores, and settings across devices on the local network.

---

## ✨ Features

### 👧 Child View
- **Interactive Piggy Bank (`Min Spargris`)**: Displays the child's spendable balance alongside a visual tray of 10-kr golden coins that plink when tapped, plus a squeaking piggy bank with Swedish voice read-aloud.
- **"What-If" Spending Simulator (`Tänk efter innan du handlar!`)**: Clicking a picture treat card (e.g., candy, ice cream, toy, game, cinema) or entering a custom price shows concrete trade-offs before buying:
  - How many lollipops (`Klubba / Godis`) the purchase equals
  - How many weeks it delays the child's Dream Goal
  - How much money will remain in the piggy bank
  - Choosing **"JAG SPARAR!"** triggers confetti, a celebratory fanfare, and awards a **Wisdom Star (`⭐`)**
- **Dream Goal Vault (`Mitt Stora Drömmål`)**: A separate savings goal with customizable icon, name, and target price, a visual progress bar, estimated weeks remaining, and deposit/withdraw modals.
- **Adventure Ledger (`Spar-Boken`)**: Filterable transaction history (`Alla`, `⭐ Sparat`, `🛍️ Handlat`, `🎁 Fått`).
- **Zero-Dependency Audio & Voice**: Synthesized Web Audio API sound effects (bubble pops, coin jingles, piggy squeak, fanfare) and Swedish (`sv-SE`) Web Speech API narration, both toggleable in the header.

### 🛡️ Parent Portal (`Föräldrapanelen`)
- **PIN & Math Gate**: Protected by a 4-digit PIN (default `1234` in clean state) with a multiplication fallback (`8 × 7`).
- **Allowance Rules (`Veckopeng`)**: Configure automatic weekly allowance amount, payout day, or trigger an instant payout.
- **Treat Cards (`Bildkort & Priser`)**: Add or remove visual treat cards used in the child's simulator.
- **Chores & Adjustments (`Sysslor & Belöning`)**: One-tap chore rewards or custom balance additions/deductions to either the piggy bank or Dream Goal vault.
- **Settings (`Valuta & PIN`)**: Update the child's name, currency symbol (`kr`, `$`, `€`, `£`), coin denomination, parent PIN, or reset data to a clean initial state.

---

## 🛠️ Tech Stack & Architecture

- **Frontend**: React 19, Vite 8, `canvas-confetti`, CSS custom design system (`src/index.css`)
- **Linting**: `oxlint` (`npm run lint`)
- **State & Persistence**:
  - `vite.config.js` includes a custom `databaseApiPlugin` middleware exposing `GET /api/state` and `POST /api/state`.
  - Application state is stored on disk in `data/economy.json`, auto-saved with a 300ms debounce, and polled every 10 seconds so multiple devices on the same network stay in sync.
  - Sound/speech mute preferences are stored in `localStorage`.

> **Note:** Because the `/api/state` backend endpoints are served by the Vite dev server middleware in `vite.config.js`, running via `npm run dev` (or `./start.sh`) is required for server-side JSON persistence.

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

### Other Scripts
```bash
npm run lint     # Run oxlint
npm run build    # Build production bundle to dist/
npm run preview  # Preview production build
```

---

## 📁 Project Structure

```text
├── data/
│   └── economy.json              # Persisted JSON state (balances, goal, treats, transactions, settings)
├── public/                       # Static assets (favicon.svg, manifest.json)
├── src/
│   ├── components/
│   │   ├── child/                # Child-facing UI (wallet, treats, simulator, goal, ledger, header)
│   │   ├── common/               # Shared UI (GoldenCoin / CoinTray, ToastNotification)
│   │   └── parent/               # ParentPinGate & ParentDashboard
│   ├── context/
│   │   └── EconomyContext.jsx    # Global economy state, allowance scheduler, sync & actions
│   ├── utils/
│   │   ├── soundEffects.js       # Web Audio API sound effects & Web Speech narration
│   │   └── storage.js            # /api/state client & default CLEAN_STATE
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── piggywise.service             # Sample systemd service unit
├── start.sh                      # LAN dev-server startup script
└── vite.config.js                # Vite config + /api/state JSON persistence middleware
```
