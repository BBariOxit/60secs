"use client";

import { useEffect, useRef } from "react";
import Phaser from "phaser";

export default function PhaserGame() {
  const gameRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined" || !gameRef.current) return;

    const appFont =
      getComputedStyle(document.documentElement)
        .getPropertyValue("--font-be-vietnam")
        .trim() || "Arial, Helvetica, sans-serif";

    const config: Phaser.Types.Core.GameConfig = {
      type: Phaser.AUTO,
      width: "100%",
      height: "100%",
      parent: gameRef.current,
      backgroundColor: "#1e293b", // Tailwind slate-800
      scene: {
        preload: function () {
          // Placeholder for loading assets
        },
        create: function (this: Phaser.Scene) {
          const { width, height } = this.scale;
          
          this.add.text(width / 2, height / 2, '60 Seconds Action Phase', {
            fontSize: '24px',
            color: '#34d399', // Tailwind emerald-400
            fontFamily: appFont,
            fontStyle: "600",
          }).setOrigin(0.5);
          
          this.add.text(width / 2, height / 2 + 40, 'Collect supplies before time runs out!', {
            fontSize: '16px',
            color: '#94a3b8', // Tailwind slate-400
            fontFamily: appFont,
          }).setOrigin(0.5);
        },
        update: function () {
          // Game loop logic
        }
      },
      scale: {
        mode: Phaser.Scale.RESIZE,
        autoCenter: Phaser.Scale.CENTER_BOTH,
      }
    };

    const game = new Phaser.Game(config);

    return () => {
      game.destroy(true);
    };
  }, []);

  return <div ref={gameRef} className="absolute inset-0 w-full h-full rounded-xl overflow-hidden" />;
}
