import { Children, ReactNode, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'

type AutoCarouselProps = {
  children: ReactNode
  className?: string
  autoDelay?: number
}

const getVisibleCount = (width: number) => {
  if (width < 768) return 1
  if (width < 1024) return 2
  return 3
}

export default function AutoCarousel({
  children,
  className = '',
  autoDelay = 5000
}: AutoCarouselProps) {
  const viewportRef = useRef<HTMLDivElement | null>(null)
  const sliderRef = useRef<HTMLDivElement | null>(null)
  const isInteractingRef = useRef(false)
  const pointerDownRef = useRef(false)
  const pointerStartXRef = useRef(0)
  const interactionTimeoutRef = useRef<number | null>(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const [dragOffset, setDragOffset] = useState(0)
  const [visibleCount, setVisibleCount] = useState(1)
  const [viewportWidth, setViewportWidth] = useState(0)
  const [cardWidth, setCardWidth] = useState(0)
  const [transitionEnabled, setTransitionEnabled] = useState(true)
  const gap = 24

  const childArray = useMemo(() => Children.toArray(children), [children])
  const itemCount = childArray.length
  const isLooping = itemCount > visibleCount
  const cloneCount = isLooping ? visibleCount : 0

  const carouselItems = useMemo(() => {
    if (!isLooping) return childArray

    const prefix = childArray.slice(-cloneCount)
    const suffix = childArray.slice(0, cloneCount)
    return [...prefix, ...childArray, ...suffix]
  }, [childArray, cloneCount, isLooping])

  const clearInteractionTimeout = () => {
    if (interactionTimeoutRef.current !== null) {
      window.clearTimeout(interactionTimeoutRef.current)
      interactionTimeoutRef.current = null
    }
  }

  const pauseInteraction = () => {
    isInteractingRef.current = true
    clearInteractionTimeout()
    interactionTimeoutRef.current = window.setTimeout(() => {
      isInteractingRef.current = false
      interactionTimeoutRef.current = null
    }, 1000)
  }

  useEffect(() => {
    const updateSizes = () => {
      const viewport = viewportRef.current
      if (!viewport) return

      const width = viewport.clientWidth
      setViewportWidth(width)
      setVisibleCount(getVisibleCount(width))
    }

    updateSizes()
    window.addEventListener('resize', updateSizes)
    return () => window.removeEventListener('resize', updateSizes)
  }, [])

  useLayoutEffect(() => {
    if (!sliderRef.current) return
    const firstChild = sliderRef.current.children[0] as HTMLElement | undefined
    if (firstChild) {
      const measuredWidth = firstChild.clientWidth
      if (measuredWidth > 0 && measuredWidth !== cardWidth) {
        setCardWidth(measuredWidth)
      }
    }
  }, [carouselItems.length, visibleCount, viewportWidth, cardWidth])

  useEffect(() => {
    if (!isLooping) {
      setActiveIndex(0)
      return
    }

    setActiveIndex(cloneCount)
  }, [cloneCount, isLooping, itemCount])

  useEffect(() => {
    if (!transitionEnabled) return

    const timer = window.setTimeout(() => setTransitionEnabled(true), 40)
    return () => window.clearTimeout(timer)
  }, [transitionEnabled])

  useEffect(() => {
    if (!isLooping || cardWidth <= 0) return

    const loopEnd = cloneCount + itemCount
    const intervalId = window.setInterval(() => {
      if (isInteractingRef.current) return
      setActiveIndex((currentIndex) => (currentIndex >= loopEnd ? cloneCount : currentIndex + 1))
    }, autoDelay)

    return () => {
      window.clearInterval(intervalId)
      clearInteractionTimeout()
    }
  }, [autoDelay, cardWidth, isLooping, cloneCount, itemCount])

  const handleTransitionEnd = () => {
    if (!isLooping) return

    const loopStart = cloneCount
    const loopEnd = cloneCount + itemCount

    if (activeIndex >= loopEnd) {
      setTransitionEnabled(false)
      setActiveIndex(loopStart)
    }

    if (activeIndex < loopStart) {
      setTransitionEnabled(false)
      setActiveIndex(loopEnd - 1)
    }
  }

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    pointerDownRef.current = true
    isInteractingRef.current = true
    pointerStartXRef.current = event.clientX
    setDragOffset(0)
    event.currentTarget.setPointerCapture(event.pointerId)
  }

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!pointerDownRef.current) return
    event.preventDefault()
    setDragOffset(event.clientX - pointerStartXRef.current)
  }

  const handlePointerUpOrCancel = () => {
    const totalCards = carouselItems.length
    const threshold = cardWidth / 4
    let nextIndex = activeIndex

    if (dragOffset < -threshold) nextIndex = activeIndex + 1
    if (dragOffset > threshold) nextIndex = activeIndex - 1

    if (isLooping) {
      const loopStart = cloneCount
      const loopEnd = cloneCount + itemCount - 1
      if (nextIndex < loopStart) nextIndex = loopEnd
      if (nextIndex > loopEnd) nextIndex = loopStart
    } else {
      nextIndex = Math.min(Math.max(0, nextIndex), Math.max(0, totalCards - visibleCount))
    }

    pointerDownRef.current = false
    setDragOffset(0)
    setActiveIndex(nextIndex)
    pauseInteraction()
  }

  const handleWheel = (event: React.WheelEvent<HTMLDivElement>) => {
    event.preventDefault()
    pauseInteraction()

    const direction = event.deltaY > 0 ? 1 : -1
    let nextIndex = activeIndex + direction

    if (isLooping) {
      const loopStart = cloneCount
      const loopEnd = cloneCount + itemCount - 1
      if (nextIndex < loopStart) nextIndex = loopEnd
      if (nextIndex > loopEnd) nextIndex = loopStart
    } else {
      const totalCards = carouselItems.length
      nextIndex = Math.min(Math.max(0, nextIndex), Math.max(0, totalCards - visibleCount))
    }

    setActiveIndex(nextIndex)
  }

  const stepDistance = cardWidth + gap
  const visibleWidth = viewportWidth || cardWidth
  const totalVisibleWidth = visibleCount * cardWidth + gap * (visibleCount - 1)
  const centeringOffset = Math.max(0, (visibleWidth - totalVisibleWidth) / 2)
  const displayOffset = -activeIndex * stepDistance + dragOffset + centeringOffset

  return (
    <div
      ref={viewportRef}
      className={`auto-carousel overflow-hidden px-4 py-3 no-scrollbar ${className}`}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUpOrCancel}
      onPointerCancel={handlePointerUpOrCancel}
      onPointerLeave={handlePointerUpOrCancel}
      onWheel={handleWheel}
      style={{ touchAction: 'pan-y' }}
    >
      <div
        ref={sliderRef}
        className="auto-carousel-inner flex items-stretch justify-start gap-6 px-1 pb-3 select-none no-scrollbar"
        style={{
          transform: `translateX(${displayOffset}px)`,
          transition: !transitionEnabled || pointerDownRef.current ? 'none' : 'transform 0.65s cubic-bezier(0.22, 1, 0.36, 1)',
          willChange: 'transform'
        }}
        onTransitionEnd={handleTransitionEnd}
      >
        {carouselItems.map((child, index) => (
          <div
            key={index}
            className="shrink-0 basis-full max-w-full px-2 pr-6 md:basis-[calc((100%-1.5rem)/2)] md:max-w-[calc((100%-1.5rem)/2)] lg:basis-[calc((100%-2.5rem)/3)] lg:max-w-[calc((100%-2.5rem)/3)] h-full snap-start"
          >
            {child}
          </div>
        ))}
      </div>
    </div>
  )
}
