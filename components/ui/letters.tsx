/** Texto que entra letra por letra. `delay` en segundos. */
export default function Letters({ text, delay }: { text: string; delay: number }) {
  return (
    <>
      {Array.from(text).map((char, i) => (
        <span key={i} className="letter" style={{ animationDelay: `${(delay + i * 0.045).toFixed(2)}s` }}>
          {char === " " ? <span style={{ display: "inline-block", width: "0.22em" }}> </span> : char}
        </span>
      ))}
    </>
  );
}
