export default function ListItem({num, title, desc}){
    return (
        <li className="mb-10">
            <div className="flex items-center gap-5 bg-neutral-orange-50 mb-2 rounded-l-full lg:bg-white">
                <div className="px-6 py-[6px] rounded-4xl text-white bg-primary-orange self-start">{num}</div>
                <h3 className="font-bold text-md md:text-sm lg:text-lg">{title}</h3>
            </div>
                <p className="lg:ml-22 text-gray-500">{desc}</p>
        </li>
    )
}