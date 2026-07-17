import ListItem from "./ListItem.jsx";

export default function List() {
    const listItems = [
        {
            'num': '01',
            'title': "Track company-wide progress",
            'desc': `See how your day-to-day tasks fit into the wider vision. Go from 
                    tracking progress at the milestone level all the way done to the 
                    smallest of details. Never lose sight of the bigger picture again.`
        },
        {
            num: '02',
            title: "Advanced built-in reports",
            desc: `Set internal delivery estimates and track progress toward company 
                    goals. Our customisable dashboard helps you build out the reports 
                    you need to keep key stakeholders informed.`
        },
        {
            num: '03',
            title: "Everything you need in one place",
            desc: `Stop jumping from one service to another to communicate, store files,
                    track tasks and share documents.Manage offers an all -in -one team 
                    productivity solution.`
        }
    ]

    return (
        <ul className="pl-3 lg:w-[95%]">
            { listItems.map((item) =>{
                return <ListItem num={item.num} title={item.title} desc={item.desc} key={item.num}/>
            })}
        </ul>
    )
}