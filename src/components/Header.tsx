import { motion } from "framer-motion";
import { WalletMultiButton } from '@solana/wallet-adapter-react-ui';
import logo from "@/assets/SoulPoint.png";

interface HeaderProps {
  walletConnected: boolean;
  walletAddress: string;
}

const Header = ({ walletConnected, walletAddress }: HeaderProps) => {
  return (
    <header className="flex items-center justify-between px-6 py-4 border-b border-border">
      <div className="flex items-center gap-3">
        <img src={logo} alt="SoulPass" className="h-20 w-auto" />
      </div>

      <div className="flex items-center gap-4">
        <span className="text-sm text-muted-foreground hidden sm:inline">
          Powered by Solana
        </span>
        {walletConnected ? (
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="flex items-center gap-2 rounded-lg border border-primary/30 bg-primary/10 px-4 py-2"
          >
            <span className="h-2 w-2 rounded-full bg-primary animate-pulse-glow" />
            <span className="text-sm font-medium text-foreground">
              {walletAddress.slice(0, 4)}...{walletAddress.slice(-4)}
            </span>
          </motion.div>
        ) : (
          <WalletMultiButton className="gradient-sage rounded-lg px-5 py-2.5 text-sm font-medium text-foreground transition-all hover:opacity-90 glow-sage" />
        )}
      </div>
    </header>
  );
};

export default Header;
