function aggregateDashboardData(rows) {
  let totalSales = 0;
  let totalProfit = 0;
  let totalQuantity = 0;
  let weightedDiscountSum = 0;

//   const city =[];
  const salesByCity = {};
  const salesByProduct = {};
  const salesBySubCategory = {};
  const salesByCategory = {};
  const salesBySegment = {};

  rows.forEach(row => {
    const sales = row.Sales || 0;
    const profit = row.Profit || 0;
    const quantity = row.Quantity || 0;
    const discount = row.Discount || 0;

    totalSales += sales;
    totalProfit += profit;
    totalQuantity += quantity;
    weightedDiscountSum += sales * discount;

    salesByCity[row.City] = (salesByCity[row.City] || 0) + sales;
    salesByProduct[row["Product Name"]] =
      (salesByProduct[row["Product Name"]] || 0) + sales;
    salesBySubCategory[row["Sub-Category"]] =
      (salesBySubCategory[row["Sub-Category"]] || 0) + sales;
    salesByCategory[row.Category] =
      (salesByCategory[row.Category] || 0) + sales;
    salesBySegment[row.Segment] =
      (salesBySegment[row.Segment] || 0) + sales;
  });

  const discountPercentage =
    totalSales > 0 ? (weightedDiscountSum / totalSales) * 100 : 0;

  const toArray = obj =>
    Object.entries(obj)
      .map(([name, value]) => ({ name, value: +value.toFixed(2) }))
      .sort((a, b) => b.value - a.value);

  return {
    cards: {
      totalSales: +totalSales.toFixed(2),
      quantitySold: totalQuantity,
      discountPercentage: +discountPercentage.toFixed(2),
      totalProfit: +totalProfit.toFixed(2)
    },
    charts: {
      salesByCity: toArray(salesByCity).slice(0, 10),
      salesByProduct: toArray(salesByProduct).slice(0, 10),
      salesBySubCategory: toArray(salesBySubCategory).slice(0, 6),
      salesByCategory: toArray(salesByCategory),
      salesBySegment: toArray(salesBySegment)
    }
  };
}

module.exports = { aggregateDashboardData };
