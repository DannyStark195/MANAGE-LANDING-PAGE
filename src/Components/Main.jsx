import illustration from '../assets/images/illustration-intro.svg'
import CtaBtn from './CtaBtn.jsx'
import List from './List.jsx'
export default function Main(){
    return(
        <main className='my-10'>
            <section className='flex flex-col justify-between items-center md:flex-row-reverse'>
                <div>
                    <img src={illustration} alt="illustration intro" />
                </div>
                <div className='text-center md:w-[45%] md:text-start px-3'>
                    <h1 className='text-3xl tracking-wide leading-tight font-bold mb-3 md:text-4xl lg:text-5xl'>
                        Bring everyone together to 
                        build better products.
                    </h1>
                    <p className='mb-4 text-gray-400 font-normal lg:w-[65%]'>
                        Manage makes it simple for software teams to plan day-to-day 
                        tasks while keeping the larger team goals in view.
                    </p>
                    <CtaBtn />
                </div>
            </section>
            <section>
                <div>
                    <h2>What's different about Manage?</h2>
                    <p></p>
                </div>
                <List />

            </section>
        </main>
    )
}