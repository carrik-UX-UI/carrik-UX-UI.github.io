import { useEffect, useState } from "react";
import { site } from "../content/site";

export function TypingHeadline() {
  const [text, setText] = useState("");

  useEffect(() => {
    const words = site.roles;
    let wordIndex = 0;
    let charIndex = 0;
    let deleting = false;
    let timer = 0;

    const tick = () => {
      const word = words[wordIndex];
      if (!deleting) {
        charIndex += 1;
        setText(word.slice(0, charIndex));
        if (charIndex === word.length) {
          deleting = true;
          timer = window.setTimeout(tick, 1000);
          return;
        }
        timer = window.setTimeout(tick, 100);
        return;
      }

      charIndex -= 1;
      setText(word.slice(0, charIndex));
      if (charIndex === 0) {
        deleting = false;
        wordIndex = (wordIndex + 1) % words.length;
      }
      timer = window.setTimeout(tick, 50);
    };

    timer = window.setTimeout(tick, 100);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div className="content">
      <h1>I'm Carrik, I'm a</h1>
      <div className="type_box">
        <p className="typing-animation">{text}</p>
      </div>
    </div>
  );
}
