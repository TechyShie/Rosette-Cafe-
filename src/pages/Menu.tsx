import { useEffect, useRef, useState } from "react";
import "./Menu.css";
import { menuPages } from "../data/menuPages";

type Direction = "forward" | "backward";

type MenuProps = {
  onItemClick?: (itemId: string) => void;
};

function Menu({ onItemClick }: MenuProps) {
  const [activePage, setActivePage] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const [direction, setDirection] = useState<Direction>("forward");
  const [pendingPage, setPendingPage] = useState<number | null>(null);

  const isTurning = pendingPage !== null;

  const wheelLocked = useRef(false);
  const inputLockTimer = useRef<number | null>(null);
  const touchStart = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const checkScreen = () => setIsMobile(window.innerWidth <= 700);

    checkScreen();
    window.addEventListener("resize", checkScreen);

    return () => {
      window.removeEventListener("resize", checkScreen);

      if (inputLockTimer.current !== null) {
        window.clearTimeout(inputLockTimer.current);
      }
    };
  }, []);

  // Load every page image up front so nothing pops in mid-flip.
  useEffect(() => {
    menuPages.forEach((page) => {
      new Image().src = page.src;
    });
  }, []);

  const lastPage = menuPages.length - 1;

  const spreadStart = isMobile
    ? activePage
    : Math.floor(activePage / 2) * 2;

  const targetStart =
    pendingPage === null
      ? spreadStart
      : isMobile
        ? pendingPage
        : Math.floor(pendingPage / 2) * 2;

  const currentPages = isMobile
    ? [menuPages[spreadStart]]
    : menuPages.slice(spreadStart, spreadStart + 2);

  const targetPages = isMobile
    ? [menuPages[targetStart]]
    : menuPages.slice(targetStart, targetStart + 2);

  // The pages lying flat underneath the turning page.
  // Desktop always has TWO slots (left and right), even if one is empty,
  // so the book never changes width or shifts position.
  const basePageSlots = (() => {
    if (isMobile) {
      // Forward: the destination waits underneath.
      // Backward: the current page stays until the old one swings back over it.
      const page =
        isTurning && direction === "forward"
          ? targetPages[0]
          : currentPages[0];

      return [{ page, side: "menu-page-art--single" }];
    }

    // While turning, each side shows the page that is NOT covered by the flipper.
    const leftPage =
      isTurning && direction === "backward" ? targetPages[0] : currentPages[0];
    const rightPage =
      isTurning && direction === "forward" ? targetPages[1] : currentPages[1];

    return [
      { page: leftPage, side: "menu-page-art--left" },
      { page: rightPage, side: "menu-page-art--right" },
    ];
  })();

  const turnPage = (nextDirection: Direction) => {
    if (isTurning) return;

    const nextPage =
      nextDirection === "forward"
        ? Math.min(spreadStart + (isMobile ? 1 : 2), lastPage)
        : Math.max(spreadStart - (isMobile ? 1 : 2), 0);

    if (nextPage === spreadStart) return;

    setDirection(nextDirection);
    setPendingPage(nextPage);
  };

  const triggerTurn = (nextDirection: Direction) => {
    if (wheelLocked.current || isTurning) return;

    wheelLocked.current = true;
    turnPage(nextDirection);

    inputLockTimer.current = window.setTimeout(() => {
      wheelLocked.current = false;
      inputLockTimer.current = null;
    }, 850);
  };

  const finishTurn = () => {
    if (pendingPage === null) return;

    setActivePage(pendingPage);
    setPendingPage(null);
  };

  const handleWheel = (event: React.WheelEvent<HTMLDivElement>) => {
    const delta =
      Math.abs(event.deltaY) >= Math.abs(event.deltaX)
        ? event.deltaY
        : event.deltaX;

    if (Math.abs(delta) < 30) return;

    event.preventDefault();
    triggerTurn(delta > 0 ? "forward" : "backward");
  };

  const handleTouchStart = (event: React.TouchEvent<HTMLDivElement>) => {
    const touch = event.touches[0];

    touchStart.current = {
      x: touch.clientX,
      y: touch.clientY,
    };
  };

  const handleTouchEnd = (event: React.TouchEvent<HTMLDivElement>) => {
    if (!touchStart.current) return;

    const touch = event.changedTouches[0];
    const deltaX = touch.clientX - touchStart.current.x;
    const deltaY = touch.clientY - touchStart.current.y;

    touchStart.current = null;

    const movement =
      Math.abs(deltaX) > Math.abs(deltaY) ? deltaX : deltaY;

    if (Math.abs(movement) < 50) return;

    triggerTurn(movement < 0 ? "forward" : "backward");
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      triggerTurn("forward");
    }

    if (event.key === "ArrowLeft") {
      event.preventDefault();
      triggerTurn("backward");
    }
  };

  const renderPage = (
    page: (typeof menuPages)[number],
    className: string,
    interactive = true
  ) => (
    <div className={`menu-page-art ${className}`} key={page.id}>
      <img src={page.src} alt={page.title} draggable={false} />

      {interactive && onItemClick && (
        <div className="menu-hotspots">
          {page.hotspots.map((hotspot) => (
            <button
              key={hotspot.itemId}
              type="button"
              className="menu-hotspot"
              style={{
                top: `${hotspot.top}%`,
                left: `${hotspot.left}%`,
                width: `${hotspot.width}%`,
                height: `${hotspot.height}%`,
              }}
              aria-label={`Select ${hotspot.itemId}`}
              title={hotspot.itemId}
              onClick={() => onItemClick(hotspot.itemId)}
            />
          ))}
        </div>
      )}
    </div>
  );

  // Desktop: front is the page being lifted, back is what it lands as.
  // Mobile: one page swings out (forward) or back in (backward).
  const flipperFront = isMobile
    ? direction === "forward"
      ? currentPages[0]
      : targetPages[0]
    : direction === "forward"
      ? currentPages[1]
      : currentPages[0];

  const flipperBack = isMobile
    ? flipperFront
    : direction === "forward"
      ? targetPages[0]
      : targetPages[1];

  return (
    <main className="menu-page">
      <div
        className="menu-stage"
        onWheel={handleWheel}
        onKeyDown={handleKeyDown}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        tabIndex={0}
        aria-label="Rosette Café menu. Scroll or swipe to turn pages."
      >
        <div className="menu-book-container">
          <div
            className={[
              "menu-book",
              isMobile ? "menu-book--mobile" : "menu-book--desktop",
              // Where we are heading is a lone page: slide it to the centre.
              !isMobile && targetPages.length === 1 ? "menu-book--closed" : "",
            ].join(" ")}
          >
            {basePageSlots.map(({ page, side }) =>
              page ? (
                renderPage(page, side, !isTurning)
              ) : (
                <div
                  key="blank"
                  className={`menu-page-art menu-page-art--blank ${side}`}
                  aria-hidden="true"
                />
              )
            )}

            {!isMobile && (isTurning || currentPages.length === 2) && (
              <div className="menu-book-spine" />
            )}

            {isTurning && flipperFront && flipperBack && (
              <div
                className={[
                  "menu-page-flipper",
                  isMobile ? "menu-page-flipper--mobile" : "",
                  direction === "backward"
                    ? "menu-page-flipper--backward"
                    : "menu-page-flipper--forward",
                ].join(" ")}
                onAnimationEnd={(event) => {
                  if (event.target !== event.currentTarget) return;
                  finishTurn();
                }}
              >
                <div className="menu-page-flipper-face menu-page-flipper-front">
                  <img src={flipperFront.src} alt="" draggable={false} />
                </div>

                <div className="menu-page-flipper-face menu-page-flipper-back">
                  <img src={flipperBack.src} alt="" draggable={false} />
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="menu-controls">
          <span className="menu-page-counter">
            {isMobile
              ? `${spreadStart + 1} / ${menuPages.length}`
              : `${Math.floor(spreadStart / 2) + 1} / ${Math.ceil(menuPages.length / 2)}`}
          </span>
        </div>
      </div>
    </main>
  );
}

export default Menu;