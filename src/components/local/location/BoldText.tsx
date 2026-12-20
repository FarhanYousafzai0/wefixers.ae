import { Fragment } from "react";

/** Renders `**phrase**` markers from content files as <strong>. */
export function BoldText({ text }: { text: string }) {
  return text
    .split("**")
    .map((part, index) => (index % 2 === 1 ? <strong key={index}>{part}</strong> : <Fragment key={index}>{part}</Fragment>));
}
