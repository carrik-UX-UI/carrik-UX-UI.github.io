import { useEffect } from "react";

export function Cursor() {
  useEffect(() => {
    const cursor = document.getElementById("cursor");
    const cursor2 = document.getElementById("cursor2");
    if (!cursor || !cursor2) return;

    const onMove = (event: MouseEvent) => {
      const interacting = (event.target as Element | null)?.closest("a") !== null;
      const overCard = interacting && (event.target as Element | null)?.closest(".card") !== null;
      const x = event.clientX - cursor.offsetWidth / 2;
      const y = event.clientY - cursor.offsetHeight / 2;
      const x2 = event.clientX - cursor2.offsetWidth / 2;
      const y2 = event.clientY - cursor2.offsetHeight / 2;

      cursor.style.borderWidth = interacting ? "0.5px" : "1px";
      cursor.style.backgroundColor = overCard ? "rgba(255, 255, 255, 0.8)" : "rgba(255, 255, 255, 0)";

      const dot = document.getElementById("cursor_dot");
      const label = document.getElementById("cursor_text");
      if (dot) dot.style.opacity = interacting ? "0" : "1";
      if (label) label.style.opacity = overCard ? "1" : "0";

      cursor.animate({ transform: `translate(${x}px, ${y}px) scale(${interacting ? 4 : 1})` }, { duration: 800, fill: "forwards" });
      cursor2.animate({ transform: `translate(${x2}px, ${y2}px)` }, { duration: 100, fill: "forwards" });
    };

    const finePointer = window.matchMedia("(any-pointer: fine)");
    const onPointerChange = () => {
      const visible = finePointer.matches;
      cursor.style.opacity = visible ? "1" : "0";
      cursor2.style.opacity = visible ? "1" : "0";
      if (visible) window.addEventListener("mousemove", onMove);
      else window.removeEventListener("mousemove", onMove);
    };

    finePointer.addEventListener("change", onPointerChange);
    onPointerChange();
    return () => {
      finePointer.removeEventListener("change", onPointerChange);
      window.removeEventListener("mousemove", onMove);
    };
  }, []);

  return (
    <>
      <div id="cursor" />
      <div id="cursor2">
        <div id="cursor_dot" />
        <div id="cursor_text">view</div>
      </div>
    </>
  );
}
