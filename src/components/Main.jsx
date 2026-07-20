import illustration from '../assets/images/illustration-intro.svg'
import Carousel from './Carousel.jsx'
import CtaBtn from './CtaBtn.jsx'
import List from './List.jsx'


export default function Main(){
    return(
        <main className='mt-10'>
            <section className='relative container mx-auto max-w-6xl flex flex-col justify-between items-center px-3 mb-15 md:flex-row-reverse'>
                <div>
                    <img src={illustration} alt="illustration intro" />
                </div>
                <div className='text-center md:w-[45%] md:text-start'>
                    <h1 className='text-3xl tracking-wide leading-tight font-bold mb-3 md:text-4xl lg:text-5xl'>
                        Bring everyone together to 
                        build better products.
                    </h1>
                    <p className='my-8 text-gray-500 font-normal lg:w-[70%]'>
                        Manage makes it simple for software teams to plan day-to-day 
                        tasks while keeping the larger team goals in view.
                    </p>
                    <CtaBtn />
                </div>
            </section>
            <section className='container mx-auto max-w-6xl flex flex-col justify-between md:flex-row'>
                <div className='mb-5 text-center md:text-start px-3'>
                    <h2 className='font-bold text-3xl tracking-wide mb-5 lg:5xl'>What's different about Manage?</h2>
                    <p className=' md:w-[65%] lg:w-[70%] text-gray-500'>
                        Manage provides all the functionality your team needs, without 
                        the complexity. Our software is tailor-made for modern digital 
                        product teams. 
                    </p>
                </div>
                <List />
            </section>
            <section className='flex flex-col items-center justify-center'>
                <h2 className='text-3xl lg:5xl tracking-wide font-bold'>What they've said</h2>
                <Carousel />
                <CtaBtn />
            </section>
            <section className="bg-primary-orange bg-[url('/src/assets/images/bg-simplify-section-desktop.svg')] bg-center bg-cover bg-no-repeat py-20 px-8 flex flex-col justify-around items-center gap-5 mt-8 max-md:bg-[url('/src/assets/images/bg-simplify-section-mobile.svg')] max-md:bg-left max-md:bg-[length:auto_100%] md:flex-row">
                <h2 className='text-white text-[2.2rem] font-semibold leading-tight text-center md:text-4xl md:w-[40%] md:text-start'>Simplify how your team works today.</h2>
                <button className={`rounded-4xl text-primary-orange bg-white py-3 px-6 shadow-lg cursor-pointer font-medium hover:text-neutral-orange-100 duration-300 transition-colors`}>
                    Get Started
                </button>
            </section>
        </main>
    )
}
