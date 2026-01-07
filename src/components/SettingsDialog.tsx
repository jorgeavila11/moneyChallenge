import { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface SettingsDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  totalDeposits: number;
  challengeName: string;
  primaryColor: string;
  backgroundColor: string;
  onSave: (settings: {
    totalDeposits?: number;
    challengeName?: string;
    primaryColor?: string;
    backgroundColor?: string;
  }) => void;
}

const formatCurrency = (value: number) => {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value);
};

const calculateGoal = (n: number) => (n * (n + 1)) / 2;

const colorPresets = [
  // Fundos mais "na cor" (bem visíveis), mantendo o layout claro
  { name: "Rosa", value: "340 70% 55%", bg: "340 80% 95%" },
  { name: "Roxo", value: "270 70% 55%", bg: "270 80% 95%" },
  { name: "Azul", value: "220 70% 55%", bg: "220 80% 95%" },
  { name: "Verde", value: "160 70% 45%", bg: "160 65% 94%" },
  { name: "Laranja", value: "25 90% 55%", bg: "25 85% 95%" },
  { name: "Vermelho", value: "0 70% 55%", bg: "0 80% 95%" },
  { name: "Dourado", value: "45 80% 50%", bg: "45 85% 95%" },
  { name: "Turquesa", value: "175 70% 45%", bg: "175 65% 94%" },
];

const SettingsDialog = ({
  open,
  onOpenChange,
  totalDeposits,
  challengeName,
  primaryColor,
  backgroundColor,
  onSave,
}: SettingsDialogProps) => {
  const [localDeposits, setLocalDeposits] = useState(totalDeposits.toString());
  const [localName, setLocalName] = useState(challengeName);
  const [localColor, setLocalColor] = useState(primaryColor);

  useEffect(() => {
    if (open) {
      setLocalDeposits(totalDeposits.toString());
      setLocalName(challengeName);
      setLocalColor(primaryColor);
    }
  }, [open, totalDeposits, challengeName, primaryColor]);

  const applyThemePreview = (primary: string, background: string) => {
    const [h] = primary.split(" ");
    const root = document.documentElement;

    root.style.setProperty("--primary", primary);
    root.style.setProperty("--ring", primary);
    root.style.setProperty("--deposit-completed", primary);

    root.style.setProperty("--background", background);
    root.style.setProperty("--foreground", `${h} 50% 20%`);

    root.style.setProperty("--secondary", `${h} 40% 92%`);
    root.style.setProperty("--secondary-foreground", `${h} 50% 25%`);

    root.style.setProperty("--muted", `${h} 25% 94%`);
    root.style.setProperty("--muted-foreground", `${h} 20% 50%`);

    root.style.setProperty("--accent", `${h} 60% 88%`);
    root.style.setProperty("--accent-foreground", `${h} 60% 35%`);

    root.style.setProperty("--border", `${h} 30% 88%`);
    root.style.setProperty("--input", `${h} 30% 88%`);

    root.style.setProperty("--deposit-border", `${h} 30% 85%`);
  };

  // Aplicar cores em tempo real ao selecionar
  const handleColorSelect = (color: typeof colorPresets[0]) => {
    setLocalColor(color.value);
    applyThemePreview(color.value, color.bg);
  };

  // Reverter cores se cancelar
  const handleCancel = () => {
    applyThemePreview(primaryColor, backgroundColor);
    onOpenChange(false);
  };

  const handleSave = () => {
    const deposits = parseInt(localDeposits, 10);
    const selectedPreset = colorPresets.find(c => c.value === localColor);

    if (deposits > 0 && deposits <= 500 && localName.trim()) {
      onSave({
        totalDeposits: deposits,
        challengeName: localName.trim(),
        primaryColor: localColor,
        backgroundColor: selectedPreset?.bg,
      });
      onOpenChange(false);
    }
  };

  const numDeposits = parseInt(localDeposits, 10) || 0;
  const calculatedGoal = calculateGoal(numDeposits);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl font-display title-gradient">
            Configurações do Desafio
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6 py-4">
          <div className="space-y-2">
            <Label htmlFor="name" className="text-foreground">
              Nome do Desafio
            </Label>
            <Input
              id="name"
              type="text"
              value={localName}
              onChange={(e) => setLocalName(e.target.value)}
              placeholder="Ex: Desafio dos"
              className="text-lg"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="deposits" className="text-foreground">
              Quantidade de Depósitos
            </Label>
            <Input
              id="deposits"
              type="number"
              min="1"
              max="500"
              value={localDeposits}
              onChange={(e) => setLocalDeposits(e.target.value)}
              className="text-lg"
            />
            <p className="text-xs text-muted-foreground">Máximo: 500 depósitos</p>
          </div>

          <div className="space-y-3">
            <Label className="text-foreground">Cor do Tema</Label>
            <div className="grid grid-cols-4 gap-2">
              {colorPresets.map((color) => (
                <button
                  key={color.value}
                  onClick={() => handleColorSelect(color)}
                  className={`
                    flex flex-col items-center gap-1 p-2 rounded-lg border-2 transition-all
                    ${localColor === color.value 
                      ? 'border-foreground scale-105' 
                      : 'border-transparent hover:border-border'
                    }
                  `}
                >
                  <div
                    className="w-8 h-8 rounded-full shadow-md"
                    style={{ backgroundColor: `hsl(${color.value})` }}
                  />
                  <span className="text-xs text-muted-foreground">{color.name}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="p-4 rounded-lg bg-secondary/50 border border-border space-y-3">
            <div>
              <p className="text-sm text-muted-foreground">Prévia do Título</p>
              <p 
                className="text-2xl font-display font-bold"
                style={{ color: `hsl(${localColor})` }}
              >
                {localName || "Desafio dos"}
              </p>
              <p 
                className="text-3xl font-display font-bold"
                style={{ color: `hsl(${localColor})` }}
              >
                {numDeposits} depósitos
              </p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Meta Total</p>
              <p className="text-xl font-bold" style={{ color: `hsl(${localColor})` }}>
                {formatCurrency(calculatedGoal)}
              </p>
            </div>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={handleCancel}>
            Cancelar
          </Button>
          <Button onClick={handleSave}>
            Salvar
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default SettingsDialog;
