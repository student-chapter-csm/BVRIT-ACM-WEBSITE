import {
  animate,
  cubicBezier,
  motion,
  useMotionValue,
  wrap,
} from "framer-motion";
import {
  memo,
  useContext,
  useEffect,
  useRef,
  useState,
  createContext,
} from "react";
import { cva } from "class-variance-authority";
import { cn } from "../lib/utils";

// Types
type variants = "default" | "masonry" | "polaroid";

// Context
const GridVariantContext = createContext<variants | undefined>(undefined);

// Motion Variants — each item fades + scales in with a random stagger
const rowVariants = {
  initial: { opacity: 0, scale: 0.6 },
  animate: () => ({
    opacity: 1,
    scale: 1,
    transition: {
      delay: Math.random() * 0.8 + 0.2,
      duration: 1.0,
      ease: cubicBezier(0.18, 0.71, 0.11, 1),
    },
  }),
};

export const DraggableContainer = ({
  className,
  children,
  variant,
}: {
  className?: string;
  children: React.ReactNode;
  variant?: variants;
}) => {
  const ref = useRef<HTMLDivElement | null>(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const [isDragging, setIsDragging] = useState(false);
  const handleIsDragging = () => setIsDragging(true);
  const handleIsNotDragging = () => setIsDragging(false);

  useEffect(() => {
    const container = ref.current;
    if (!container) return;

    const { width, height } = container.getBoundingClientRect();

    const xDrag = x.on("change", (latest) => {
      x.set(wrap(-(width / 2), 0, latest));
    });

    const yDrag = y.on("change", (latest) => {
      y.set(wrap(-(height / 2), 0, latest));
    });

    const handleWheelScroll = (event: WheelEvent) => {
      event.preventDefault();
      if (!isDragging) {
        animate(y, y.get() - event.deltaY * 2.7, {
          type: "tween",
          duration: 1.2,
          ease: cubicBezier(0.18, 0.71, 0.11, 1),
        });
      }
    };

    window.addEventListener("wheel", handleWheelScroll, { passive: false });
    return () => {
      xDrag();
      yDrag();
      window.removeEventListener("wheel", handleWheelScroll);
    };
  }, [x, y, isDragging]);

  return (
    <GridVariantContext.Provider value={variant}>
      {/* Full-screen container — clips the infinite canvas */}
      <div className="w-full h-full overflow-hidden cursor-grab active:cursor-grabbing">
        <motion.div
          ref={ref}
          className={cn(
            // The inner draggable canvas — 2 GridBody blocks wide, tall as needed
            "grid grid-cols-2 h-fit w-fit will-change-transform",
            className
          )}
          drag
          dragMomentum={true}
          dragTransition={{
            timeConstant: 200,
            power: 0.28,
            restDelta: 0,
            bounceStiffness: 0,
          }}
          onMouseDown={handleIsDragging}
          onMouseUp={handleIsNotDragging}
          onMouseLeave={handleIsNotDragging}
          style={{ x, y }}
        >
          {children}
        </motion.div>
      </div>
    </GridVariantContext.Provider>
  );
};

// Each individual image card
export const GridItem = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  const variant = useContext(GridVariantContext);

  const gridItemStyles = cva(
    // Fixed size so images always have dimension on the infinite canvas
    "overflow-hidden will-change-transform w-[260px] h-[260px] sm:w-[300px] sm:h-[300px] md:w-[340px] md:h-[340px] lg:w-[380px] lg:h-[380px] flex-shrink-0",
    {
      variants: {
        variant: {
          default: "rounded-xl",
          masonry: "even:mt-[60%] rounded-xl",
          polaroid:
            "border-[10px] border-b-[28px] border-white bg-white shadow-2xl even:rotate-3 odd:-rotate-2 hover:rotate-0 transition-transform ease-out duration-300 even:mt-[60%]",
        },
      },
      defaultVariants: { variant: "default" },
    }
  );

  return (
    <motion.div
      className={cn(gridItemStyles({ variant, className }))}
      variants={rowVariants}
      initial="initial"
      animate="animate"
    >
      {children}
    </motion.div>
  );
};

// Renders children N times to tile the infinite canvas
export const GridBody = memo(
  ({
    children,
    className,
  }: {
    children: React.ReactNode;
    className?: string;
  }) => {
    const variant = useContext(GridVariantContext);

    const gridBodyStyles = cva("grid h-fit w-fit", {
      variants: {
        variant: {
          default:
            "grid-cols-[repeat(4,1fr)] gap-6 p-6 md:gap-10 md:p-10",
          masonry:
            "grid-cols-[repeat(4,1fr)] gap-x-6 px-6 md:gap-x-10 md:px-10",
          polaroid:
            "grid-cols-[repeat(4,1fr)] gap-8 px-8 md:gap-12 md:px-12",
        },
      },
      defaultVariants: { variant: "default" },
    });

    // Repeat the children grid 4 times (2×2) to create the infinite-tile illusion
    return (
      <>
        {Array.from({ length: 4 }).map((_, index) => (
          <div key={index} className={cn(gridBodyStyles({ variant, className }))}>
            {children}
          </div>
        ))}
      </>
    );
  }
);

GridBody.displayName = "GridBody";
