import type { LoaderSlice } from "@/types";

export const OVERLAY_BASE_CLASS =
  "fixed inset-0 z-1100 flex items-center justify-center overscroll-none touch-none bg-black bg-(image:--hero-background) transition-opacity duration-300 ease-out";

export const SCALE_WRAPPER_CLASS = "text-[clamp(10px,3.2vw,16px)]";

export const LOADER_BOX_CLASS =
  "relative flex h-[1em] w-[7.3em] items-center justify-center overflow-hidden font-league-spartan-black text-[4em] font-black uppercase text-white drop-shadow-[0_0_0.05em_#ffffff40] select-none";

export const SLICE_BASE_CLASS =
  "absolute flex items-center justify-center overflow-hidden text-center whitespace-nowrap";

export const SLICE_TEXT_BASE_CLASS =
  "animate-loader-text motion-reduce:animate-none";

export const LOADER_LINE_CLASS =
  "relative mt-[0.9em] flex h-[0.05em] w-[2em] items-center justify-center overflow-hidden rounded-[0.05em] before:absolute before:inset-0 before:bg-white before:opacity-30 before:content-[''] after:absolute after:inset-0 after:[transform:translateX(-90%)] after:animate-loader-wobble after:rounded-[0.05em] after:bg-white after:content-[''] motion-reduce:after:[transform:translateX(0)] motion-reduce:after:animate-none";

const GRADIENT_TEXT_CLASS =
  "bg-size-[200%_auto] bg-clip-text [-webkit-background-clip:text] text-transparent";

export const LOADER_SLICES: readonly LoaderSlice[] = [
  {
    id: 1,
    wrapperClass:
      "[clip-path:polygon(0%_0%,11.11%_0%,11.11%_100%,0%_100%)] text-[0.2em] -ml-[2.1em] opacity-60",
    gradientClass: `${GRADIENT_TEXT_CLASS} bg-[linear-gradient(to_right,var(--white)_4%,var(--dark-grey)_7%)]`,
  },
  {
    id: 2,
    wrapperClass:
      "[clip-path:polygon(11.11%_0%,22.22%_0%,22.22%_100%,11.11%_100%)] text-[0.25em] -ml-[0.98em] opacity-70",
    gradientClass: `${GRADIENT_TEXT_CLASS} bg-[linear-gradient(to_right,var(--white)_9%,var(--dark-grey)_13%)]`,
  },
  {
    id: 3,
    wrapperClass:
      "[clip-path:polygon(22.22%_0%,33.33%_0%,33.33%_100%,22.22%_100%)] text-[calc(4em/13)] -ml-[0.33em] opacity-80",
    gradientClass: `${GRADIENT_TEXT_CLASS} bg-[linear-gradient(to_right,var(--white)_15%,var(--dark-grey)_18%)]`,
  },
  {
    id: 4,
    wrapperClass:
      "[clip-path:polygon(33.33%_0%,44.44%_0%,44.44%_100%,33.33%_100%)] text-[calc(4em/11)] -ml-[0.05em] opacity-90",
    gradientClass: `${GRADIENT_TEXT_CLASS} bg-[linear-gradient(to_right,var(--white)_20%,var(--dark-grey)_23%)]`,
  },
  {
    id: 5,
    wrapperClass:
      "[clip-path:polygon(44.44%_0%,55.55%_0%,55.55%_100%,44.44%_100%)] text-[0.4em] ml-0 opacity-100",
  },
  {
    id: 6,
    wrapperClass:
      "[clip-path:polygon(55.55%_0%,66.66%_0%,66.66%_100%,55.55%_100%)] text-[calc(4em/11)] ml-[0.05em] opacity-90",
    gradientClass: `${GRADIENT_TEXT_CLASS} bg-[linear-gradient(to_right,var(--dark-grey)_29%,var(--white)_32%)]`,
  },
  {
    id: 7,
    wrapperClass:
      "[clip-path:polygon(66.66%_0%,77.77%_0%,77.77%_100%,66.66%_100%)] text-[calc(4em/13)] ml-[0.33em] opacity-80",
    gradientClass: `${GRADIENT_TEXT_CLASS} bg-[linear-gradient(to_right,var(--dark-grey)_34%,var(--white)_37%)]`,
  },
  {
    id: 8,
    wrapperClass:
      "[clip-path:polygon(77.77%_0%,88.88%_0%,88.88%_100%,77.77%_100%)] text-[0.25em] ml-[0.98em] opacity-70",
    gradientClass: `${GRADIENT_TEXT_CLASS} bg-[linear-gradient(to_right,var(--dark-grey)_39%,var(--white)_42%)]`,
  },
  {
    id: 9,
    wrapperClass:
      "[clip-path:polygon(88.88%_0%,100%_0%,100%_100%,88.88%_100%)] text-[0.2em] ml-[2.1em] opacity-60",
    gradientClass: `${GRADIENT_TEXT_CLASS} bg-[linear-gradient(to_right,var(--dark-grey)_45%,var(--white)_48%)]`,
  },
];
