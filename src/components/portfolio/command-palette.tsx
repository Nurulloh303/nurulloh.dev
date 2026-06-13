"use client";

import { Command } from "cmdk";
import { useEffect, useState } from "react";

type PaletteAction = {
  id: string;
  label: string;
  run: () => void;
};

const actionFactory = (): PaletteAction[] => [
  { id: "home", label: "Go to Home", run: () => document.querySelector("#home")?.scrollIntoView({ behavior: "smooth" }) },
  { id: "projects", label: "Go to Projects", run: () => document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" }) },
  { id: "services", label: "Go to Services", run: () => document.querySelector("#services")?.scrollIntoView({ behavior: "smooth" }) },
  { id: "experience", label: "Go to Experience", run: () => document.querySelector("#experience")?.scrollIntoView({ behavior: "smooth" }) },
  { id: "terminal", label: "Open Terminal Section", run: () => document.querySelector("#terminal")?.scrollIntoView({ behavior: "smooth" }) },
  { id: "contact", label: "Go to Contact", run: () => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" }) },
  { id: "dashboard", label: "Open Admin Dashboard", run: () => window.open("/dashboard", "_blank") },
  { id: "blog", label: "Open Blog Index", run: () => window.open("/blog", "_self") },
];

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const actions = actionFactory();

  useEffect(() => {
    const handler = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((state) => !state);
      }

      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[75] bg-black/40 p-4 backdrop-blur-sm" onClick={() => setOpen(false)}>
      <div className="mx-auto mt-[18vh] max-w-xl" onClick={(event) => event.stopPropagation()}>
        <Command className="overflow-hidden rounded-2xl border border-white/15 bg-slate-950/95 shadow-[0_24px_120px_rgba(8,47,73,0.55)]">
          <Command.Input
            autoFocus
            placeholder="Search everywhere..."
            className="h-12 w-full border-b border-white/10 bg-transparent px-4 text-sm text-white outline-none"
          />
          <Command.List className="max-h-72 overflow-y-auto p-2">
            <Command.Empty className="px-3 py-2 text-sm text-slate-400">No matching actions.</Command.Empty>
            <Command.Group heading="Navigation" className="text-xs text-slate-300">
              {actions.map((action) => (
                <Command.Item
                  key={action.id}
                  onSelect={() => {
                    action.run();
                    setOpen(false);
                  }}
                  className="cursor-pointer rounded-xl px-3 py-2 text-sm text-slate-100 data-[selected=true]:bg-cyan-500/20"
                >
                  {action.label}
                </Command.Item>
              ))}
            </Command.Group>
          </Command.List>
        </Command>
      </div>
    </div>
  );
}
