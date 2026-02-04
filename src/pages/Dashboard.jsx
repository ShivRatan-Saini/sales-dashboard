import { useState ,useEffect } from "react";
import DashboardFilter from "../components/dashboard/DashboardFilter";
import SummaryCard from "../components/dashboard/SummaryCard";
import HorizontalBarChart from "../components/charts/HorizontalBarChart";
import ProductTable from "../components/charts/ProductTable";
import DonutPieChart from "../components/charts/DonutPieChart";
import { getSalesData } from "../services/salesService";
import rupeeIcon from "../assets/icons/rupeeIcon.png";
import cardIcon from "../assets/icons/cardIcon.png";
import discountIcon from "../assets/icons/discountIcon.png";
import totalProfitIcon from "../assets/icons/totalProfitIcon.png";



const Dashboard = () => {
  const [filters, setFilters] = useState([]);
  const [salesData, setSalesData] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getSalesData({
          state: filters.state,
          from: filters.fromDate,
          to: filters.toDate,
        });
        setSalesData(data);
      } catch (error) {
        console.error('Failed to fetch sales data:', error);
      }
    };

    fetchData();
  }, [filters.state, filters.fromDate, filters.toDate]);


  return (
    <div className="bg-zinc-300 w-full h-screen m-4 p-2 dark:bg-gray-900">
      <DashboardFilter states={salesData?.availableStates||[]} selectedState={salesData?.selectedState||null} onChange={(key, value) => setFilters({ ...filters, [key]: value })} />
      <div className="flex justify-between mt-4">
        <SummaryCard 
          icon={rupeeIcon}
          title={"Total Sales"} 
          value={salesData?.cards?.totalSales || 0}
        />
        <SummaryCard 
          title="Quantity Sold" 
          value={salesData?.cards?.quantitySold || 0}  
          icon={cardIcon} 
        />

        <SummaryCard 
          title="Discount %" 
          value={salesData?.cards?.discountPercentage || 0}  
          icon={discountIcon}
        />
        <SummaryCard 
          title="Total Profit" 
          value={salesData?.cards?.totalProfit || 0} 
          icon={totalProfitIcon} 
        />
      </div>   
      <div className="grid grid-cols-2 gap-4 mt-4 ">
        <HorizontalBarChart 
          height={350} 
          title="Sales by City"
          data={salesData?.charts?.salesByCity || []}
        />
        <ProductTable 
          height={280}
          title="Sales by Product"
          data={salesData?.charts?.salesByProduct || []}
        />
      </div>
      
      <div className="grid grid-cols-3 gap-8 mt-4 mb-4 py-4">
        <div className="h-full">
          <DonutPieChart 
            height={195}
            title="Sales By Category"
            data={salesData?.charts?.salesByCategory || []}
          />
        </div>
        <div className="h-full">
          <ProductTable 
            height={260}
            title="Sales by Sub Category"
            data={salesData?.charts?.salesBySubCategory || []}
          />
        </div>
        <div className="h-full">
          <DonutPieChart 
            height={195}
            title="Sales by Segment"
            data={salesData?.charts?.salesBySegment || []}
          />
        </div>
      </div>
    </div>
  );
}

export default Dashboard;