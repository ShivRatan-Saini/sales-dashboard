const DatePicker=({value,onChange,label})=>{
    return(
        <div >
           <label className="text-sm font-semibold dark:text-white" >{label}</label>        
            <div >
            <input 
                type="date"
                value={value}
                onChange={(e)=>onChange(e.target.value)}
                className=" border border-gray-300 rounded dark:bg-gray-900 dark:text-white"
            />
            </div>
        </div>
    )
}

export default DatePicker;