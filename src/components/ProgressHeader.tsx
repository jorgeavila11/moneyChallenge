import { Settings, Printer } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import ResetConfirmDialog from "./ResetConfirmDialog";

interface ProgressHeaderProps {
  totalDeposits: number;
  challengeName: string;
  completedCount: number;
  totalAccumulated: number;
  goalAmount: number;
  selectedMonth: string;
  onMonthChange: (month: string) => void;
  onOpenSettings: () => void;
  onReset: () => void;
}

const formatCurrency = (value: number) => {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value);
};

const months = [
  { value: "01", label: "Janeiro" },
  { value: "02", label: "Fevereiro" },
  { value: "03", label: "Março" },
  { value: "04", label: "Abril" },
  { value: "05", label: "Maio" },
  { value: "06", label: "Junho" },
  { value: "07", label: "Julho" },
  { value: "08", label: "Agosto" },
  { value: "09", label: "Setembro" },
  { value: "10", label: "Outubro" },
  { value: "11", label: "Novembro" },
  { value: "12", label: "Dezembro" },
];

const ProgressHeader = ({
  totalDeposits,
  challengeName,
  completedCount,
  totalAccumulated,
  goalAmount,
  selectedMonth,
  onMonthChange,
  onOpenSettings,
  onReset,
}: ProgressHeaderProps) => {
  const progressPercentage = goalAmount > 0 ? (totalAccumulated / goalAmount) * 100 : 0;
  const remaining = goalAmount - totalAccumulated;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="glass-card p-6 mb-6 space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl sm:text-5xl font-display font-bold title-gradient">
            {challengeName}
          </h1>
          <h2 className="text-5xl sm:text-6xl font-display font-bold title-gradient">
            {totalDeposits} depósitos
          </h2>
        </div>
        <div className="flex flex-col items-end gap-2">
          <div className="flex gap-2">
            <ResetConfirmDialog onConfirm={onReset} disabled={completedCount === 0} />
            <Button
              variant="outline"
              size="icon"
              onClick={handlePrint}
              className="rounded-full print:hidden"
              aria-label="Imprimir PDF"
            >
              <Printer className="h-5 w-5" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={onOpenSettings}
              className="rounded-full print:hidden"
              aria-label="Configurações"
            >
              <Settings className="h-5 w-5" />
            </Button>
          </div>
          <Select value={selectedMonth} onValueChange={onMonthChange}>
            <SelectTrigger className="w-40 print:hidden">
              <SelectValue placeholder="Selecione o mês" />
            </SelectTrigger>
            <SelectContent>
              {months.map((month) => (
                <SelectItem key={month.value} value={month.value}>
                  {month.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="text-center py-4">
        <p className="text-muted-foreground text-sm mb-1">Total Acumulado</p>
        <p className="text-3xl sm:text-4xl font-bold text-primary animate-pulse-soft">
          {formatCurrency(totalAccumulated)}
        </p>
      </div>

      <div className="space-y-2">
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">
            {completedCount} de {totalDeposits} depósitos
          </span>
          <span className="font-medium text-primary">
            {progressPercentage.toFixed(1)}%
          </span>
        </div>
        <Progress value={progressPercentage} className="h-3" />
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">
            Falta: {formatCurrency(remaining)}
          </span>
          <span className="font-medium">
            Meta: {formatCurrency(goalAmount)}
          </span>
        </div>
      </div>
    </div>
  );
};

export default ProgressHeader;
