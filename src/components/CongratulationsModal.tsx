import { useEffect, useState } from "react";
import {
  Dialog,
  DialogContent,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { PartyPopper, Sparkles, Trophy } from "lucide-react";

interface CongratulationsModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  totalAmount: number;
}

const formatCurrency = (value: number) => {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value);
};

const CongratulationsModal = ({
  open,
  onOpenChange,
  totalAmount,
}: CongratulationsModalProps) => {
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    if (open) {
      const timer = setTimeout(() => setShowContent(true), 100);
      return () => clearTimeout(timer);
    } else {
      setShowContent(false);
    }
  }, [open]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md text-center border-2 border-primary/30 bg-gradient-to-b from-card to-secondary/30">
        <div className="py-6 space-y-6">
          <div className="flex justify-center gap-4">
            <Sparkles 
              className={`h-8 w-8 text-primary transition-all duration-500 ${showContent ? 'animate-confetti' : 'opacity-0'}`}
              style={{ animationDelay: '0ms' }}
            />
            <Trophy 
              className={`h-12 w-12 text-primary transition-all duration-500 ${showContent ? 'animate-bounce-in' : 'opacity-0'}`}
              style={{ animationDelay: '200ms' }}
            />
            <PartyPopper 
              className={`h-8 w-8 text-primary transition-all duration-500 ${showContent ? 'animate-confetti' : 'opacity-0'}`}
              style={{ animationDelay: '400ms' }}
            />
          </div>

          <div className={`space-y-2 transition-all duration-500 ${showContent ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            <h2 className="text-4xl font-display font-bold title-gradient">
              Parabéns!
            </h2>
            <p className="text-muted-foreground">
              Você completou o desafio com sucesso!
            </p>
          </div>

          <div className={`p-6 rounded-2xl bg-primary/10 border border-primary/20 transition-all duration-500 delay-300 ${showContent ? 'opacity-100 scale-100' : 'opacity-0 scale-90'}`}>
            <p className="text-sm text-muted-foreground mb-2">Total Conquistado</p>
            <p className="text-4xl font-bold text-primary">
              {formatCurrency(totalAmount)}
            </p>
          </div>

          <Button 
            onClick={() => onOpenChange(false)}
            className={`w-full transition-all duration-500 delay-500 ${showContent ? 'opacity-100' : 'opacity-0'}`}
          >
            Continuar
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default CongratulationsModal;
