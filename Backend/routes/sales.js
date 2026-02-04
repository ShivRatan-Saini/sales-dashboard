const express = require("express");
const router = express.Router();

const data = require("../data/sales.json");
const { aggregateDashboardData } = require("../utils/aggregate");

router.get("/", (req, res) => {
  let { state, from, to } = req.query;

  // ✅ If state is not provided → pick first state
  if (!state && data.length > 0) {
    state = data[0].State;
  }
  const availableStates = [...new Set(data.map(item => item.State))].sort();
  let filtered = [...data];

  // Filter by state (always applied)
  filtered = filtered.filter(
    item => item.State.toLowerCase() === state.toLowerCase()
  );

  // Optional date filters
  if (from) {
    filtered = filtered.filter(
      item => new Date(item["Order Date"]) >= new Date(from)
    );
  }

  if (to) {
    filtered = filtered.filter(
      item => new Date(item["Order Date"]) <= new Date(to)
    );
  }

  res.json({
    selectedState: state,
    availableStates,
    ...aggregateDashboardData(filtered)
  });
});

module.exports = router;
