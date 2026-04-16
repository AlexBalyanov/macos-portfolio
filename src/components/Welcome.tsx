import { useRef } from "react";

type TFontWeights = keyof typeof FONT_WEIGHTS;

const FONT_WEIGHTS = {
  subtitle: { min: 100, max: 500, base: 100 },
  title: { min: 400, max: 900, base: 400 },
};

const renderText = (
  text: string,
  className: string,
  baseWeight: number = 400,
) => {
  return [...text].map((char, i) => (
    <span
      key={i}
      className={className}
      style={{ fontVariationSettings: `'whgt ${baseWeight}` }}
    >
      {char === " " ? "\u00a0" : char}
    </span>
  ));
};

const setupTextHover = (container: HTMLElement, type: TFontWeights) => {
  if (!container) return;

  const letters = container.querySelectorAll("span");
  const { min, max, base } = FONT_WEIGHTS[type];
};

const Welcome = () => {
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);

  return (
    <section id="welcome">
      <p ref={subtitleRef}>
        {renderText(
          "Привет, меня зовут Александр и это мое",
          "text-3xl font-georama",
          100,
        )}
      </p>
      <h1 ref={titleRef} className="mt-7">
        {renderText("Портфолио", "text-9xl italic font-georama")}
      </h1>

      <div className="small-screen">
        <p>Прости, страница только для ПК или планшета :)</p>
      </div>
    </section>
  );
};

export default Welcome;
