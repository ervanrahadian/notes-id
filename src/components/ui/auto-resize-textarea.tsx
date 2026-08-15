import {
  useLayoutEffect,
  useRef,
  type ChangeEvent,
  type TextareaHTMLAttributes,
} from "react";

import { cn } from "@/lib/utils";

interface AutoResizeTextareaProps
  extends Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, "rows"> {
  minRows?: number;
  /** When false, height is capped at minRows (collapsible). */
  expanded?: boolean;
}

/** Textarea that grows downward with its content, with optional collapse. */
export function AutoResizeTextarea({
  className,
  value,
  minRows = 3,
  expanded = true,
  onChange,
  ...props
}: AutoResizeTextareaProps) {
  const ref = useRef<HTMLTextAreaElement>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) {
      return;
    }

    const styles = window.getComputedStyle(el);
    const lineHeight = Number.parseFloat(styles.lineHeight) || 22;
    const paddingTop = Number.parseFloat(styles.paddingTop) || 0;
    const paddingBottom = Number.parseFloat(styles.paddingBottom) || 0;
    const borderTop = Number.parseFloat(styles.borderTopWidth) || 0;
    const borderBottom = Number.parseFloat(styles.borderBottomWidth) || 0;
    const verticalChrome = paddingTop + paddingBottom + borderTop + borderBottom;

    const minHeight = minRows * lineHeight + verticalChrome;
    const collapsedMax = minRows * lineHeight + verticalChrome;

    el.style.height = "auto";

    if (expanded) {
      el.style.height = `${Math.max(el.scrollHeight, minHeight)}px`;
      el.style.overflowY = "hidden";
      return;
    }

    el.style.height = `${collapsedMax}px`;
    el.style.overflowY = el.scrollHeight > collapsedMax ? "auto" : "hidden";
  }, [value, minRows, expanded]);

  const handleChange = (event: ChangeEvent<HTMLTextAreaElement>) => {
    onChange?.(event);
  };

  return (
    <textarea
      {...props}
      ref={ref}
      value={value}
      rows={minRows}
      onChange={handleChange}
      className={cn(
        "resize-none overflow-hidden transition-[height] duration-300",
        className,
      )}
    />
  );
}
