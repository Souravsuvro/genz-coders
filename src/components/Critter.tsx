import type { CritterId } from "@/lib/academy";

export function CritterMark({ id, size = "md" }: { id: CritterId; size?: "sm" | "md" | "lg" }) {
  return (
    <span className={`critter critter-${id} critter-${size}`} aria-hidden>
      <span className="critter-ear critter-ear-l" />
      <span className="critter-ear critter-ear-r" />
      <span className="critter-face">
        <span className="critter-nose" />
        <span className="critter-eye" />
        <span className="critter-eye" />
      </span>
    </span>
  );
}
