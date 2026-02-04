const Select = ({value, options, onChange}) => {
    return (
        <div className="items-center">
            <label className="text-sm font-semibold dark:text-white">Select State</label>
            <div>
                <select 
                    value={value||''} 
                    onChange={(e) => onChange(e.target.value)} 
                    className="border border-gray-300 rounded dark:bg-gray-900 dark:text-white w-48"
                >
                    <option value={value} className="">{value||'select state'}</option>
                    {options?.map((option) => (
                        <option key={option} value={option}>{option}</option>
                    ))}
                </select>
            </div>
        </div>
    )
}

export default Select;