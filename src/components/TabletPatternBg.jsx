import tabletPattern from '../assets/images/bg-tablet-pattern.svg'
export default function TabletPatternBg(){
    return (
        <div>
            <img
            className="pointer-events-none absolute -top-[7.5rem] -right-[20rem] w-[32rem] max-w-none select-none md:-top-[11.5rem] md:-right-[10.5rem] md:w-[51rem]"
            src={tabletPattern}
            alt=""
            aria-hidden="true"
          />
          <img
            className="pointer-events-none absolute top-[20rem] -right-[23.5rem] w-[32rem] max-w-none select-none md:top-[48rem] md:right-auto md:left-[-39rem] md:w-[51rem]"
            src={tabletPattern}
            alt=""
            aria-hidden="true"
          />
        </div>
    )
}
