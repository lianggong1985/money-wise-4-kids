/**
 * Lightweight Swedish / English localization dictionary for PiggyWise.
 */

export const STRINGS = {
  sv: {
    // Loading & Header
    loading: 'Laddar PiggyWise...',
    bankSuffix: '{name}s Sparbank',
    starsLabel: 'Stjärnor',
    starTitle: 'Klicka för att se vad Spar-stjärnor betyder!',
    voiceOn: 'Röst: På',
    voiceOff: 'Röst: Av',
    voiceOnSpeech: 'Röstuppläsning är påslagen!',
    soundOn: 'Ljud: På',
    soundOff: 'Ljud: Av',
    parentBtn: '🔒 Förälder',
    langToggle: '🇸🇪 SV',
    starModalTitle: 'Vad är Spar-stjärnor?',
    starModalDesc:
      'Varje gång du väljer att klicka på "JAG SPARAR! 👍" istället för att handla godis eller leksaker får du 1 Spar-stjärna!',
    starModalCount: 'Du har samlat ihop {count} stjärnor.',
    starModalNext: '{remaining} kvar till {icon} {title}!',
    starModalAllUnlocked: 'Du har låst upp alla märken! 🌟',
    starModalBonus: '🎁 Var {every}:e stjärna ger +{amount} i spargrisen!',
    starModalClose: 'Jag förstår! 👍',
    starSpeech:
      'Du har {count} spar-stjärnor! Du får en stjärna varje gång du väljer att spara dina pengar.',

    // Piggy Wallet
    myPiggyBank: 'Min Spargris',
    weeklyAllowanceBadge: '📅 Veckopeng: {amount} varje vecka',
    spendingMoneyLabel: 'Fickpengar att använda:',
    coinsCountLabel: '{count} st {coinValue}-{unit} guldmynt',
    tipTitle: '💡 Tips:',
    tipBody: 'Du bestämmer själv över dina fickpengar!',
    coinTrayHeader: 'Dina mynt i spargrisen (1 mynt = {coinValue} {symbol}):',
    coinTrayEmpty: 'Spargrisen är tom. Spara några mynt!',
    coinTrayMore: '+{count} guldmynt till!',
    coinTrayFooter: '🪙 1 guldmynt = {coinValue} {symbol} ({count} st mynt)',
    coinTrayHint: 'Tryck på mynten för att höra dem plinga! 🎵',
    coinTitle: 'Guldmynt ({value} {symbol}) — Klicka för att plinga!',
    piggySpeech: 'Du har {balance} i din spargris! Det är {count} stycken guldmynt.',

    // Quick Picture Treats
    whatToBuyTitle: 'Vad vill du köpa? (Testa här!)',
    whatToBuySubtitle: 'Klicka på en bild för att se vad som händer innan du handlar',
    customPurchase: 'Annat köp',
    customPriceHint: 'Skriv eget pris',
    treatSpeech: '{name} kostar {price}.',

    // What-If Simulator
    simTitle: 'Tänk efter innan du handlar!',
    simSubtitle: 'Vad händer med dina mynt?',
    readAloud: '🔊 Läs upp',
    simSpeech:
      '{name} kostar {cost}. Om du köper har du {remaining} kvar. Det motsvarar {candies} klubbor. Vill du spara eller köpa?',
    simSavedSpeech: 'Fantastiskt! Du valde att spara dina mynt. Du får en spar-stjärna!',
    simVictoryTitle: 'SUPERBRA VAL!',
    simVictoryBody: 'Du valde att behålla dina {cost}! Nu är du mycket närmare ditt drömmål {goal}.',
    simVictoryBadge: '⭐ +1 Ny Spar-stjärna!',
    simBackToPiggy: '🎉 Tillbaka till Spargrisen',
    simPriceLabel: 'Pris:',
    simCandiesLost: 'Lika mycket som {count} klubbor!',
    simCandiesDesc: 'som du inte kan köpa senare.',
    simNoCandies: 'Inga klubbor',
    simDelaysGoal: 'Försenar "{goal}" med {weeks} veckor',
    simDelaysHint: 'Dina sparade pengar växer snabbare om du sparar istället!',
    simLeftAfter: 'Kvar i Spargrisen efteråt:',
    simNotEnough: '⚠️ Du har tyvärr inte tillräckligt med mynt i spargrisen för detta än!',
    simSaveBtn: '👍 JAG SPARAR! (+1 Stjärna ⭐)',
    simBuyBtn: '🛍️ Jag vill verkligen ha den — Handla nu',

    // Dream Goal
    goalTitle: 'Mitt Stora Drömmål',
    goalSubtitle: 'Här sparar du till något du verkligen längtar efter',
    listenBtn: '🔊 Lyssna',
    editGoalBtn: '✏️ Ändra Drömmål',
    cancelBtn: '✕ Avbryt',
    goalFormTitle: 'Välj vad du vill spara till:',
    goalFormStep1: '1. Välj en bild för ditt mål:',
    goalFormStep2: '2. Vad heter målet?',
    goalFormStep3: '3. Hur mycket kostar den? ({symbol})',
    goalSaveBtn: '💾 Spara mitt nya Drömmål',
    goalCancel: 'Avbryt',
    goalTargetPrice: 'Målpris:',
    goalSavedLabel: 'Sparat i drömmålet ✨',
    goalInterestBadge: '🌱 +{rate}% sparränta / vecka',
    goalProgress: 'Framsteg: {percent}% klart',
    goalCompleteBanner: '🎉 MÅLET ÄR UPPNÅTT! DU KAN KÖPA DEN!',
    goalRemaining: '{remaining} kvar (~{weeks} veckor med veckopeng)',
    goalClaimBtn: '🏆 Hämta mitt drömmål & välj nästa!',
    goalDepositBtn: '📥 Spara mynt i drömmålet',
    goalWithdrawBtn: '📤 Ta ut till spargrisen',
    goalSpeech: 'Ditt drömmål är {name}. Du har sparat {saved} av {target}. Det är {percent} procent!',
    goalClaimSpeech: 'Grattis! Du har sparat ihop till {name}! Dags att välja ett nytt drömmål.',
    trophyTitle: 'Troféhylla ({count} uppnådda drömmål)',

    // Vault Modal
    vaultDepositTitle: 'Spara till {goal}',
    vaultWithdrawTitle: 'Ta ut till Spargrisen',
    vaultAvailable: 'Tillgängligt att flytta:',
    vaultAmountLabel: 'Hur mycket vill du flytta? ({symbol})',
    vaultDepositBtn: '📥 Lägg mynten i målet',
    vaultWithdrawBtn: '📤 Flytta till spargrisen',

    // Chores Board
    choreBoardTitle: 'Tjäna Extra Mynt (Sysslor)',
    choreBoardSubtitle: 'Hjälp till hemma och säg till när du är klar!',
    chorePendingBadge: '⏳ {count} väntar på godkännande',
    choreDoneBtn: '🙋 Jag är klar!',
    choreWaitingBtn: '⏳ Väntar på förälder',
    choreSpeech: 'Bra jobbat med {label}! Nu får en vuxen godkänna.',

    // Ledger
    ledgerTitle: 'Spar-Boken (Historik)',
    filterAll: 'Alla',
    filterSaves: '⭐ Sparat',
    filterSpends: '🛍️ Handlat',
    filterIncome: '🎁 Fått',
    ledgerEmpty: 'Inga händelser här än.',
    ledgerStarBadge: '+1 ⭐ STJÄRNA',

    // Parent Gate & Dashboard
    parentLockTitle: 'Föräldralås',
    parentPinPrompt: 'Ange 4-siffrig PIN (Standard: 1234)',
    parentPinWrong: 'Fel PIN-kod! Försök igen.',
    parentPinForgot: 'Glömt PIN? Lös mattefrågan',
    parentMathPrompt: 'Svara på frågan för att logga in som förälder:',
    parentMathWrong: 'Fel svar. Försök igen.',
    parentMathSubmit: 'Öppna föräldraläge',
    parentBackToPin: '← Tillbaka till 4-siffrig PIN',
    parentTitle: 'Föräldrapanelen',
    parentSubtitle: 'Hantera veckopeng, bildkort och regler för {name}',
    parentExit: '← Tillbaka till Barnläget',
    parentWalletLabel: 'Spargrisens saldo:',
    parentGoalLabel: 'Drömmålet ({goal}):',
    tabAllowance: '📅 Veckopeng',
    tabTreats: '🍭 Bildkort & Priser',
    tabAdjust: '⚡ Sysslor & Belöning',
    tabAdjustPending: '⚡ Sysslor ({count})',
    tabSettings: '⚙️ Valuta & PIN'
  },
  en: {
    // Loading & Header
    loading: 'Loading PiggyWise...',
    bankSuffix: "{name}'s Bank",
    starsLabel: 'Stars',
    starTitle: 'Click to see what Savings Stars mean!',
    voiceOn: 'Voice: On',
    voiceOff: 'Voice: Off',
    voiceOnSpeech: 'Voice read-aloud is turned on!',
    soundOn: 'Sound: On',
    soundOff: 'Sound: Off',
    parentBtn: '🔒 Parent',
    langToggle: '🇬🇧 EN',
    starModalTitle: 'What are Savings Stars?',
    starModalDesc:
      'Every time you choose "I\'LL SAVE IT! 👍" instead of buying candy or toys, you earn 1 Savings Star!',
    starModalCount: 'You have collected {count} stars.',
    starModalNext: '{remaining} left until {icon} {title}!',
    starModalAllUnlocked: 'You unlocked every badge! 🌟',
    starModalBonus: '🎁 Every {every} stars gives +{amount} to your piggy bank!',
    starModalClose: 'Got it! 👍',
    starSpeech:
      'You have {count} savings stars! You get a star every time you choose to save your money.',

    // Piggy Wallet
    myPiggyBank: 'My Piggy Bank',
    weeklyAllowanceBadge: '📅 Allowance: {amount} every week',
    spendingMoneyLabel: 'Spending money available:',
    coinsCountLabel: '{count} × {coinValue} {symbol} gold coins',
    tipTitle: '💡 Tip:',
    tipBody: 'You decide how to use your pocket money!',
    coinTrayHeader: 'Your coins in the piggy bank (1 coin = {coinValue} {symbol}):',
    coinTrayEmpty: 'Piggy bank is empty. Save some coins!',
    coinTrayMore: '+{count} more gold coins!',
    coinTrayFooter: '🪙 1 gold coin = {coinValue} {symbol} ({count} coins)',
    coinTrayHint: 'Tap the coins to hear them jingle! 🎵',
    coinTitle: 'Gold coin ({value} {symbol}) — Tap to jingle!',
    piggySpeech: 'You have {balance} in your piggy bank! That is {count} gold coins.',

    // Quick Picture Treats
    whatToBuyTitle: 'What do you want to buy? (Try it!)',
    whatToBuySubtitle: 'Tap a picture to see what happens before you buy',
    customPurchase: 'Other item',
    customPriceHint: 'Enter price',
    treatSpeech: '{name} costs {price}.',

    // What-If Simulator
    simTitle: 'Think before you buy!',
    simSubtitle: 'What happens to your coins?',
    readAloud: '🔊 Read aloud',
    simSpeech:
      '{name} costs {cost}. If you buy it you will have {remaining} left. That equals {candies} candies. Do you want to save or buy?',
    simSavedSpeech: 'Awesome! You chose to save your coins. You earned a savings star!',
    simVictoryTitle: 'GREAT CHOICE!',
    simVictoryBody: 'You chose to keep your {cost}! Now you are closer to your dream goal {goal}.',
    simVictoryBadge: '⭐ +1 New Savings Star!',
    simBackToPiggy: '🎉 Back to Piggy Bank',
    simPriceLabel: 'Price:',
    simCandiesLost: 'Same as {count} candies!',
    simCandiesDesc: "that you won't be able to buy later.",
    simNoCandies: 'No candies',
    simDelaysGoal: 'Delays "{goal}" by {weeks} weeks',
    simDelaysHint: 'Your savings grow faster when you choose to save!',
    simLeftAfter: 'Left in Piggy Bank afterward:',
    simNotEnough: "⚠️ You don't have enough coins in your piggy bank for this yet!",
    simSaveBtn: "👍 I'LL SAVE IT! (+1 Star ⭐)",
    simBuyBtn: '🛍️ I really want it — Buy now',

    // Dream Goal
    goalTitle: 'My Big Dream Goal',
    goalSubtitle: 'Save here for something you really want',
    listenBtn: '🔊 Listen',
    editGoalBtn: '✏️ Edit Goal',
    cancelBtn: '✕ Cancel',
    goalFormTitle: 'Choose what to save for:',
    goalFormStep1: '1. Pick an icon for your goal:',
    goalFormStep2: '2. What is the goal called?',
    goalFormStep3: '3. How much does it cost? ({symbol})',
    goalSaveBtn: '💾 Save my Dream Goal',
    goalCancel: 'Cancel',
    goalTargetPrice: 'Target price:',
    goalSavedLabel: 'Saved toward goal ✨',
    goalInterestBadge: '🌱 +{rate}% interest / week',
    goalProgress: 'Progress: {percent}% complete',
    goalCompleteBanner: '🎉 GOAL REACHED! YOU CAN BUY IT!',
    goalRemaining: '{remaining} left (~{weeks} weeks of allowance)',
    goalClaimBtn: '🏆 Claim my Dream Goal & pick next!',
    goalDepositBtn: '📥 Save coins into goal',
    goalWithdrawBtn: '📤 Move back to piggy bank',
    goalSpeech: 'Your dream goal is {name}. You have saved {saved} out of {target}. That is {percent} percent!',
    goalClaimSpeech: 'Congratulations! You saved enough for {name}! Time to pick a new dream goal.',
    trophyTitle: 'Trophy Shelf ({count} achieved goals)',

    // Vault Modal
    vaultDepositTitle: 'Save for {goal}',
    vaultWithdrawTitle: 'Move to Piggy Bank',
    vaultAvailable: 'Available to move:',
    vaultAmountLabel: 'How much do you want to move? ({symbol})',
    vaultDepositBtn: '📥 Put coins into goal',
    vaultWithdrawBtn: '📤 Move to piggy bank',

    // Chores Board
    choreBoardTitle: 'Earn Extra Coins (Chores)',
    choreBoardSubtitle: 'Help out at home and tap when you are done!',
    chorePendingBadge: '⏳ {count} waiting for approval',
    choreDoneBtn: "🙋 I'm done!",
    choreWaitingBtn: '⏳ Waiting for parent',
    choreSpeech: 'Great job with {label}! Now a parent can approve it.',

    // Ledger
    ledgerTitle: 'Savings Ledger (History)',
    filterAll: 'All',
    filterSaves: '⭐ Saved',
    filterSpends: '🛍️ Spent',
    filterIncome: '🎁 Earned',
    ledgerEmpty: 'No entries here yet.',
    ledgerStarBadge: '+1 ⭐ STAR',

    // Parent Gate & Dashboard
    parentLockTitle: 'Parent Lock',
    parentPinPrompt: 'Enter 4-digit PIN (Default: 1234)',
    parentPinWrong: 'Wrong PIN! Try again.',
    parentPinForgot: 'Forgot PIN? Solve math question',
    parentMathPrompt: 'Answer to unlock Parent Mode:',
    parentMathWrong: 'Wrong answer. Try again.',
    parentMathSubmit: 'Open Parent Mode',
    parentBackToPin: '← Back to 4-digit PIN',
    parentTitle: 'Parent Dashboard',
    parentSubtitle: 'Manage allowance, treat cards and rules for {name}',
    parentExit: '← Back to Child View',
    parentWalletLabel: 'Piggy Bank balance:',
    parentGoalLabel: 'Dream Goal ({goal}):',
    tabAllowance: '📅 Allowance',
    tabTreats: '🍭 Treats & Prices',
    tabAdjust: '⚡ Chores & Rewards',
    tabAdjustPending: '⚡ Chores ({count})',
    tabSettings: '⚙️ Currency & PIN'
  }
};

export function getSpeechLocale(language = 'sv') {
  return language === 'en' ? 'en-US' : 'sv-SE';
}

export function translate(language = 'sv', key, vars = {}) {
  const dict = STRINGS[language] || STRINGS.sv;
  let text = dict[key] ?? STRINGS.sv[key] ?? key;
  for (const [k, v] of Object.entries(vars)) {
    text = text.replaceAll(`{${k}}`, String(v));
  }
  return text;
}
