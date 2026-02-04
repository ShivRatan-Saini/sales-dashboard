const SummaryCard=({title,value,icon})=>{
    return (
        <div className="bg-white dark:bg-gray-700 p-4 w-64 flex items-center gap-4">
            <div className="p-2 rounded-full">
                <img src={icon} alt="icon" className="w-12 h-12 bg-opacity-100"/>
            </div>
            <div>
                <div className="text-sm font-semibold text-gray-600 dark:text-white">{title}</div>
                <div className="text-xl font-bold text-gray-900 dark:text-white">$ {value}</div>
            </div>
        </div>
    )
}

export default SummaryCard;