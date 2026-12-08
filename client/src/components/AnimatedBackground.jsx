
import { useMemo } from "react";
import { useTheme } from "../context/ThemeContext";

const snowflakeSymbols = ["❄", "❅", "❆", "❄", "❅"];

const AnimatedBackground = () => {
  const { theme } = useTheme();

  const particles = useMemo(() => {
    const count = theme === "dark" ? 55 : 38;

    return Array.from({ length: count }, (_, index) => ({
      id: index,
      left: Math.random() * 100,
      top: Math.random() * 100,

      size:
        theme === "dark"
          ? Math.random() * 2.5 + 1
          : Math.random() * 15 + 12,

      delay:
        theme === "dark"
          ? Math.random() * 12
          : -(Math.random() * 20),

      duration:
        theme === "dark"
          ? Math.random() * 6 + 4
          : Math.random() * 12 + 12,

      drift: index % 4 === 0,

      symbol:
        snowflakeSymbols[
          Math.floor(Math.random() * snowflakeSymbols.length)
        ],

      horizontalDrift: Math.random() * 140 - 70,
      rotation: Math.random() * 720 - 360,
      opacity: Math.random() * 0.45 + 0.45,
    }));
  }, [theme]);

  return (
    <div
      className={`animated-background ${theme}`}
      aria-hidden="true"
    >
      {particles.map((particle) => (
        <span
          key={`${theme}-${particle.id}`}
          className={
            theme === "dark"
              ? `background-particle star-particle ${
                  particle.drift ? "star-drift" : "star-twinkle"
                }`
              : "background-particle snow-particle snow-fall"
          }
          style={
            theme === "dark"
              ? {
                  left: `${particle.left}%`,
                  top: `${particle.top}%`,
                  width: `${particle.size}px`,
                  height: `${particle.size}px`,
                  animationDelay: `${particle.delay}s`,
                  animationDuration: `${particle.duration}s`,
                }
              : {
                  left: `${particle.left}%`,
                  top: `${particle.top}%`,
                  fontSize: `${particle.size}px`,
                  animationDelay: `${particle.delay}s`,
                  animationDuration: `${particle.duration}s`,
                  opacity: particle.opacity,
                  "--snow-drift": `${particle.horizontalDrift}px`,
                  "--snow-rotation": `${particle.rotation}deg`,
                }
          }
        >
          {theme === "light" ? particle.symbol : null}
        </span>
      ))}
    </div>
  );
};

export default AnimatedBackground;
