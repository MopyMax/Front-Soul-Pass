import { motion } from "framer-motion";
import TicketCounter from "@/components/TicketCounter";
import eventBanner from "@/assets/caliope.jpeg";

interface SaleLobbyProps {
  ticketsAvailable: number;
  totalTickets: number;
  walletConnected: boolean;
  onBuy: () => void;
  userBenefits?: number;
}

const SaleLobby = ({ ticketsAvailable, totalTickets, walletConnected, onBuy, userBenefits = 0 }: SaleLobbyProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="mx-auto max-w-2xl space-y-6"
    >
      {/* Event Banner */}
      <div className="relative overflow-hidden rounded-xl">
        <img
          src={eventBanner}
          alt="Mori Calliope Tour México 2026"
          className="w-full h-48 sm:h-64 object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
        <div className="absolute bottom-4 left-5 right-5">
          <p className="text-xs font-semibold text-primary uppercase tracking-widest">
            28 de Agosto, 2026 • CDMX
          </p>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-foreground mt-1 tracking-tight">
            Mori Calliope Tour México 2026
          </h2>
        </div>
      </div>

      {/* Sale Card */}
      <div className="rounded-xl border border-border bg-card p-6 space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-xl font-bold text-foreground">
            Venta General de Boletos
          </h1>
          <span className="rounded-full bg-primary/15 px-3 py-1 text-xs font-semibold text-primary">
            EN VIVO
          </span>
        </div>

        <TicketCounter available={ticketsAvailable} total={totalTickets} />

        {/* Indicador de urgencia */}
        {ticketsAvailable <= 3 && ticketsAvailable > 0 && (
          <div className="rounded-lg bg-red-500/10 border border-red-500/20 px-4 py-3">
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-red-500 animate-pulse" />
              <p className="text-sm font-medium text-red-600 dark:text-red-400">
                ¡Solo quedan {ticketsAvailable} boletos! Compra ahora antes de que se agoten.
              </p>
            </div>
          </div>
        )}

        {/* Beneficios del usuario */}
        {userBenefits > 0 && (
          <div className="rounded-lg bg-green-500/10 border border-green-500/20 px-4 py-3">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-green-600 dark:text-green-400">
                  💰 Beneficios acumulados
                </p>
                <p className="text-lg font-bold text-green-700 dark:text-green-300">
                  {(userBenefits / 1000000).toFixed(3)} SOL
                </p>
              </div>
              <div className="text-right">
                <p className="text-xs text-muted-foreground">≈ USD</p>
                <p className="text-sm font-medium text-green-700 dark:text-green-300">
                  ${((userBenefits / 1000000) * 85).toFixed(2)}
                </p>
              </div>
            </div>
          </div>
        )}

        <div className="flex items-center justify-between rounded-lg bg-muted/50 px-4 py-3">
          <div>
            <p className="text-sm text-muted-foreground">Precio por boleto</p>
            <p className="text-lg font-bold text-foreground">0.001 SOL</p>
          </div>
          <div className="text-right">
            <p className="text-sm text-muted-foreground">≈ USD</p>
            <p className="text-lg font-bold text-foreground">$0.085</p>
          </div>
        </div>

        <button
          onClick={onBuy}
          disabled={!walletConnected}
          className="w-full gradient-sage rounded-lg px-6 py-3.5 text-base font-medium text-foreground transition-all hover:opacity-90 disabled:opacity-40 disabled:cursor-not-allowed glow-sage focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 focus:ring-offset-background"
          aria-label={walletConnected ? "Comprar boleto" : "Conecta tu wallet para comprar"}
        >
          {walletConnected ? "Comprar Ticket" : "Conecta tu Wallet para comprar"}
        </button>

        {!walletConnected && (
          <p className="text-center text-sm text-muted-foreground" role="alert">
            Necesitas conectar tu wallet para participar en la venta.
          </p>
        )}
      </div>
    </motion.div>
  );
};

export default SaleLobby;
