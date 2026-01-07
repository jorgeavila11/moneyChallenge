import { useState, useEffect } from "react";
import { Helmet } from "react-helmet-async";
import DepositGrid from "@/components/DepositGrid";
import ProgressHeader from "@/components/ProgressHeader";
import SettingsDialog from "@/components/SettingsDialog";
import CongratulationsModal from "@/components/CongratulationsModal";
import { useDepositChallenge } from "@/hooks/useDepositChallenge";

const Index = () => {
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [congratsOpen, setCongratsOpen] = useState(false);
  const [hasShownCongrats, setHasShownCongrats] = useState(false);
  const [selectedMonth, setSelectedMonth] = useState(() => {
    const currentMonth = (new Date().getMonth() + 1).toString().padStart(2, '0');
    return localStorage.getItem('selected-month') || currentMonth;
  });

  const {
    totalDeposits,
    challengeName,
    primaryColor,
    backgroundColor,
    completedDeposits,
    completedCount,
    totalAccumulated,
    goalAmount,
    isCompleted,
    toggleDeposit,
    updateSettings,
    resetChallenge,
  } = useDepositChallenge();

  useEffect(() => {
    localStorage.setItem('selected-month', selectedMonth);
  }, [selectedMonth]);

  useEffect(() => {
    if (isCompleted && !hasShownCongrats) {
      setCongratsOpen(true);
      setHasShownCongrats(true);
    }
  }, [isCompleted, hasShownCongrats]);

  useEffect(() => {
    if (!isCompleted) {
      setHasShownCongrats(false);
    }
  }, [isCompleted]);

  return (
    <>
      <Helmet>
        <title>{`${challengeName} ${totalDeposits} depósitos | Economize Dinheiro`}</title>
        <meta 
          name="description" 
          content="Aplicativo de desafio de depósitos para ajudar você a economizar dinheiro de forma divertida e visual." 
        />
      </Helmet>

      <main className="min-h-screen bg-background py-6 px-4">
        <div className="container max-w-2xl mx-auto">
          <ProgressHeader
            totalDeposits={totalDeposits}
            challengeName={challengeName}
            completedCount={completedCount}
            totalAccumulated={totalAccumulated}
            goalAmount={goalAmount}
            selectedMonth={selectedMonth}
            onMonthChange={setSelectedMonth}
            onOpenSettings={() => setSettingsOpen(true)}
            onReset={resetChallenge}
          />

          <div className="glass-card overflow-hidden">
            <DepositGrid
              totalDeposits={totalDeposits}
              completedDeposits={completedDeposits}
              onToggleDeposit={toggleDeposit}
            />
          </div>

          <p className="text-center text-sm text-muted-foreground mt-4 print:hidden">
            Clique no número para marcar o depósito (o número é o valor em R$)
          </p>
        </div>
      </main>

      <SettingsDialog
        open={settingsOpen}
        onOpenChange={setSettingsOpen}
        totalDeposits={totalDeposits}
        challengeName={challengeName}
        primaryColor={primaryColor}
        backgroundColor={backgroundColor}
        onSave={updateSettings}
      />

      <CongratulationsModal
        open={congratsOpen}
        onOpenChange={setCongratsOpen}
        totalAmount={goalAmount}
      />
    </>
  );
};

export default Index;
