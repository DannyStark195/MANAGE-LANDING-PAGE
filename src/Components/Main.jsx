import illustration from '../assets/images/illustration-intro.svg'
import CtaBtn from './CtaBtn.jsx'
import List from './List.jsx'
export default function Main(){
    return(
        <main className='my-10'>
            <section className='flex flex-col justify-between items-center px-3 mb-15 md:flex-row-reverse'>
                <div>
                    <img src={illustration} alt="illustration intro" />
                </div>
                <div className='text-center md:w-[45%] md:text-start'>
                    <h1 className='text-3xl tracking-wide leading-tight font-bold mb-3 md:text-4xl lg:text-5xl'>
                        Bring everyone together to 
                        build better products.
                    </h1>
                    <p className='my-8 text-gray-400 font-normal lg:w-[70%]'>
                        Manage makes it simple for software teams to plan day-to-day 
                        tasks while keeping the larger team goals in view.
                    </p>
                    <CtaBtn />
                </div>
            </section>
            <section className='flex flex-col justify-between px-2 md:flex-row'>
                <div className='mb-5 text-center md:text-start'>
                    <h2 className='font-bold text-3xl mb-5 lg:5xl'>What's different about Manage?</h2>
                    <p className=' md:w-[65%] lg:w-[70%]'>
                        Manage provides all the functionality your team needs, without 
                        the complexity. Our software is tailor-made for modern digital 
                        product teams. 
                    </p>
                </div>
                <List />

            </section>
        </main>
    )
}