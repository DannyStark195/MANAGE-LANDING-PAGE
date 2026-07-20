export default function CtaBtn({className = "", content="Get Started"}){
    return (
        <button className={`rounded-4xl text-white bg-primary-orange py-3 px-6 shadow-lg cursor-pointer font-medium hover:bg-neutral-orange-100 transition-colors duration-300 ${className} lg:px-4 xl:px-7`}>
          {content}
        </button>
    )
}