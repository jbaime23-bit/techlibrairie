// src/components/pwa/pwa-install.tsx
// Application installable (PWA) :
// - PwaRegister : enregistre le service worker et capture l'invitation d'installation de Chrome ;
// - InstallAppButton : bouton « Installer l'application », visible seulement quand Chrome propose l'installation.
"use client";

import { useEffect, useState } from "react";

interface BeforeInstallPromptEvent extends Event {
  prompt(): Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed"; platform: string }>;
}

declare global {
  interface Window {
    __tlInstallPrompt?: BeforeInstallPromptEvent | null;
  }
}

const READY_EVENT = "tl-install-ready";
const DONE_EVENT = "tl-install-done";

export function PwaRegister() {
  useEffect(() => {
    if ("serviceWorker" in navigator && process.env.NODE_ENV === "production") {
      const register = () => {
        navigator.serviceWorker.register("/sw.js", { scope: "/" }).catch((error: unknown) => {
          console.error("Service worker : enregistrement impossible :", error);
        });
      };

      if (document.readyState === "complete") {
        register();
      } else {
        window.addEventListener("load", register, { once: true });
      }
    }

    const onBeforeInstall = (event: Event) => {
      // On garde l'invitation pour l'afficher depuis notre propre bouton.
      event.preventDefault();
      window.__tlInstallPrompt = event as BeforeInstallPromptEvent;
      window.dispatchEvent(new Event(READY_EVENT));
    };

    const onInstalled = () => {
      window.__tlInstallPrompt = null;
      window.dispatchEvent(new Event(DONE_EVENT));
    };

    window.addEventListener("beforeinstallprompt", onBeforeInstall);
    window.addEventListener("appinstalled", onInstalled);

    return () => {
      window.removeEventListener("beforeinstallprompt", onBeforeInstall);
      window.removeEventListener("appinstalled", onInstalled);
    };
  }, []);

  return null;
}

export function InstallAppButton({
  className = "btn-secondary",
  onDone,
}: {
  className?: string;
  onDone?: () => void;
}) {
  const [available, setAvailable] = useState(false);

  useEffect(() => {
    // Déjà installée : le site est ouvert comme une application, inutile de proposer l'installation.
    if (window.matchMedia("(display-mode: standalone)").matches) return;

    const sync = () => setAvailable(Boolean(window.__tlInstallPrompt));

    sync();
    window.addEventListener(READY_EVENT, sync);
    window.addEventListener(DONE_EVENT, sync);

    return () => {
      window.removeEventListener(READY_EVENT, sync);
      window.removeEventListener(DONE_EVENT, sync);
    };
  }, []);

  async function install() {
    const prompt = window.__tlInstallPrompt;
    if (!prompt) return;

    try {
      await prompt.prompt();
      await prompt.userChoice;
    } catch {
      // Invitation fermée ou refusée : rien à faire.
    }

    // Chrome n'accepte qu'un affichage de l'invitation par événement.
    window.__tlInstallPrompt = null;
    setAvailable(false);
    onDone?.();
  }

  if (!available) return null;

  return (
    <button type="button" onClick={() => void install()} className={className}>
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="h-4 w-4"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 3v12" />
        <path d="m7 11 5 5 5-5" />
        <path d="M5 21h14" />
      </svg>
      Installer l&apos;application
    </button>
  );
  }
