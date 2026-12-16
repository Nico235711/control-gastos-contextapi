import type { PropsWithChildren } from "react";

export function AlertMessage({ children }: PropsWithChildren) {
  return (
    <p className="text-red-600 uppercase font-bold text-lg">{children}</p>
  )
}
