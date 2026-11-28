import React, { useState } from 'react';
import { EconomyProvider, useEconomy } from './context/EconomyContext';
import { HeaderHotbar } from './components/child/HeaderHotbar';
import { PiggyWalletCard } from './components/child/PiggyWalletCard';
import { QuickPictureTreats } from './components/child/QuickPictureTreats';
import { DreamGoalShowcase } from './components/child/DreamGoalShowcase';
import { ChoreBoard } from './components/child/ChoreBoard';
import { VisualAdventureLedger } from './components/child/VisualAdventureLedger';
import { WhatIfVisualSimulator } from './components/child/WhatIfVisualSimulator';
import { VaultTransferModal } from './components/child/VaultTransferModal';
import { ParentPinGate } from './components/parent/ParentPinGate';
import { ParentDashboard } from './components/parent/ParentDashboard';
import { ToastNotification } from './components/common/ToastNotification';

function MainApp() {
  const { activeProfileId } = useEconomy();
  const [isParentView, setIsParentView] = useState(false);
  const [isPinModalOpen, setIsPinModalOpen] = useState(false);
  const [selectedTreat, setSelectedTreat] = useState(null);
  const [isSimulatorOpen, setIsSimulatorOpen] = useState(false);
  const [isVaultDepositOpen, setIsVaultDepositOpen] = useState(false);
  const [isVaultWithdrawOpen, setIsVaultWithdrawOpen] = useState(false);

  const handleSelectTreat = (treat) => {
    setSelectedTreat(treat);
    setIsSimulatorOpen(true);
  };

  const handleCustomSpend = () => {
    setSelectedTreat({
      id: 'custom',
      name: 'Annat köp',
      price: 25,
      icon: '🏷️'
    });
    setIsSimulatorOpen(true);
  };

  return (
    <div className="app-container">
      <ToastNotification />

      {isParentView ? (
        <ParentDashboard key={activeProfileId} onExit={() => setIsParentView(false)} />
      ) : (
        <>
          <HeaderHotbar onOpenParentGate={() => setIsPinModalOpen(true)} />

          {/* Smiling Piggy Bank Spending Wallet */}
          <PiggyWalletCard />

          {/* Visual Picture Cards Grid (Visual Clues for small kids) */}
          <QuickPictureTreats 
            onSelectTreat={handleSelectTreat}
            onCustomSpend={handleCustomSpend}
          />

          {/* Dream Goal Showcase */}
          <DreamGoalShowcase 
            key={activeProfileId}
            onOpenDeposit={() => setIsVaultDepositOpen(true)}
            onOpenWithdraw={() => setIsVaultWithdrawOpen(true)}
          />

          {/* Customizable Chores Board */}
          <ChoreBoard />

          {/* Visual Adventure Ledger */}
          <VisualAdventureLedger />
        </>
      )}

      {/* Visual What-If Simulator Modal */}
      <WhatIfVisualSimulator 
        selectedTreat={selectedTreat}
        isOpen={isSimulatorOpen} 
        onClose={() => setIsSimulatorOpen(false)} 
      />

      {/* Goal Transfer Modals */}
      <VaultTransferModal 
        mode="deposit" 
        isOpen={isVaultDepositOpen} 
        onClose={() => setIsVaultDepositOpen(false)} 
      />

      <VaultTransferModal 
        mode="withdraw" 
        isOpen={isVaultWithdrawOpen} 
        onClose={() => setIsVaultWithdrawOpen(false)} 
      />

      {/* Parent PIN Lock Gate */}
      <ParentPinGate 
        isOpen={isPinModalOpen} 
        onSuccess={() => {
          setIsPinModalOpen(false);
          setIsParentView(true);
        }} 
        onClose={() => setIsPinModalOpen(false)} 
      />
    </div>
  );
}

export default function App() {
  return (
    <EconomyProvider>
      <MainApp />
    </EconomyProvider>
  );
}
