import { createContext, useContext, useId, useState } from "react";
import type { KeyboardEvent, ReactNode } from "react";
import clsx from "clsx";

/** The shape of the data shared between Tabs, Tab and TabPanel. */
export type TabsContextValue = {
  active: string;
  setActive: (value: string) => void;
  baseId: string;
};

// null means "not inside a <Tabs>". The hook below turns that into a clear error.
const TabsContext = createContext<TabsContextValue | null>(null);

function useTabs(): TabsContextValue {
  const ctx = useContext(TabsContext);
  if (!ctx) throw new Error("Tab components must be used inside <Tabs>");
  return ctx;
}

export type TabsProps = {
  /** The value of the tab that is selected first. */
  defaultValue: string;
  children: ReactNode;
};

export function Tabs({ defaultValue, children }: TabsProps) {
  const [active, setActive] = useState(defaultValue);
  const baseId = useId();
  return <TabsContext value={{ active, setActive, baseId }}>{children}</TabsContext>;
}

export type TabListProps = {
  /** Accessible name for the group of tabs. */
  label: string;
  children: ReactNode;
};

export function TabList({ children, label }: TabListProps) {
  // Arrow-key navigation (WAI-ARIA tabs pattern).
  function onKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    const tabs = Array.from(e.currentTarget.querySelectorAll<HTMLButtonElement>('[role="tab"]'));
    const index = tabs.findIndex((t) => t === document.activeElement);
    if (index === -1) return;
    let next = index;
    if (e.key === "ArrowRight") next = (index + 1) % tabs.length;
    else if (e.key === "ArrowLeft") next = (index - 1 + tabs.length) % tabs.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = tabs.length - 1;
    else return;
    e.preventDefault();
    tabs[next]?.focus();
    tabs[next]?.click();
  }

  return (
    <div
      role="tablist"
      aria-label={label}
      onKeyDown={onKeyDown}
      className="flex gap-1 overflow-x-auto border-b border-slate-200"
    >
      {children}
    </div>
  );
}

export type TabProps = {
  /** Must match the `value` of the TabPanel it controls. */
  value: string;
  children: ReactNode;
};

export function Tab({ value, children }: TabProps) {
  const { active, setActive, baseId } = useTabs();
  const selected = active === value;
  return (
    <button
      type="button"
      role="tab"
      id={`${baseId}-tab-${value}`}
      aria-selected={selected}
      aria-controls={`${baseId}-panel-${value}`}
      tabIndex={selected ? 0 : -1}
      onClick={() => setActive(value)}
      className={clsx(
        "whitespace-nowrap px-4 py-2 text-sm focus-visible:outline-2 focus-visible:outline-brand-500",
        selected
          ? "border-b-2 border-brand-600 font-semibold text-brand-700"
          : "text-slate-500 hover:text-slate-800",
      )}
    >
      {children}
    </button>
  );
}

export type TabPanelProps = {
  value: string;
  children: ReactNode;
};

export function TabPanel({ value, children }: TabPanelProps) {
  const { active, baseId } = useTabs();
  if (active !== value) return null;
  return (
    <div
      role="tabpanel"
      id={`${baseId}-panel-${value}`}
      aria-labelledby={`${baseId}-tab-${value}`}
      className="py-4 text-sm text-slate-600"
    >
      {children}
    </div>
  );
}
