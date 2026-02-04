import DatePicker from "../common/DatePicker"
import Select from "../common/Select"

const DashboardFilter=({states,onChange,selectedState})=>{
    return (
        <div className="flex items-center justify-between">
          <div className="text-semibold text-xl font-semibold dark:text-white">Sales Overview</div>         
          <div className="flex items-center gap-2">  
            <Select value={selectedState} options={states} onChange={(value)=>onChange("state",value)} />
            <DatePicker onChange={(value)=>onChange("fromDate",value)} label="From Date" />
            <DatePicker onChange={(value)=>onChange("toDate",value)} label="To Date" />
        </div>
        </div>
                
    )
}

export default DashboardFilter