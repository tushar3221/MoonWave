"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { Activity, Command, X } from "lucide-react";
import SonicMatrixHUD from "../player/SonicMatrixHUD";
import CommandPalette from "../command/CommandPalette";
import AccountAccess from "../auth/AccountAccess";
import "./universal-control-hub.css";

export default function UniversalControlHub() {
  const [commandOpen, setCommandOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [panel, setPanel] = useState<"sonic" | "account">("sonic");

  function openPanel(next: "sonic" | "account") {
    setPanel(next);
    dialogRef.current?.showModal();
  }

  function closePanel() {
    dialogRef.current?.close();
  }

  return (
    <div className="mw-universal-hub">
      <button
        type="button"
        className="mw-universal-control"
        aria-label="Open Sonic Matrix"
        aria-haspopup="dialog"
        title="Sonic Matrix"
        onClick={() => openPanel("sonic")}
      >
        <Activity size={19} strokeWidth={1.65} />
      </button>

      <button
        type="button"
        className="mw-universal-control"
        aria-label="Open Command Center"
        aria-haspopup="dialog"
        title="Command Center"
        onClick={() => setCommandOpen(true)}
      >
        <Command size={18} strokeWidth={1.65} />
      </button>

      <button
        type="button"
        className="mw-universal-control mw-universal-orb"
        aria-label="Open MoonWave Account"
        aria-haspopup="dialog"
        title="MoonWave Account"
        onClick={() => openPanel("account")}
      >
        <Image
          src="/moonwave/assets/home-clean/profile.png"
          width={44}
          height={44}
          alt=""
          unoptimized
        />
      </button>

      <dialog
        ref={dialogRef}
        className="mw-universal-dialog"
        aria-label={panel === "sonic" ? "Sonic Matrix" : "MoonWave Account"}
      >
        <div className="mw-universal-panel">
          <div className="mw-universal-panel-heading">
            <span>MOONWAVE · {panel === "sonic" ? "SOUND" : "ACCOUNT"}</span>
            <button
              type="button"
              aria-label="Close panel"
              onClick={closePanel}
            >
              <X size={18} />
            </button>
          </div>

          {panel === "sonic" ? (
            <SonicMatrixHUD variant="panel" onClose={closePanel} />
          ) : (
            <div className="mw-universal-account">
              <h2>Your MoonWave</h2>
              <p>Make the universe yours.</p>
              <AccountAccess />
              <Link href="/library" onClick={closePanel}>
                Your Library
              </Link>
              <Link href="/about" onClick={closePanel}>
                About MoonWave
              </Link>
            </div>
          )}
        </div>
      </dialog>

      <CommandPalette
        open={commandOpen}
        onClose={() => setCommandOpen(false)}
      />
    </div>
  );
}
