import { StaticImageData } from "next/image";
import { useState, useRef, useEffect, useCallback } from "react";
import Draggable from "react-draggable";
import styles from "./DesktopIcon.module.css";
import Image from "next/image";

const DesktopIcon = (props: {
  title: string;
  img: StaticImageData;
  appID: number;
  doubleClick: () => void;
}) => {
  const [selected, setSelected] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  // touch: the drag wrapper swallows taps, so clicks and double clicks never fire;
  // a double tap (two quick taps without moving) opens the program instead
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const lastTap = useRef(0);
  const lastTouchOpen = useRef(0);
  // the drag wrapper owns the touch events, so the taps are read from its start / stop callbacks
  const handleDragStart = (e: unknown, data: { x: number; y: number }) => {
    touchStart.current = (e as Event).type === "touchstart" ? { x: data.x, y: data.y } : null;
  };
  const handleDragStop = (e: unknown, data: { x: number; y: number }) => {
    const s = touchStart.current;
    touchStart.current = null;
    if ((e as Event).type !== "touchend" || !s || Math.hypot(data.x - s.x, data.y - s.y) > 10) return;
    const now = Date.now();
    if (now - lastTap.current < 450) {
      lastTap.current = 0;
      lastTouchOpen.current = now;
      props.doubleClick();
    } else {
      lastTap.current = now;
      setSelected(true);
    }
  };
  // if a browser still sends its own dblclick after the taps, do not open the program twice
  const handleDoubleClick = () => {
    if (Date.now() - lastTouchOpen.current < 800) return;
    props.doubleClick();
  };
  const HighlightIcon = () => {
    setSelected(!selected);
  };
  const handleClickOutside = useCallback((event: { target: any }) => {
    if (ref.current && !ref.current.contains(event.target)) {
      setSelected(false);
    }
  }, []);
  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [handleClickOutside]);

  return (
    <Draggable nodeRef={ref} bounds="parent" onStart={handleDragStart} onStop={handleDragStop}>
      <div
        style={{ top: props.appID * 90 - 40 }}
        onDoubleClick={handleDoubleClick}
        onClick={HighlightIcon}
        className={styles.icon}
        ref={ref}
      >
        <div>
          <div
            className={selected ? styles.iconimage_selected : styles.iconimage}
          >
            <Image
              width={45}
              height={45}
              style={{ maxWidth: "100%" }}
              src={props.img.src}
              alt="icon"
              priority={false}
              loading="lazy"
            />
          </div>
        </div>
        <div
          className={selected ? styles.iconlabel_selected : styles.iconlabel}
        >
          <p>{props.title}</p>
        </div>
      </div>
    </Draggable>
  );
};

export default DesktopIcon;
