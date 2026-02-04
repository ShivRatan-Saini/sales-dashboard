const ProductTable = ({ height = 400, title, data = [] }) => {
  // Safety check
  if (!Array.isArray(data) || data.length === 0) {
    return (
      <div className="bg-white dark:bg-gray-700 p-6 rounded-lg">
        {title && <h3 className="font-semibold text-lg mb-4">{title}</h3>}
        <p className="text-gray-500 mt-4">No data available</p>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-gray-700 p-2 rounded-lg shadow">
      {title && <label className="font-semibold dark:text-white">{title}</label>}
      
      {/* Header */}
      <div className="flex justify-between text-gray-700 dark:text-gray-300 text-sm font-semibold mb-1 px-3 border-b border-gray-300">
        <span>Product Name</span>
        <span>Sales in $</span>
      </div>
      <div className="dark:bg-slate-700 " >
        {data.map((item, index) => (
          <div 
            key={index} 
            className="flex items-center justify-between bg-[#e6f4f7] pl-2 mb-1"
          >
            <div className="text-sm text-gray-800 dark:text-black flex-1 pr-4">
              {item.name}
            </div>
            <div className="bg-[#7ec9da] px-2 py-1 min-w-[100px] text-right">
              <span className="text-sm text-gray-800 font-semibold">
                ${Math.round(item.value).toLocaleString()}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductTable;