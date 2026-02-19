export const sampleProperties = [
  {
    id: 1,
    name: 'Skyline Residency',
    location: 'Hyderabad - Gachibowli',
    price: 8500000,
    predicted_value: 9200000,
    risk_score: 42,
    roi: 8.5,
    legal_status: 'Safe',
    sqft: 1850,
    bedrooms: 3,
    bathrooms: 2,
    year_built: 2021,
    type: 'Apartment',
  },
  {
    id: 2,
    name: 'Green Valley Villas',
    location: 'Bangalore - Whitefield',
    price: 12500000,
    predicted_value: 14100000,
    risk_score: 28,
    roi: 11.2,
    legal_status: 'Safe',
    sqft: 2400,
    bedrooms: 4,
    bathrooms: 3,
    year_built: 2020,
    type: 'Villa',
  },
  {
    id: 3,
    name: 'Metro Heights',
    location: 'Mumbai - Andheri West',
    price: 18500000,
    predicted_value: 19800000,
    risk_score: 55,
    roi: 6.8,
    legal_status: 'Moderate',
    sqft: 1200,
    bedrooms: 2,
    bathrooms: 2,
    year_built: 2019,
    type: 'Apartment',
  },
  {
    id: 4,
    name: 'Sunrise Apartments',
    location: 'Pune - Hinjewadi',
    price: 6200000,
    predicted_value: 7100000,
    risk_score: 35,
    roi: 9.8,
    legal_status: 'Safe',
    sqft: 1100,
    bedrooms: 2,
    bathrooms: 1,
    year_built: 2022,
    type: 'Apartment',
  },
  {
    id: 5,
    name: 'Lakeview Enclave',
    location: 'Hyderabad - Kukatpally',
    price: 7800000,
    predicted_value: 8500000,
    risk_score: 48,
    roi: 7.2,
    legal_status: 'Moderate',
    sqft: 1650,
    bedrooms: 3,
    bathrooms: 2,
    year_built: 2018,
    type: 'Apartment',
  },
  {
    id: 6,
    name: 'Royal Orchid Residences',
    location: 'Chennai - OMR',
    price: 9500000,
    predicted_value: 10800000,
    risk_score: 22,
    roi: 10.5,
    legal_status: 'Safe',
    sqft: 2000,
    bedrooms: 3,
    bathrooms: 3,
    year_built: 2023,
    type: 'Villa',
  },
  {
    id: 7,
    name: 'Heritage Park',
    location: 'Delhi - Dwarka',
    price: 15000000,
    predicted_value: 15900000,
    risk_score: 67,
    roi: 5.4,
    legal_status: 'High Risk',
    sqft: 1800,
    bedrooms: 3,
    bathrooms: 2,
    year_built: 2015,
    type: 'Apartment',
  },
  {
    id: 8,
    name: 'Palm Grove Towers',
    location: 'Bangalore - Electronic City',
    price: 5500000,
    predicted_value: 6400000,
    risk_score: 31,
    roi: 12.1,
    legal_status: 'Safe',
    sqft: 950,
    bedrooms: 2,
    bathrooms: 1,
    year_built: 2021,
    type: 'Apartment',
  },
  {
    id: 9,
    name: 'Zenith Square',
    location: 'Mumbai - Powai',
    price: 22000000,
    predicted_value: 24500000,
    risk_score: 44,
    roi: 7.8,
    legal_status: 'Moderate',
    sqft: 1500,
    bedrooms: 3,
    bathrooms: 2,
    year_built: 2020,
    type: 'Penthouse',
  },
  {
    id: 10,
    name: 'Emerald Bay',
    location: 'Goa - Panjim',
    price: 13500000,
    predicted_value: 16200000,
    risk_score: 38,
    roi: 14.2,
    legal_status: 'Safe',
    sqft: 2800,
    bedrooms: 4,
    bathrooms: 4,
    year_built: 2022,
    type: 'Villa',
  },
];

export const monthlyTrends = [
  { month: 'Mar', avgPrice: 7200, appreciation: 3.2 },
  { month: 'Apr', avgPrice: 7350, appreciation: 3.5 },
  { month: 'May', avgPrice: 7500, appreciation: 3.8 },
  { month: 'Jun', avgPrice: 7420, appreciation: 3.1 },
  { month: 'Jul', avgPrice: 7680, appreciation: 4.2 },
  { month: 'Aug', avgPrice: 7800, appreciation: 4.5 },
  { month: 'Sep', avgPrice: 7950, appreciation: 4.8 },
  { month: 'Oct', avgPrice: 8100, appreciation: 5.1 },
  { month: 'Nov', avgPrice: 8050, appreciation: 4.9 },
  { month: 'Dec', avgPrice: 8250, appreciation: 5.4 },
  { month: 'Jan', avgPrice: 8400, appreciation: 5.8 },
  { month: 'Feb', avgPrice: 8600, appreciation: 6.2 },
];

export const areaWisePrices = [
  { area: 'Gachibowli', avgPrice: 8500 },
  { area: 'Whitefield', avgPrice: 9200 },
  { area: 'Andheri W', avgPrice: 18500 },
  { area: 'Hinjewadi', avgPrice: 6200 },
  { area: 'OMR', avgPrice: 7800 },
  { area: 'Powai', avgPrice: 16000 },
  { area: 'Dwarka', avgPrice: 11500 },
  { area: 'E-City', avgPrice: 5500 },
];

export const sampleLeads = [
  { id: 1, name: 'Rajesh Kumar', budget: 8500000, location: 'Hyderabad', loanRequired: true, income: '15-25L', score: 87, type: 'Hot Buyer', agent: 'Priya S.', date: '2026-02-18' },
  { id: 2, name: 'Sneha Patel', budget: 12000000, location: 'Bangalore', loanRequired: false, income: '25-50L', score: 92, type: 'Hot Buyer', agent: 'Amit R.', date: '2026-02-17' },
  { id: 3, name: 'Arjun Reddy', budget: 5500000, location: 'Pune', loanRequired: true, income: '10-15L', score: 64, type: 'Warm', agent: 'Meera K.', date: '2026-02-16' },
  { id: 4, name: 'Divya Sharma', budget: 15000000, location: 'Mumbai', loanRequired: true, income: '25-50L', score: 78, type: 'Hot Buyer', agent: 'Rahul D.', date: '2026-02-15' },
  { id: 5, name: 'Karthik N.', budget: 4500000, location: 'Chennai', loanRequired: true, income: '8-10L', score: 41, type: 'Low Intent', agent: 'Priya S.', date: '2026-02-14' },
  { id: 6, name: 'Ananya Iyer', budget: 9000000, location: 'Bangalore', loanRequired: false, income: '15-25L', score: 73, type: 'Warm', agent: 'Amit R.', date: '2026-02-13' },
];

export const formatCurrency = (val) => {
  if (val >= 10000000) return `₹${(val / 10000000).toFixed(1)} Cr`;
  if (val >= 100000) return `₹${(val / 100000).toFixed(1)} L`;
  return `₹${val.toLocaleString('en-IN')}`;
};

export const getRiskColor = (score) => {
  if (score <= 35) return 'text-emerald-500';
  if (score <= 60) return 'text-amber-500';
  return 'text-red-500';
};

export const getRiskBg = (score) => {
  if (score <= 35) return 'bg-emerald-500';
  if (score <= 60) return 'bg-amber-500';
  return 'bg-red-500';
};

export const getStatusBadge = (status) => {
  if (status === 'Safe') return 'badge-safe';
  if (status === 'Moderate') return 'badge-moderate';
  return 'badge-high-risk';
};
