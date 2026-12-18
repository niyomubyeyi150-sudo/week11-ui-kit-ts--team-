
import type {
  ComponentPropsWithoutRef,
  ElementType,
  ReactNode,
} from "react";
import clsx from "clsx";

/**
 * Card-specific properties.
 *
 * E represents the HTML element selected through the `as` prop.
 */
type CardOwnProps<E extends ElementType> = {
  /** HTML element used to render the Card. Defaults to div. */
  as?: E;

  /** Controls the internal spacing of the Card. */
  padding?: "none" | "md" | "lg";

  children: ReactNode;
};

/**
 * Combines Card-specific properties with native properties
 * of the selected HTML element.
 */
export type CardProps<E extends ElementType = "div"> =
  CardOwnProps<E> &
  Omit<ComponentPropsWithoutRef<E>, keyof CardOwnProps<E>>;

/**
 * Reusable polymorphic Card component.
 */
export function Card<E extends ElementType = "div">({
  as,
  padding = "md",
  children,
  className,
  ...rest
}: CardProps<E>) {
  const Component = as ?? "div";

  return (
    <Component
      className={clsx(
        "rounded-xl border bg-white",
        padding !== "none" &&
          (padding === "lg" ? "p-8" : "p-5"),
        className
      )}
      {...rest}
    >
      {children}
    </Component>
  );
}
