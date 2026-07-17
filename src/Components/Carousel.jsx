import { useEffect, useRef, useState } from 'react'
import TestimonialCard from './TestimonialCard.jsx'
import aliAvatar from '../assets/images/avatar-ali.png'
import anishaAvatar from '../assets/images/avatar-anisha.png'
import richardAvatar from '../assets/images/avatar-richard.png'
import shanaiAvatar from '../assets/images/avatar-shanai.png'

const testimonials = [
  {
    avatarImg: anishaAvatar,
    name: 'Anisha Li',
    comment:
      "Manage has supercharged our team's workflow. The ability to maintain visibility on larger milestones at all times keeps everyone motivated.",
  },
  {
    avatarImg: aliAvatar,
    name: 'Ali Bravo',
    comment:
      'We have been able to cancel so many other subscriptions since using Manage. There is no more cross-channel confusion and everyone is much more focused.',
  },
  {
    avatarImg: richardAvatar,
    name: 'Richard Watts',
    comment:
      "Manage allows us to provide structure and process. It keeps us organized and focused. I can't stop recommending them to everyone I talk to!",
  },
  {
    avatarImg: shanaiAvatar,
    name: 'Shanai Gough',
    comment:
      'Their software allows us to track, manage and collaborate on our projects from anywhere. It keeps the whole team in-sync without being intrusive.',
  },
]

export default function Carousel() {
  const trackRef = useRef(null)
  const [activeIndex, setActiveIndex] = useState(1)

  const moveToTestimonial = (index, behavior = 'smooth') => {
    const track = trackRef.current
    const card = track?.children[index]

    if (!track || !card) return

    track.scrollTo({
      left: card.offsetLeft - (track.clientWidth - card.clientWidth) / 2,
      behavior,
    })
    setActiveIndex(index)
  }

  useEffect(() => {
    const frame = requestAnimationFrame(() => moveToTestimonial(1, 'auto'))
    return () => cancelAnimationFrame(frame)
  }, [])

  const updateActiveDot = () => {
    const track = trackRef.current
    if (!track) return

    const center = track.scrollLeft + track.clientWidth / 2
    let closestIndex = 0
    let closestDistance = Infinity

    Array.from(track.children).forEach((card, index) => {
      const cardCenter = card.offsetLeft + card.clientWidth / 2
      const distance = Math.abs(center - cardCenter)

      if (distance < closestDistance) {
        closestDistance = distance
        closestIndex = index
      }
    })

    setActiveIndex(closestIndex)
  }

  return (
    <div className="w-full my-8">
      <div
        ref={trackRef}
        aria-label="Customer testimonials"
        className="testimonial-track flex snap-x snap-mandatory gap-6 overflow-x-auto px-[calc(50%-9rem)] pb-3 pt-10 sm:px-[calc(50%-10.5rem)] sm:pt-12 lg:gap-7 lg:px-[calc(50%-16rem)]"
        onScroll={updateActiveDot}
      >
        {testimonials.map((testimonial) => (
          <TestimonialCard key={testimonial.name} {...testimonial} />
        ))}
      </div>

      <div className="mt-2 flex justify-center gap-1.5 lg:hidden" aria-label="Testimonial navigation">
        {testimonials.map((testimonial, index) => (
          <button
            key={testimonial.name}
            type="button"
            aria-label={`Show testimonial from ${testimonial.name}`}
            aria-current={activeIndex === index ? 'true' : undefined}
            className={`h-2 w-2 rounded-full border border-primary-orange transition-colors ${
              activeIndex === index ? 'bg-primary-orange' : 'bg-white'
            }`}
            onClick={() => moveToTestimonial(index)}
          />
        ))}
      </div>
    </div>
  )
}
