import { useEffect, useRef, useState } from "react";
import "./BounceCards.css";

export default function BounceCards({
  images,
  containerWidth = 500,
  containerHeight = 320,
  cardSize = 200,
  spread = 85,
  rotation = 10,
  arc = 0,
  pushDistance = 160,
  hoverScale = 1.06,
  bounciness = 0.6,
  animationDelay = 0.5,
  animationStagger = 0.06,
  borderWidth = 5,
  borderColor = "#fff",
  radius = 25,
  shadow = false,
  enableHover = true,
}) {
  const containerRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(-1);
  const [hasEntered, setHasEntered] = useState(false);
  const [layoutSpread, setLayoutSpread] = useState(spread);
  const midpoint = (images.length - 1) / 2;
  const transitionDuration = `${500 + bounciness * 180}ms`;
  const transitionEasing = `cubic-bezier(0.2, ${0.9 + bounciness * 0.65}, 0.3, 1)`;

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;

    const updateSpread = () => {
      const card = container.querySelector(".bounce-cards__card");
      if (!card || images.length < 2) {
        setLayoutSpread(0);
        return;
      }

      const cardSize = Number.parseFloat(getComputedStyle(card).width);
      const angle = Math.abs(rotation * midpoint) * (Math.PI / 180);
      const rotatedCardSize = cardSize * (Math.cos(angle) + Math.sin(angle));
      const pushMargin = pushDistance * 0.4;
      const availableSpread = Math.max(
        0,
        (container.clientWidth - rotatedCardSize - pushMargin * 2) / (images.length - 1),
      );

      setLayoutSpread(Math.min(spread, availableSpread));
    };

    updateSpread();
    const observer = new ResizeObserver(updateSpread);
    observer.observe(container);

    return () => observer.disconnect();
  }, [images.length, midpoint, pushDistance, rotation, spread]);

  const handlePointerMove = (event) => {
    if (!enableHover || !containerRef.current) return;
    event.stopPropagation();

    let closestIndex = -1;
    let closestDistance = Infinity;

    containerRef.current.querySelectorAll(".bounce-cards__card").forEach((card, index) => {
      const rect = card.getBoundingClientRect();
      const dx = event.clientX - (rect.left + rect.width / 2);
      const dy = event.clientY - (rect.top + rect.height / 2);
      const distance = dx * dx + dy * dy;

      if (distance < closestDistance) {
        closestIndex = index;
        closestDistance = distance;
      }
    });

    setActiveIndex((currentIndex) => (
      currentIndex === closestIndex ? currentIndex : closestIndex
    ));
  };

  const handlePointerLeave = () => setActiveIndex(-1);

  return (
    <div
      className={`bounce-cards${shadow ? " bounce-cards--shadow" : ""}${hasEntered ? " bounce-cards--entered" : ""}`}
      ref={containerRef}
      role="group"
      aria-label="Portrait photo cards"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{
        "--container-width": `${containerWidth}px`,
        "--container-height": `${containerHeight}px`,
        "--card-size": `${cardSize}px`,
        "--border-width": `${borderWidth}px`,
        "--border-color": borderColor,
        "--card-radius": `${radius}px`,
        "--transition-duration": transitionDuration,
        "--transition-easing": transitionEasing,
      }}
    >
      {images.map((image, index) => {
        const relativeIndex = index - midpoint;
        const active = enableHover && index === activeIndex;
        const push = activeIndex < 0 || index === activeIndex
          ? 0
          : Math.sign(relativeIndex - (activeIndex - midpoint)) * pushDistance * 0.4;
        const cardRotation = active ? 0 : relativeIndex * rotation;
        const cardY = -arc * (1 - (relativeIndex / Math.max(midpoint, 1)) ** 2);
        const restTransform = `translate(-50%, -50%) translate3d(${relativeIndex * layoutSpread + push}px, ${cardY + (active ? -18 : 0)}px, 0) rotate(${cardRotation}deg) scale(${active ? hoverScale : 1})`;
        const startTransform = `translate(-50%, -50%) translate3d(0, 20px, 0) rotate(${relativeIndex * rotation * 0.6}deg) scale(0.82)`;
        const bounceTransform = `translate(-50%, -50%) translate3d(${relativeIndex * layoutSpread}px, ${cardY - 5}px, 0) rotate(${relativeIndex * rotation}deg) scale(1.04)`;

        return (
          <div
            className={`bounce-cards__card${active ? " bounce-cards__card--active" : ""}`}
            data-card-index={index}
            key={`${image}-${index}`}
            onAnimationEnd={index === images.length - 1 ? () => setHasEntered(true) : undefined}
            style={{
              zIndex: active ? images.length + 2 : index + 1,
              "--card-rest-transform": restTransform,
              "--card-start-transform": startTransform,
              "--card-bounce-transform": bounceTransform,
              "--animation-delay": `${animationDelay + index * animationStagger}s`,
            }}
            aria-hidden={index !== 0}
          >
            <img
              src={image}
              alt={index === 0 ? "Ankit Patel, full-stack developer" : ""}
              draggable="false"
              style={{ objectPosition: `center ${28 + index * 9}%` }}
            />
          </div>
        );
      })}
    </div>
  );
}
