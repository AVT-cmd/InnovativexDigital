"use client";

import {
  createContext,
  useCallback,
  useContext,
  useState,
  type ReactNode,
} from "react";
import { StrategyCallModal } from "@/components/StrategyCallModal";

interface StrategyCallContextValue {
  openBooking: (prefillTopic?: string) => void;
  closeBooking: () => void;
}

const StrategyCallContext = createContext<StrategyCallContextValue | null>(
  null
);

export function StrategyCallProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [topic, setTopic] = useState("Free Strategy Call");

  const openBooking = useCallback((prefillTopic?: string) => {
    setTopic(prefillTopic?.trim() || "Free Strategy Call");
    setIsOpen(true);
  }, []);

  const closeBooking = useCallback(() => {
    setIsOpen(false);
  }, []);

  return (
    <StrategyCallContext.Provider value={{ openBooking, closeBooking }}>
      {children}
      <StrategyCallModal
        isOpen={isOpen}
        initialTopic={topic}
        onClose={closeBooking}
      />
    </StrategyCallContext.Provider>
  );
}

export function useStrategyCall() {
  const ctx = useContext(StrategyCallContext);
  if (!ctx) {
    throw new Error(
      "useStrategyCall must be used inside <StrategyCallProvider>"
    );
  }
  return ctx;
}

export function StrategyCallButton({
  topic = "Free Strategy Call",
  className = "",
  children,
}: {
  topic?: string;
  className?: string;
  children: ReactNode;
}) {
  const { openBooking } = useStrategyCall();
  return (
    <button
      type="button"
      onClick={() => openBooking(topic)}
      className={className}
    >
      {children}
    </button>
  );
}
