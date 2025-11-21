import { useEffect } from "react";

export default function Background() {
  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      document.documentElement.style.setProperty("--mx", e.clientX + "px");
      document.documentElement.style.setProperty("--my", e.clientY + "px");
    };
    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, []);

  return (
    <>
      <div className="bg-anim"></div>
      <div className="bg-gradient"></div>
      <div className="bg-noise"></div>
    </>
  );
}
