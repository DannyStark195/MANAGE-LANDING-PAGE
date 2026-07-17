export default function TestimonialCard({ avatarImg, name, comment }) {
  return (
    <article className="relative flex w-72 shrink-0 snap-center flex-col items-center bg-neutral-gray-50 px-6 pb-8 pt-14 text-center sm:w-84 lg:w-128 lg:min-h-47.5 lg:px-8">
      <img
        src={avatarImg}
        alt=""
        className="absolute -top-9 h-18 w-18 rounded-full"
      />
      <h3 className="text-sm font-bold text-primary-blue">{name}</h3>
      <p className="mt-4 text-xs leading-6 text-gray-500 lg:text-sm lg:leading-6">{comment}</p>
    </article>
  )
}