const priorities = ["High", "Medium", "Low"];
const categories = [
  "Endorsement Not Received This Month",
  "Policy Pending Review",
  "Premium Payment Due",
  "Document Verification Required",
  "Claim Processing Delay",
  "Address Proof Pending",
  "New Policy Setup",
  "Premium Adjustment Needed",
  "Claim Investigation",
  "Renewal Follow-Up",
];

function getRandomItem(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

export const tableData = Array.from({ length: 100 }, (_, i) => ({
  client: `Client ${i + 1}`,
  category: getRandomItem(categories) + ` #${i + 1}`,
  lives: i + 1,
  premium: `₹${(Math.random() * 10).toFixed(1)}L`,
  tat: Math.floor(Math.random() * 10) + 1,
  priority: getRandomItem(priorities),
}));
