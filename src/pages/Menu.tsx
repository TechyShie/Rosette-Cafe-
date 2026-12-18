
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import "./Menu.css";
import "./MenuOrder.css";

import { menuPages } from "../data/menuPages";
import { menu } from "../data/menu";
import MenuItemPreview from "../components/MenuItemPreview";
import { useCart } from "../context/CartContext";
import { formatPrice } from "../data/menu";

type Direction = "forward" | "backward";

type MenuProps = {
  onItemClick?: (itemId: string) => void;
};

type PreviewPosition = {
  itemId: string;
  left: number;
  top: number;
  width: number;
  anchorY: number;
  bookTop: number;
  bookBottom: number;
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
  const { count, total, openCart } = useCart();

  const dragStart = useRef<number | null>(null);
  const dragged = useRef(false);
  const bookRef = useRef<HTMLDivElement | null>(null);
  const previewRef = useRef<HTMLElement | null>(null);

  const previewTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const hideTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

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

      if (hideTimer.current) {
        clearTimeout(hideTimer.current);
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

  const displayPreview = (
    itemId: string,
    hotspot: HTMLButtonElement
  ) => {
    const book = bookRef.current;

    if (!book) return;

    const item = allMenuItems.find(
      (menuItem) => menuItem.id === itemId
    );

    if (!item) return;

    const bookRect = book.getBoundingClientRect();
    const hotspotRect = hotspot.getBoundingClientRect();

    const gap = 14;

    const anchorY =
      hotspotRect.top +
      hotspotRect.height / 2 -
      bookRect.top;

    let cardWidth: number;
    let left: number;

    if (isMobile) {
      cardWidth = Math.min(340, bookRect.width - 20);
      left = (bookRect.width - cardWidth) / 2;
    } else {
      const screenPadding = 12;

      const availableWidth =
        window.innerWidth -
        hotspotRect.right -
        gap -
        screenPadding;

      cardWidth = Math.min(
        340,
        Math.max(160, availableWidth)
      );

      left =
        hotspotRect.right - bookRect.left + gap;
    }

    setActivePreview({
      itemId,
      left,
      top: 8,
      width: cardWidth,
      anchorY,
      bookTop: 8,
      bookBottom: bookRect.height - 8,
    });
  };

  // Measure the actual preview height after it renders.
  useLayoutEffect(() => {
    if (!activePreview || !previewRef.current) return;

    const cardHeight =
      previewRef.current.getBoundingClientRect().height;

    const minTop = activePreview.bookTop;

    const maxTop = Math.max(
      minTop,
      activePreview.bookBottom - cardHeight
    );

    const top = Math.max(
      minTop,
      Math.min(
        activePreview.anchorY - cardHeight / 2,
        maxTop
      )
    );

    setActivePreview((current) => {
      if (
        !current ||
        current.itemId !== activePreview.itemId
      ) {
        return current;
      }

      if (Math.abs(current.top - top) < 1) {
        return current;
      }

      return { ...current, top };
    });
  }, [activePreview]);

  const cancelPreviewTimer = () => {
    if (previewTimer.current) {
      clearTimeout(previewTimer.current);
      previewTimer.current = null;
    }
  };

  const cancelHideTimer = () => {
    if (hideTimer.current) {
      clearTimeout(hideTimer.current);
      hideTimer.current = null;
    }
  };

  const scheduleHidePreview = () => {
    cancelPreviewTimer();
    cancelHideTimer();

    hideTimer.current = setTimeout(() => {
      setActivePreview(null);
      hideTimer.current = null;
    }, 200);
  };

  const showPreview = (
    itemId: string,
    hotspot: HTMLButtonElement
  ) => {
    cancelPreviewTimer();
    cancelHideTimer();

    if (isTurning) return;

    if (isMobile) {
      displayPreview(itemId, hotspot);
      return;
    }

    previewTimer.current = setTimeout(() => {
      displayPreview(itemId, hotspot);
      previewTimer.current = null;
    }, 700);
  };

  const hidePreview = () => {
    cancelPreviewTimer();
    cancelHideTimer();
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

      nextPage =
        nextSpread === 0 ? 0 : nextSpread * 2 - 1;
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

    // Leave interactions with hotspots, page edges and preview cards alone.
    if (
      target.closest(
        ".menu-hotspot, .menu-edge, .menu-item-preview"
      )
    ) {
      return;
    }

    hidePreview();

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
                if (!isMobile) {
                  scheduleHidePreview();
                }
              }}
              onFocus={(event) => {
                if (!isMobile) {
                  showPreview(
                    hotspot.itemId,
                    event.currentTarget
                  );
                }
              }}
              onBlur={(event) => {
                const card =
                  bookRef.current?.querySelector(
                    ".menu-item-preview"
                  );

                if (
                  card?.matches(":hover") ||
                  card?.contains(event.relatedTarget)
                ) {
                  return;
                }

                if (!isMobile) {
                  scheduleHidePreview();
                }
              }}
              onClick={(event) => {
                if (
                  isMobile &&
                  activePreview?.itemId === hotspot.itemId
                ) {
                  hidePreview();
                } else {
                  // Clicking opens the preview immediately.
                  cancelPreviewTimer();
                  cancelHideTimer();

                  displayPreview(
                    hotspot.itemId,
                    event.currentTarget
                  );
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
                  key={item.id}
                  item={item}
                  previewRef={previewRef}
                  style={{
                    left: activePreview.left,
                    top: activePreview.top,
                    width: activePreview.width,
                  }}
                  onMouseEnter={cancelHideTimer}
                  onMouseLeave={scheduleHidePreview}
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

          {count > 0 && (
            <button
              type="button"
              className="menu-order-btn"
              onClick={openCart}
            >
              View order ({count}) · {formatPrice(total)}
            </button>
          )}
        </div>
      </div>
    </main>
  );
}

export default Menu;
