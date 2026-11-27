"use client";
import { useId } from "react";

export function Case() {
  const id = "tip-" + useId();
  return <p id={id}>Tip id: {id}</p>;
}
