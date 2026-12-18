
import {
  createContext,
  useContext,
  useId,
  useState,
} from "react";

import type {
  ComponentPropsWithoutRef,
  ReactNode,
} from "react";

import clsx from "clsx";

/**
 * Shared state available to all Tabs compound components.
 */
type TabsContextValue = {
  active: string;
  setActive: (id: string) => void;
  baseId: string;
};

const TabsContext = createContext<TabsContextValue | null>(null);

/**
 * Provides access to the Tabs context.
 * Throws an error if a Tabs component is used outside Tabs.
 */
function useTabs(): TabsContextValue {
  const context = useContext(TabsContext);

  if (!context) {
    throw new Error(
      "Tabs compound components must be used inside <Tabs>."
    );
  }

  return context;
}

/**
 * Props accepted by the Tabs root component.
 */
export type TabsProps = Omit<
  ComponentPropsWithoutRef<"div">,
  "children"
> & {
  /** The value of the tab selected when Tabs first renders. */
  defaultValue: string;
  children: ReactNode;
};

/**
 * Root component that manages the active tab.
 */
export function Tabs({
  defaultValue,
  children,
  className,
  ...rest
}: TabsProps) {
  const [active, setActive] = useState(defaultValue);
  const baseId = useId();

  return (
    <TabsContext.Provider value={{ active, setActive, baseId }}>
      <div
        className={clsx("w-full", className)}
        {...rest}
      >
        {children}
      </div>
    </TabsContext.Provider>
  );
}

/**
 * Props accepted by the TabList component.
 */
export type TabListProps = Omit<
  ComponentPropsWithoutRef<"div">,
  "children" | "role" | "aria-label"
> & {
  /** Accessible name describing the group of tabs. */
  label: string;
  children: ReactNode;
};

/**
 * Groups the available tabs together.
 */
export function TabList({
  label,
  children,
  className,
  ...rest
}: TabListProps) {
  return (
    <div
      role="tablist"
      aria-label={label}
      className={clsx("flex gap-1 border-b border-slate-200", className)}
      {...rest}
    >
      {children}
    </div>
  );
}

/**
 * Props accepted by an individual Tab.
 */
export type TabProps = Omit<
  ComponentPropsWithoutRef<"button">,
  | "children"
  | "value"
  | "type"
  | "role"
  | "id"
  | "aria-selected"
  | "aria-controls"
  | "tabIndex"
> & {
  /** Unique value identifying this tab within its Tabs group. */
  value: string;
  children: ReactNode;
};

/**
 * Button that selects its matching TabPanel.
 */
export function Tab({
  value,
  children,
  className,
  onClick,
  ...rest
}: TabProps) {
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
      onClick={(event) => {
        setActive(value);
        onClick?.(event);
      }}
      className={clsx(
        "px-4 py-2 text-sm font-medium transition-colors",
        selected
          ? "border-b-2 border-indigo-600 text-indigo-700"
          : "text-slate-500 hover:text-slate-900",
        className
      )}
      {...rest}
    >
      {children}
    </button>
  );
}

/**
 * Props accepted by the TabPanel component.
 */
export type TabPanelProps = Omit<
  ComponentPropsWithoutRef<"div">,
  "children" | "role" | "id" | "aria-labelledby"
> & {
  /** Value matching the Tab that controls this panel. */
  value: string;
  children: ReactNode;
};

/**
 * Displays content when its matching tab is active.
 */
export function TabPanel({
  value,
  children,
  className,
  ...rest
}: TabPanelProps) {
  const { active, baseId } = useTabs();

  if (active !== value) {
    return null;
  }

  return (
    <div
      role="tabpanel"
      id={`${baseId}-panel-${value}`}
      aria-labelledby={`${baseId}-tab-${value}`}
      className={clsx("py-4 outline-none", className)}
      tabIndex={0}
      {...rest}
    >
      {children}
    </div>
  );
}
