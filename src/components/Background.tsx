import { useEffect } from "react";
import {
  Moon,
  BookOpen,
  Code,
  ScrollText,
  Sparkles,
  Languages,
  Dumbbell,
  Star,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import "./Background.css";

type FloatItem = {
  Icon: LucideIcon;
  left: number;
  size: number;
  duration: number;
  delay: number;
};

const ICONS: LucideIcon[] = [
  Moon,
  BookOpen,
  Code,
  ScrollText,
  Sparkles,
  Languages,
  Dumbbell,
  Star,
];

const ITEMS: FloatItem[] = [];

for (let i = 0; i < 16; i++) {
  ITEMS.push({
    Icon: ICONS[i % ICONS.length],
    left: (i * 37) % 100,
    size: 22 + ((i * 11) % 24),
    duration: 22 + ((i * 5) % 18),
    delay: -((i * 7) % 25),
  });
}

export function Background() {
  useEffect(function () {
    function handleMove(e: MouseEvent) {
      document.documentElement.style.setProperty("--mx", e.clientX + "px");
      document.documentElement.style.setProperty("--my", e.clientY + "px");
    }

    window.addEventListener("mousemove", handleMove);

    return function () {
      window.removeEventListener("mousemove", handleMove);
    };
  }, []);

  return (
    <div className="bg">
      <div className="bg-blob blob-1"></div>
      <div className="bg-blob blob-2"></div>
      <div className="bg-blob blob-3"></div>
      <div className="bg-glow"></div>

      {ITEMS.map(function (item, index) {
        const Icon = item.Icon;
        return (
          <Icon
            key={index}
            size={item.size}
            className="bg-icon"
            style={{
              left: item.left + "%",
              animationDuration: item.duration + "s",
              animationDelay: item.delay + "s",
            }}
          />
        );
      })}
    </div>
  );
}