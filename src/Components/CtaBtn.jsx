export default function CtaBtn({className = ""}){
    return (
        <button className={`rounded-4xl text-white bg-primary-orange py-3 px-6 shadow-md cursor-pointer font-medium ${className}`}>
        Get Started
      </button>
    )
}