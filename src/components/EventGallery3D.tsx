import React from 'react';

interface ImageData {
  title: string
  url: string
}

const images: ImageData[] = [
  { title: "Workshop", url: "https://res.cloudinary.com/dvx9uesjl/image/upload/v1783250765/DSC_0242_gevs6l.jpg" },
  { title: "Coding Contest", url: "https://res.cloudinary.com/dvx9uesjl/image/upload/v1783250759/DSC_0253_nucmee.jpg" },
  { title: "Community", url: "https://res.cloudinary.com/dvx9uesjl/image/upload/v1783250757/DSC_0262_dtdemn.jpg" },
  { title: "Activity", url: "https://res.cloudinary.com/dvx9uesjl/image/upload/v1783250743/DSC_0376_vbnvlj.jpg" },
  { title: "Chapter Event", url: "https://res.cloudinary.com/dvx9uesjl/image/upload/v1783250741/DSC_0385_thm5mz.jpg" },
  { title: "Event", url: "https://res.cloudinary.com/dvx9uesjl/image/upload/v1783250755/DSC_0277_ob6kn5.jpg" },
  { title: "Interaction", url: "https://res.cloudinary.com/dvx9uesjl/image/upload/v1783250753/DSC_0288_lghgyg.jpg" }
];

declare global {
  interface Window {
    gsap: any;
    MotionPathPlugin: any;
  }
}

export const EventGallery3D: React.FC = () => {
  const [opened, setOpened] = React.useState(0)
  const [inPlace, setInPlace] = React.useState(0)
  const [disabled, setDisabled] = React.useState(false)
  const [gsapReady, setGsapReady] = React.useState(false)
  const autoplayTimer = React.useRef<number | null>(null)

  React.useEffect(() => {
    // This effect loads the GSAP library and its plugin from a CDN.
    const loadScripts = () => {
      if (window.gsap && window.MotionPathPlugin) {
        window.gsap.registerPlugin(window.MotionPathPlugin)
        setGsapReady(true)
        return
      }

      const gsapScript = document.createElement("script")
      gsapScript.src = "https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js"
      gsapScript.onload = () => {
        const motionPathScript = document.createElement("script")
        motionPathScript.src = "https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/MotionPathPlugin.min.js"
        motionPathScript.onload = () => {
          if (window.gsap && window.MotionPathPlugin) {
            window.gsap.registerPlugin(window.MotionPathPlugin)
            setGsapReady(true)
          }
        }
        document.body.appendChild(motionPathScript)
      }
      document.body.appendChild(gsapScript)
    }

    loadScripts()
  }, [])

  const onClick = (index: number) => {
    if (!disabled) setOpened(index)
  }

  const onInPlace = (index: number) => setInPlace(index)

  const next = React.useCallback(() => {
    setOpened((currentOpened) => {
      let nextIndex = currentOpened + 1
      if (nextIndex >= images.length) nextIndex = 0
      return nextIndex
    })
  }, [])

  const prev = React.useCallback(() => {
    setOpened((currentOpened) => {
      let prevIndex = currentOpened - 1
      if (prevIndex < 0) prevIndex = images.length - 1
      return prevIndex
    })
  }, [])

  // Disable clicks during animation transitions
  React.useEffect(() => setDisabled(true), [opened])
  React.useEffect(() => setDisabled(false), [inPlace])

  // Autoplay and timer reset logic
  React.useEffect(() => {
    if (!gsapReady) return

    if (autoplayTimer.current) {
      clearInterval(autoplayTimer.current)
    }

    autoplayTimer.current = window.setInterval(next, 5500)

    return () => {
      if (autoplayTimer.current) {
        clearInterval(autoplayTimer.current)
      }
    }
  }, [opened, gsapReady, next])

  return (
    <div className="flex flex-col sm:flex-row items-center justify-center w-full py-2 px-4 sm:px-8 z-10 relative gap-6">
      
      {/* Desktop Prev Button */}
      <button
        className="hidden sm:flex h-14 w-14 lg:h-16 lg:w-16 flex-shrink-0 cursor-pointer items-center justify-center rounded-full border-2 border-slate-300 dark:border-white/20 bg-white/70 dark:bg-white/10 backdrop-blur-md shadow-[0_8px_32px_rgba(0,0,0,0.12)] outline-none transition-all duration-300 ease-out hover:scale-110 hover:bg-white/90 dark:hover:bg-white/20 hover:border-slate-400 dark:hover:border-white/40 active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed group z-20"
        onClick={prev}
        disabled={disabled}
        aria-label="Previous Image"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6 text-slate-700 dark:text-white transition-transform group-hover:-translate-x-0.5"><path d="M15 18l-6-6 6-6" /></svg>
      </button>

      {/* Main Image Container */}
      <div className="relative w-full sm:w-[90vmin] aspect-square max-h-[850px] max-w-[850px] overflow-hidden rounded-[24px] shadow-[0_10px_40px_rgba(0,0,0,0.3)] bg-black/10 dark:bg-black/20">
        {gsapReady && images.map((image, i) => (
          <div
            key={image.url}
            className="absolute left-0 top-0 h-full w-full"
            style={{ zIndex: inPlace === i ? i : images.length + 1 }}
          >
            <GalleryImage
              total={images.length}
              id={i}
              url={image.url}
              title={image.title}
              open={opened === i}
              inPlace={inPlace === i}
              onInPlace={onInPlace}
            />
          </div>
        ))}
        <div className="absolute left-0 top-0 z-[100] h-full w-full pointer-events-none">
          <Tabs images={images} onSelect={onClick} />
        </div>
      </div>

      {/* Desktop Next Button */}
      <button
        className="hidden sm:flex h-14 w-14 lg:h-16 lg:w-16 flex-shrink-0 cursor-pointer items-center justify-center rounded-full border-2 border-slate-300 dark:border-white/20 bg-white/70 dark:bg-white/10 backdrop-blur-md shadow-[0_8px_32px_rgba(0,0,0,0.12)] outline-none transition-all duration-300 ease-out hover:scale-110 hover:bg-white/90 dark:hover:bg-white/20 hover:border-slate-400 dark:hover:border-white/40 active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed group z-20"
        onClick={next}
        disabled={disabled}
        aria-label="Next Image"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6 text-slate-700 dark:text-white transition-transform group-hover:translate-x-0.5"><path d="M9 18l6-6-6-6" /></svg>
      </button>

      {/* Mobile Buttons */}
      <div className="flex sm:hidden items-center justify-center gap-6 mt-4 w-full z-20">
        <button
          className="flex h-14 w-14 flex-shrink-0 cursor-pointer items-center justify-center rounded-full border-2 border-slate-300 dark:border-white/20 bg-white/70 dark:bg-white/10 backdrop-blur-md shadow-[0_8px_32px_rgba(0,0,0,0.12)] outline-none transition-all duration-300 active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed group"
          onClick={prev}
          disabled={disabled}
          aria-label="Previous Image"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6 text-slate-700 dark:text-white group-hover:-translate-x-0.5"><path d="M15 18l-6-6 6-6" /></svg>
        </button>
        <button
          className="flex h-14 w-14 flex-shrink-0 cursor-pointer items-center justify-center rounded-full border-2 border-slate-300 dark:border-white/20 bg-white/70 dark:bg-white/10 backdrop-blur-md shadow-[0_8px_32px_rgba(0,0,0,0.12)] outline-none transition-all duration-300 active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed group"
          onClick={next}
          disabled={disabled}
          aria-label="Next Image"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6 text-slate-700 dark:text-white group-hover:translate-x-0.5"><path d="M9 18l6-6-6-6" /></svg>
        </button>
      </div>

    </div>
  )
}

interface GalleryImageProps {
  url: string
  title: string
  open: boolean
  inPlace: boolean
  id: number
  onInPlace: (id: number) => void
  total: number
}

function GalleryImage({ url, title, open, inPlace, id, onInPlace, total }: GalleryImageProps) {
  const [firstLoad, setLoaded] = React.useState(true)
  const clip = React.useRef<SVGCircleElement>(null)

  // --- Animation Constants ---
  const gap = 10
  const circleRadius = 7
  const defaults = { transformOrigin: "center center" }
  const duration = 0.8
  const width = 400
  const height = 400
  const scale = 700

  const bigSize = circleRadius * scale
  const overlap = 0

  // --- Position Calculation Functions ---
  const getPosSmall = () => ({
    cx: width / 2 - (total * (circleRadius * 2 + gap) - gap) / 2 + id * (circleRadius * 2 + gap),
    cy: height - 30,
    r: circleRadius,
  })
  const getPosSmallAbove = () => ({
    cx: width / 2 - (total * (circleRadius * 2 + gap) - gap) / 2 + id * (circleRadius * 2 + gap),
    cy: height / 2,
    r: circleRadius * 2,
  })
  const getPosCenter = () => ({ cx: width / 2, cy: height / 2, r: circleRadius * 7 })
  const getPosEnd = () => ({ cx: width / 2 - bigSize + overlap, cy: height / 2, r: bigSize })
  const getPosStart = () => ({ cx: width / 2 + bigSize - overlap, cy: height / 2, r: bigSize })

  // --- Animation Logic ---
  React.useEffect(() => {
    const gsap = window.gsap
    if (!gsap) return

    setLoaded(false)
    if (clip.current) {
      const flipDuration = firstLoad ? 0 : duration
      const upDuration = firstLoad ? 0 : 0.4
      const bounceDuration = firstLoad ? 0.01 : 1.5
      const delay = firstLoad ? 0 : flipDuration + upDuration

      if (open) {
        gsap
          .timeline()
          .set(clip.current, { ...defaults, ...getPosSmall() })
          .to(clip.current, {
            ...defaults,
            ...getPosCenter(),
            duration: upDuration,
            ease: "power2.inOut",
          })
          .to(clip.current, {
            ...defaults,
            ...getPosEnd(),
            duration: flipDuration,
            ease: "power2.inOut",
            onComplete: () => onInPlace(id),
          })
      } else {
        gsap
          .timeline({ overwrite: true })
          .set(clip.current, { ...defaults, ...getPosStart() })
          .to(clip.current, {
            ...defaults,
            ...getPosCenter(),
            delay: delay,
            duration: flipDuration,
            ease: "power2.inOut",
          })
          .to(clip.current, {
            ...defaults,
            motionPath: {
              path: [getPosSmallAbove(), getPosSmall()],
              curviness: 1.5,
            },
            duration: bounceDuration,
            ease: "power3.out",
          })
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, firstLoad])

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      xmlnsXlink="http://www.w3.org/1999/xlink"
      viewBox={`0 0 ${width} ${height}`}
      preserveAspectRatio="xMidYMid slice"
      className="h-full w-full"
    >
      <defs>
        <clipPath id={`${id}_circleClip`}>
          <circle className="clip" cx="0" cy="0" r={circleRadius} ref={clip}></circle>
        </clipPath>
        <clipPath id={`${id}_squareClip`}>
          <rect className="clip" width={width} height={height}></rect>
        </clipPath>
      </defs>
      <g clipPath={`url(#${id}${inPlace ? "_squareClip" : "_circleClip"})`}>
        <image width={width} height={height} href={url} className="pointer-events-none"></image>
      </g>
    </svg>
  )
}

interface TabsProps {
  images: ImageData[]
  onSelect: (index: number) => void
}

function Tabs({ images, onSelect }: TabsProps) {
  const gap = 10
  const circleRadius = 7
  const width = 400
  const height = 400

  const getPosX = (i: number) =>
    width / 2 - (images.length * (circleRadius * 2 + gap) - gap) / 2 + i * (circleRadius * 2 + gap)
  const getPosY = () => height - 30

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      xmlnsXlink="http://www.w3.org/1999/xlink"
      viewBox={`0 0 ${width} ${height}`}
      preserveAspectRatio="xMidYMid slice"
      className="h-full w-full"
    >
      {images.map((image, i) => (
        <g key={image.url} className="pointer-events-auto">
          <defs>
            <clipPath id={`tab_${i}_clip`}>
              <circle cx={getPosX(i)} cy={getPosY()} r={circleRadius} />
            </clipPath>
          </defs>
          <image
            x={getPosX(i) - circleRadius}
            y={getPosY() - circleRadius}
            width={circleRadius * 2}
            height={circleRadius * 2}
            href={image.url}
            clipPath={`url(#tab_${i}_clip)`}
            className="pointer-events-none"
            preserveAspectRatio="xMidYMid slice"
          />
          <circle
            onClick={() => onSelect(i)}
            className="cursor-pointer fill-white/0 stroke-white/70 hover:stroke-white/100 transition-all"
            strokeWidth="2"
            cx={getPosX(i)}
            cy={getPosY()}
            r={circleRadius + 2}
          />
        </g>
      ))}
    </svg>
  )
}
