export default function CtaBtn({className = "", content="Get Started"}){
    return (
        <button className={`rounded-4xl text-white bg-primary-orange py-3 px-6 shadow-md cursor-pointer font-medium hover:bg-neutral-orange-50 transition-colors duration-300 ${className}`}>
          {content}
        </button>
    )
}