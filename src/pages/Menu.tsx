import { useEffect, useRef, useState } from "react";
import "./Menu.css";
import { menuPages } from "../data/menuPages";

type Direction = "forward" | "backward";

type MenuProps = {
  onItemClick?: (itemId: string) => void;
};

const coverPage = {
  id: "cover",
  title: "Rosette Café Menu Cover",
  src: "/images/menu-pages/cover.webp",
  hotspots: [],
};

const pages = [coverPage, ...menuPages];

type MenuPage = (typeof pages)[number];

function Menu({ onItemClick }: MenuProps) {
  const [activePage, setActivePage] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const [direction, setDirection] = useState<Direction>("forward");
  const [pendingPage, setPendingPage] = useState<number | null>(null);

  const isTurning = pendingPage !== null;
  const dragStart = useRef<number | null>(null);
  const dragged = useRef(false);

  useEffect(() => {
    const checkScreen = () => setIsMobile(window.innerWidth <= 700);

    checkScreen();
    window.addEventListener("resize", checkScreen);

    return () => window.removeEventListener("resize", checkScreen);
  }, []);

  // Preload all page artwork.
  useEffect(() => {
    pages.forEach((page) => {
      const image = new Image();
      image.src = page.src;
    });
  }, []);

  const lastPage = pages.length - 1;

  // Desktop spreads are [left, right]. The cover is simply a spread with
  // nothing on the left, so it turns exactly like every other page.
  // Result: [null, cover], [page1, page2], [page3, page4], [page5, null]
  const spreads: (MenuPage | null)[][] = [[null, coverPage]];
  for (let i = 0; i < menuPages.length; i += 2) {
    spreads.push([menuPages[i], menuPages[i + 1] ?? null]);
  }

  // activePage is an index into `pages`; this finds the spread it belongs to.
  const spreadOf = (page: number) => Math.ceil(page / 2);
  const currentSpread = spreadOf(activePage);
  const targetSpread = spreadOf(pendingPage ?? activePage);

  const canGoBack = activePage > 0;
  const canGoForward = isMobile
    ? activePage < lastPage
    : currentSpread < spreads.length - 1;

  const triggerTurn = (nextDirection: Direction) => {
    const step = nextDirection === "forward" ? 1 : -1;

    if (isTurning) return;
    if (step === 1 ? !canGoForward : !canGoBack) return;

    let nextPage = activePage + step;

    if (!isMobile) {
      const nextSpread = currentSpread + step;
      // First page of that spread (the cover is page 0).
      nextPage = nextSpread === 0 ? 0 : nextSpread * 2 - 1;
    }

    setDirection(nextDirection);
    setPendingPage(nextPage);
  };

  const finishTurn = () => {
    if (pendingPage === null) return;

    setActivePage(pendingPage);
    setPendingPage(null);
  };

  // Mouse and touch dragging use the same pointer events.
  const handlePointerDown = (
    event: React.PointerEvent<HTMLDivElement>
  ) => {
    const target = event.target as HTMLElement;

    if (target.closest(".menu-hotspot, .menu-edge")) return;
    if (event.button !== 0) return;

    dragStart.current = event.clientX;
    dragged.current = false;
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePointerUp = (
    event: React.PointerEvent<HTMLDivElement>
  ) => {
    if (dragStart.current === null) return;

    const distance = event.clientX - dragStart.current;
    dragStart.current = null;

    if (Math.abs(distance) < 55) return;

    dragged.current = true;
    triggerTurn(distance < 0 ? "forward" : "backward");
  };

  const handlePointerCancel = () => {
    dragStart.current = null;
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
    page: MenuPage,
    className: string,
    interactive = true
  ) => (
    <div className={`menu-page-art ${className}`} key={page.id}>
      <img src={page.src} alt={page.title} decoding="sync" draggable={false} />

      {interactive && page.id !== "cover" && onItemClick && (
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

  const forward = direction === "forward";
  let basePageSlots: { page: MenuPage | null; side: string }[];
  let flipperFront: MenuPage | null = null;
  let flipperBack: MenuPage | null = null;

  if (isMobile) {
    const current = pages[activePage];
    const target = pages[pendingPage ?? activePage];

    // Forward: the next page waits underneath.
    // Backward: the current page stays while the previous one swings back.
    basePageSlots = [
      {
        page: isTurning && forward ? target : current,
        side: "menu-page-art--single",
      },
    ];

    if (isTurning) {
      flipperFront = forward ? current : target;
      flipperBack = flipperFront;
    }
  } else {
    const [currentLeft, currentRight] = spreads[currentSpread];
    const [targetLeft, targetRight] = spreads[targetSpread];

    basePageSlots = [
      {
        page: isTurning && !forward ? targetLeft : currentLeft,
        side: "menu-page-art--left",
      },
      {
        page: isTurning && forward ? targetRight : currentRight,
        side: "menu-page-art--right",
      },
    ];

    if (isTurning) {
      flipperFront = forward ? currentRight : currentLeft;
      flipperBack = forward ? targetLeft : targetRight;
    }
  }

  // Slide the book so a lone page sits in the middle of the screen.
  const [leftOfTarget, rightOfTarget] = spreads[targetSpread];
  const positionClass = isMobile
    ? ""
    : !leftOfTarget
      ? "menu-book--at-cover"
      : !rightOfTarget
        ? "menu-book--at-end"
        : "";

  return (
    <main className="menu-page">
      <div
        className="menu-stage"
        onKeyDown={handleKeyDown}
        tabIndex={0}
        aria-label="Rosette Café menu. Click the page edges or drag the pages to turn them."
      >
        <div className="menu-book-container">
          <div
            className={[
              "menu-book",
              isMobile ? "menu-book--mobile" : "menu-book--desktop",
              positionClass,
              isTurning ? "is-turning" : "",
            ].join(" ")}
            onPointerDown={handlePointerDown}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerCancel}
          >
            {basePageSlots.map(({ page, side }, index) =>
              page ? (
                renderPage(page, side, !isTurning)
              ) : (
                <div
                  key={`blank-${index}`}
                  className={`menu-page-art menu-page-art--blank ${side}`}
                  aria-hidden="true"
                />
              )
            )}

            {!isMobile && (isTurning || (canGoBack && spreads[currentSpread][1])) && (
              <div className="menu-book-spine" />
            )}

            {isTurning && flipperFront && (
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
                  <img src={flipperFront.src} alt="" decoding="sync" draggable={false} />
                </div>

                <div className="menu-page-flipper-face menu-page-flipper-back">
                  {flipperBack && (
                    <img src={flipperBack.src} alt="" decoding="sync" draggable={false} />
                  )}
                </div>
              </div>
            )}

            {/* Edges stay mounted during a turn so keyboard focus isn't lost */}
            {canGoBack && (
              <button
                type="button"
                className="menu-edge menu-edge--left"
                aria-label="Previous page"
                onClick={() => triggerTurn("backward")}
              />
            )}
            {canGoForward && (
              <button
                type="button"
                className="menu-edge menu-edge--right"
                aria-label="Next page"
                onClick={() => triggerTurn("forward")}
              />
            )}
          </div>
        </div>

        <div className="menu-controls">
          <span className="menu-page-counter">
            {activePage === 0
              ? `Cover / ${pages.length}`
              : isMobile
                ? `${activePage + 1} / ${pages.length}`
                : `${currentSpread} / ${spreads.length - 1}`}
          </span>
        </div>
      </div>
    </main>
  );
}

export default Menu;