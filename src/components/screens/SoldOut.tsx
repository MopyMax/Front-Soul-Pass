import { motion } from "framer-motion";
import { AlertTriangle, Gift } from "lucide-react";

interface SoldOutProps {
  onClaim: () => void;
  userBenefits?: number;
}

const SoldOut = ({ onClaim, userBenefits = 0 }: SoldOutProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, y: -20 }}
      className="mx-auto max-w-2xl space-y-6"
    >
      {/* Sold Out Alert */}
      <div className="rounded-xl border border-accent/30 bg-accent/5 p-6 text-center space-y-3">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", delay: 0.2 }}
          className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-accent/15"
        >
          <AlertTriangle className="h-7 w-7 text-accent" aria-hidden="true" />
        </motion.div>
        <h1 className="text-3xl font-extrabold text-accent tracking-tight">
          ¡BOLETOS AGOTADOS!
        </h1>
        <p className="text-muted-foreground max-w-md mx-auto">
          Lamentamos que no hayas alcanzado boleto en esta ocasión. Valoramos tu tiempo y pasión.
        </p>
      </div>

      {/* Consolation Card */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="rounded-xl gradient-reward-card p-6 space-y-5"
      >
        <div className="flex items-start gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl gradient-terracotta glow-terracotta">
            <Gift className="h-6 w-6 text-foreground" aria-hidden="true" />
          </div>
          <div className="space-y-1">
            <h2 className="text-lg font-bold text-foreground">
              Beneficios Acumulados Disponibles
            </h2>
            <p className="text-sm text-muted-foreground">
              Has acumulado beneficios participando activamente:
            </p>
          </div>
        </div>

        <div className="space-y-3 rounded-lg bg-muted/30 p-4">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-foreground">Beneficios totales:</span>
            <span className="text-lg font-bold text-primary">{(userBenefits / 1000000).toFixed(3)} SOL</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-foreground">Valor aproximado:</span>
            <span className="text-lg font-bold text-primary">${((userBenefits / 1000000) * 85).toFixed(2)} USD</span>
          </div>
          <div className="flex items-center gap-2 pt-2 border-t border-border">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden="true" />
            <span className="text-sm font-medium text-foreground">Acceso prioritario a futuras ventas</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden="true" />
            <span className="text-sm font-medium text-foreground">Beneficios verificados on-chain</span>
          </div>
        </div>

        <button
          onClick={onClaim}
          disabled={userBenefits === 0}
          className="w-full gradient-terracotta rounded-lg px-6 py-3.5 text-base font-medium text-foreground transition-all hover:opacity-90 disabled:opacity-40 disabled:cursor-not-allowed glow-terracotta focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-background"
          aria-label="Reclamar beneficios acumulados"
        >
          {userBenefits > 0 ? `Reclamar ${((userBenefits / 1000000) * 85).toFixed(2)} USD en Beneficios` : "No hay beneficios para reclamar"}
        </button>
      </motion.div>
    </motion.div>
  );
};

export default SoldOut;
