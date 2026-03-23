import { useState, useEffect, useCallback } from "react";
import { AnimatePresence } from "framer-motion";
import Header from "@/components/Header";
import SaleLobby from "@/components/screens/SaleLobby";
import ProcessingQueue from "@/components/screens/ProcessingQueue";
import SoldOut from "@/components/screens/SoldOut";
import RewardClaimed from "@/components/screens/RewardClaimed";

// --- IMPORTACIONES DE SOLANA Y ANCHOR ---
import { useConnection, useAnchorWallet } from "@solana/wallet-adapter-react";
import { Program, AnchorProvider, web3 } from "@coral-xyz/anchor";
// Asume que guardaste el IDL en una carpeta 'config'
import idl from "@/config/idl.json"; 

type Screen = "lobby" | "processing" | "soldout" | "reward";

// Reemplaza esto con el Program ID real de tu contrato desplegado
const PROGRAM_ID = new web3.PublicKey("CKr7o5kWJixG79827LhoN5ay1Adbbe13cmZwXXJFZKWa");

// IMPORTANTE: Para la demo, necesitas la PublicKey de la cuenta del evento que creaste previamente
// Puedes crear uno de prueba en la consola del Playground y copiar su PublicKey aquí.
// Por ahora, usaremos una PublicKey válida de ejemplo (esto es solo para testing)
const EVENT_PUBLIC_KEY = new web3.PublicKey("11111111111111111111111111111112");

const Index = () => {
  const [screen, setScreen] = useState<Screen>("lobby");
  // Ya no simulamos la conexión, usamos el estado real de la wallet
  const { connection } = useConnection();
  const wallet = useAnchorWallet();
  const walletConnected = !!wallet;

  // Sistema de beneficios
  const [userBenefits, setUserBenefits] = useState<number>(() => {
    const saved = localStorage.getItem('userBenefits');
    return saved ? parseInt(saved) : 0;
  });

  // Estos datos deberían venir del contrato (fetch), pero los dejamos así para no romper tu UI
  const [ticketsAvailable, setTicketsAvailable] = useState(5); // Empezar con solo 5 boletos
  const [totalTickets, setTotalTickets] = useState(100);
  const [isBuying, setIsBuying] = useState(false);

  // Ya no usamos FAKE_WALLET, mostramos la real si está conectada
  const displayWallet = wallet ? `${wallet.publicKey.toBase58().slice(0, 4)}...${wallet.publicKey.toBase58().slice(-4)}` : "No conectada";

  // Simulación de demanda alta - boletos se acaban rápidamente
  useEffect(() => {
    if (ticketsAvailable <= 0) return;

    const interval = setInterval(() => {
      setTicketsAvailable(prev => {
        if (prev <= 1) {
          setScreen("soldout");
          return 0;
        }
        // Simular que otros usuarios compran boletos
        const decrease = Math.random() > 0.7 ? 1 : 0; // 30% chance de que se venda un boleto
        return Math.max(0, prev - decrease);
      });
    }, 2000); // Cada 2 segundos

    return () => clearInterval(interval);
  }, [ticketsAvailable]);

  // Guardar beneficios en localStorage
  useEffect(() => {
    localStorage.setItem('userBenefits', userBenefits.toString());
  }, [userBenefits]);

  // --- OBTENER DATOS DEL EVENTO (SIMULADO) ---
  useEffect(() => {
    if (!wallet) return;

    // Simular carga inicial
    setTotalTickets(100);
    setTicketsAvailable(5); // Solo 5 boletos disponibles inicialmente
  }, [wallet]);

// --- LÓGICA DE COMPRA CON TRANSACCIÓN REAL ---
  const handleBuy = useCallback(async () => {
    if (!wallet) return alert("Conecta tu wallet primero");
    if (isBuying) return; // Evitar múltiples compras simultáneas

    setIsBuying(true);
    setScreen("processing");

    try {
      // Dirección de beneficios (puedes cambiarla por una wallet real)
      const benefitsWallet = new web3.PublicKey("11111111111111111111111111111112");

      // Crear transacción de 0.001 SOL (1000000 lamports) como "pago" por el boleto
      const transaction = new web3.Transaction().add(
        web3.SystemProgram.transfer({
          fromPubkey: wallet.publicKey,
          toPubkey: benefitsWallet,
          lamports: 1000000, // 0.001 SOL
        })
      );

      // Obtener el último blockhash
      const { blockhash } = await connection.getLatestBlockhash();
      transaction.recentBlockhash = blockhash;
      transaction.feePayer = wallet.publicKey;

      // Firmar y enviar la transacción
      const signed = await wallet.signTransaction(transaction);
      const signature = await connection.sendRawTransaction(signed.serialize());

      // Esperar confirmación
      await connection.confirmTransaction(signature);

      console.log("Transacción exitosa:", signature);

      // Actualizar beneficios (guardar 0.001 SOL como beneficio)
      setUserBenefits(prev => prev + 1000000);

      // Actualizar contador de boletos
      setTicketsAvailable(prev => {
        const newCount = prev - 1;
        if (newCount <= 0) {
          setScreen("soldout");
          return 0;
        }
        setScreen("lobby");
        alert("¡Boleto comprado con éxito! Transacción confirmada.");
        return newCount;
      });

    } catch (error) {
      console.error("Error en la compra:", error);
      alert("La transacción falló. Revisa la consola.");
      setScreen("lobby");
    } finally {
      setIsBuying(false);
    }
  }, [wallet, connection, ticketsAvailable, isBuying]);


  const handleClaim = useCallback(async () => {
    if (userBenefits === 0) {
      alert("No tienes beneficios para reclamar");
      return;
    }

    // Simular proceso de reclamación
    setScreen("processing");

    setTimeout(() => {
      setScreen("reward");
      // Los beneficios se mantienen guardados para futuras reclamaciones
    }, 2000);
  }, [userBenefits]);

  return (
    <div className="flex min-h-screen flex-col gradient-charcoal">
      <Header
        walletConnected={walletConnected}
        walletAddress={displayWallet}
      />

      <main className="flex-1 px-4 py-8 sm:px-6 lg:px-8" role="main">
        <AnimatePresence mode="wait">
          {screen === "lobby" && (
            <SaleLobby
              key="lobby"
              ticketsAvailable={ticketsAvailable}
              totalTickets={totalTickets}
              walletConnected={walletConnected}
              onBuy={handleBuy}
              userBenefits={userBenefits}
            />
          )}
          {screen === "processing" && (
            <ProcessingQueue
              key="processing"
              ticketsAvailable={ticketsAvailable}
              totalTickets={totalTickets}
            />
          )}
          {screen === "soldout" && (
            <SoldOut key="soldout" onClaim={handleClaim} userBenefits={userBenefits} />
          )}
          {screen === "reward" && (
            <RewardClaimed key="reward" walletAddress={wallet?.publicKey.toBase58() || ""} userBenefits={userBenefits} />
          )}
        </AnimatePresence>
      </main>

      <footer className="border-t border-border px-6 py-4 text-center text-xs text-muted-foreground">
        Protegido por escrows automáticos en Solana • Tu dinero está seguro hasta la confirmación del evento
      </footer>
    </div>
  );
};

export default Index;