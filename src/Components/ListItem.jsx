export default function ListItem({num, title, desc}){
    return (
        <li>
            <div>{num}</div>
            <div>
                <h3>{title}</h3>
                <p>{desc}</p>
            </div>
        </li>
    )
}