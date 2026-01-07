import { cn } from "@/lib/utils";

interface DepositGridProps {
  totalDeposits: number;
  completedDeposits: Set<number>;
  onToggleDeposit: (deposit: number) => void;
}

const DepositGrid = ({ totalDeposits, completedDeposits, onToggleDeposit }: DepositGridProps) => {
  const deposits = Array.from({ length: totalDeposits }, (_, i) => i + 1);

  return (
    <div className="grid grid-cols-10 gap-1.5 sm:gap-2 p-4">
      {deposits.map((deposit) => {
        const isCompleted = completedDeposits.has(deposit);
        return (
          <button
            key={deposit}
            onClick={() => onToggleDeposit(deposit)}
            className={cn(
              "deposit-btn",
              isCompleted ? "deposit-btn-completed" : "deposit-btn-pending"
            )}
            aria-label={`Depósito ${deposit} - ${isCompleted ? 'Concluído' : 'Pendente'}`}
          >
            {deposit}
          </button>
        );
      })}
    </div>
  );
};

export default DepositGrid;
