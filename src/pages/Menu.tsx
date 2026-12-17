
import { useEffect, useRef, useState } from "react";
import "./Menu.css";

import { menuPages } from "../data/menuPages";
import { menu } from "../data/menu";
import MenuItemPreview from "../components/MenuItemPreview";

type Direction = "forward" | "backward";

type MenuProps = {
  onItemClick?: (itemId: string) => void;
};

type PreviewPosition = {
  itemId: string;
  left: number;
  top: number;
};

const coverPage = {
  id: "cover",
  title: "Rosette Café Menu Cover",
  src: "/images/menu-pages/cover.webp",
  hotspots: [],
};

const pages = [coverPage, ...menuPages];

type MenuPage = (typeof pages)[number];

const allMenuItems = menu.flatMap((category) => category.items);

function Menu({ onItemClick }: MenuProps) {
  const [activePage, setActivePage] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const [direction, setDirection] = useState<Direction>("forward");
  const [pendingPage, setPendingPage] = useState<number | null>(null);
  const [activePreview, setActivePreview] =
    useState<PreviewPosition | null>(null);

  const isTurning = pendingPage !== null;

  const dragStart = useRef<number | null>(null);
  const dragged = useRef(false);
  const bookRef = useRef<HTMLDivElement | null>(null);
  const previewTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const checkScreen = () => setIsMobile(window.innerWidth <= 700);

    checkScreen();
    window.addEventListener("resize", checkScreen);

    return () => window.removeEventListener("resize", checkScreen);
  }, []);

  useEffect(() => {
    return () => {
      if (previewTimer.current) {
        clearTimeout(previewTimer.current);
      }
    };
  }, []);

  // Preload all page artwork.
  useEffect(() => {
    pages.forEach((page) => {
      const image = new Image();
      image.src = page.src;
    });
  }, []);

  const lastPage = pages.length - 1;

  // Desktop spreads: [left, right].
  const spreads: (MenuPage | null)[][] = [[null, coverPage]];

  for (let i = 0; i < menuPages.length; i += 2) {
    spreads.push([menuPages[i], menuPages[i + 1] ?? null]);
  }

  const spreadOf = (page: number) => Math.ceil(page / 2);

  const currentSpread = spreadOf(activePage);
  const targetSpread = spreadOf(pendingPage ?? activePage);

  const canGoBack = activePage > 0;

  const canGoForward = isMobile
    ? activePage < lastPage
    : currentSpread < spreads.length - 1;

  // ========================================
  // ITEM PREVIEW
  // ========================================

  const cancelPreviewTimer = () => {
    if (previewTimer.current) {
      clearTimeout(previewTimer.current);
      previewTimer.current = null;
    }
  };

  const showPreview = (itemId: string, hotspot: HTMLButtonElement) => {
    cancelPreviewTimer();

    if (isTurning) return;

    if (isMobile) {
      displayPreview(itemId, hotspot);
      return;
    }

    previewTimer.current = setTimeout(() => {
      displayPreview(itemId, hotspot);
      previewTimer.current = null;
    }, 900);
  };

  const displayPreview = (itemId: string, hotspot: HTMLButtonElement) => {
    const book = bookRef.current;
    if (!book) return;

    const item = allMenuItems.find(
      (menuItem) => menuItem.id === itemId
    );

    if (!item) return;

    const bookRect = book.getBoundingClientRect();
    const hotspotRect = hotspot.getBoundingClientRect();

    const cardWidth = isMobile ? 280 : 310;
    const cardHeight = isMobile ? 140 : 150;
    const gap = 18;

    const anchorX =
      hotspotRect.left + hotspotRect.width / 2 - bookRect.left;

    const anchorY =
      hotspotRect.top + hotspotRect.height / 2 - bookRect.top;

    const placeRight = anchorX < bookRect.width / 2;

    const left = Math.max(
      8,
      Math.min(
        placeRight ? anchorX + gap : anchorX - cardWidth - gap,
        bookRect.width - cardWidth - 8
      )
    );

    const top = Math.max(
      8,
      Math.min(
        anchorY - cardHeight / 2,
        bookRect.height - cardHeight - 8
      )
    );

    setActivePreview({ itemId, left, top });
  };

  const hidePreview = () => {
    cancelPreviewTimer();
    setActivePreview(null);
  };

  // ========================================
  // PAGE NAVIGATION
  // ========================================

  const triggerTurn = (nextDirection: Direction) => {
    const step = nextDirection === "forward" ? 1 : -1;

    if (isTurning) return;

    if (step === 1 ? !canGoForward : !canGoBack) return;

    hidePreview();

    let nextPage = activePage + step;

    if (!isMobile) {
      const nextSpread = currentSpread + step;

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

  // ========================================
  // POINTER DRAGGING
  // ========================================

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

  // ========================================
  // KEYBOARD NAVIGATION
  // ========================================

  const handleKeyDown = (
    event: React.KeyboardEvent<HTMLDivElement>
  ) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      triggerTurn("forward");
    }

    if (event.key === "ArrowLeft") {
      event.preventDefault();
      triggerTurn("backward");
    }
  };

  // ========================================
  // PAGE RENDERING
  // ========================================

  const renderPage = (
    page: MenuPage,
    className: string,
    interactive = true
  ) => (
    <div className={`menu-page-art ${className}`} key={page.id}>
      <img
        src={page.src}
        alt={page.title}
        decoding="sync"
        draggable={false}
      />

      {interactive && page.id !== "cover" && (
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
              aria-label={`View ${hotspot.itemId}`}
              title={hotspot.itemId}
              onMouseEnter={(event) => {
                if (!isMobile) {
                  showPreview(
                    hotspot.itemId,
                    event.currentTarget
                  );
                }
              }}
              onMouseLeave={() => {
                if (!isMobile) hidePreview();
              }}
              onFocus={(event) => {
                showPreview(
                  hotspot.itemId,
                  event.currentTarget
                );
              }}
              onBlur={hidePreview}
              onClick={(event) => {
                if (isMobile) {
                  if (activePreview?.itemId === hotspot.itemId) {
                    hidePreview();
                  } else {
                    showPreview(
                      hotspot.itemId,
                      event.currentTarget
                    );
                  }
                }

                onItemClick?.(hotspot.itemId);
              }}
            />
          ))}
        </div>
      )}
    </div>
  );

  // ========================================
  // PAGE TURNING LAYOUT
  // ========================================

  const forward = direction === "forward";

  let basePageSlots: {
    page: MenuPage | null;
    side: string;
  }[];

  let flipperFront: MenuPage | null = null;
  let flipperBack: MenuPage | null = null;

  if (isMobile) {
    const current = pages[activePage];
    const target = pages[pendingPage ?? activePage];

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

  const [leftOfTarget, rightOfTarget] = spreads[targetSpread];

  const positionClass = isMobile
    ? ""
    : !leftOfTarget
      ? "menu-book--at-cover"
      : !rightOfTarget
        ? "menu-book--at-end"
        : "";

  // ========================================
  // RENDER
  // ========================================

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
            ref={bookRef}
            className={[
              "menu-book",
              isMobile
                ? "menu-book--mobile"
                : "menu-book--desktop",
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

            {!isMobile &&
              (isTurning ||
                (canGoBack && spreads[currentSpread][1])) && (
                <div className="menu-book-spine" />
              )}

            {isTurning && flipperFront && (
              <div
                className={[
                  "menu-page-flipper",
                  isMobile
                    ? "menu-page-flipper--mobile"
                    : "",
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
                  <img
                    src={flipperFront.src}
                    alt=""
                    decoding="sync"
                    draggable={false}
                  />
                </div>

                <div className="menu-page-flipper-face menu-page-flipper-back">
                  {flipperBack && (
                    <img
                      src={flipperBack.src}
                      alt=""
                      decoding="sync"
                      draggable={false}
                    />
                  )}
                </div>
              </div>
            )}

            {/* Item preview overlay */}
            {activePreview && !isTurning && (() => {
              const item = allMenuItems.find(
                (menuItem) =>
                  menuItem.id === activePreview.itemId
              );

              return item ? (
                <MenuItemPreview
                  item={item}
                  style={{
                    left: activePreview.left,
                    top: activePreview.top,
                  }}
                />
              ) : null;
            })()}

            {/* Page navigation edges */}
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
