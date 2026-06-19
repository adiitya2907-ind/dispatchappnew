export const roles = [
'Super Admin',
'National WH Manager',
'State WH Manager',
'District WH Manager',
'Block WH Manager',
'Auditor',
'Vendor'];


export const users = [
{
  id: 'U001',
  name: 'Arjun Mehta',
  empId: 'EMP-1001',
  role: 'Super Admin',
  warehouse: 'All',
  mobile: '+91 9876543210',
  email: 'arjun.m@dms.gov.in',
  status: 'Active'
},
{
  id: 'U002',
  name: 'Priya Sharma',
  empId: 'EMP-1002',
  role: 'National WH Manager',
  warehouse: 'Delhi National Hub',
  mobile: '+91 9876543211',
  email: 'priya.s@dms.gov.in',
  status: 'Active'
},
{
  id: 'U003',
  name: 'Rahul Verma',
  empId: 'EMP-1003',
  role: 'State WH Manager',
  warehouse: 'Lucknow State Hub',
  mobile: '+91 9876543212',
  email: 'rahul.v@dms.gov.in',
  status: 'Active'
},
{
  id: 'U004',
  name: 'Anita Desai',
  empId: 'EMP-1004',
  role: 'District WH Manager',
  warehouse: 'Kanpur District Hub',
  mobile: '+91 9876543213',
  email: 'anita.d@dms.gov.in',
  status: 'Active'
}];


export const warehouses = [
{
  id: 'WH-NAT-01',
  name: 'Delhi National Hub',
  type: 'National',
  state: 'Delhi',
  city: 'New Delhi',
  capacity: 500000,
  status: 'Active'
},
{
  id: 'WH-UP-01',
  name: 'Lucknow State Hub',
  type: 'State',
  state: 'UP',
  city: 'Lucknow',
  capacity: 200000,
  status: 'Active'
},
{
  id: 'WH-UP-02',
  name: 'Noida State Hub',
  type: 'State',
  state: 'UP',
  city: 'Noida',
  capacity: 150000,
  status: 'Active'
},
{
  id: 'WH-UP-03',
  name: 'Agra District Hub',
  type: 'District',
  state: 'UP',
  city: 'Agra',
  capacity: 50000,
  status: 'Active'
},
{
  id: 'WH-UP-04',
  name: 'Kanpur District Hub',
  type: 'District',
  state: 'UP',
  city: 'Kanpur',
  capacity: 75000,
  status: 'Active'
},
{
  id: 'WH-MH-01',
  name: 'Mumbai State Hub',
  type: 'State',
  state: 'MH',
  city: 'Mumbai',
  capacity: 250000,
  status: 'Active'
},
{
  id: 'WH-MH-02',
  name: 'Pune District Hub',
  type: 'District',
  state: 'MH',
  city: 'Pune',
  capacity: 100000,
  status: 'Active'
},
{
  id: 'WH-GJ-01',
  name: 'Ahmedabad State Hub',
  type: 'State',
  state: 'GJ',
  city: 'Ahmedabad',
  capacity: 180000,
  status: 'Active'
},
{
  id: 'WH-KA-01',
  name: 'Bengaluru State Hub',
  type: 'State',
  state: 'KA',
  city: 'Bengaluru',
  capacity: 220000,
  status: 'Active'
},
{
  id: 'WH-TN-01',
  name: 'Chennai State Hub',
  type: 'State',
  state: 'TN',
  city: 'Chennai',
  capacity: 190000,
  status: 'Active'
}];


export const items = [
{
  id: 'ITM-1001',
  code: 'IT-LAP-01',
  name: 'ThinkPad T14 Gen 3',
  category: 'IT Equipment',
  subCategory: 'Laptops',
  uom: 'Nos',
  weight: 1.5,
  minStock: 50,
  stock: 1240
},
{
  id: 'ITM-1002',
  code: 'IT-TAB-01',
  name: 'Samsung Galaxy Tab A8',
  category: 'IT Equipment',
  subCategory: 'Tablets',
  uom: 'Nos',
  weight: 0.5,
  minStock: 100,
  stock: 3500
},
{
  id: 'ITM-1003',
  code: 'PR-KEY-01',
  name: 'Logitech K120 Keyboard',
  category: 'Peripherals',
  subCategory: 'Keyboards',
  uom: 'Nos',
  weight: 0.6,
  minStock: 200,
  stock: 5000
},
{
  id: 'ITM-1004',
  code: 'PR-MOU-01',
  name: 'Logitech B100 Mouse',
  category: 'Peripherals',
  subCategory: 'Mice',
  uom: 'Nos',
  weight: 0.2,
  minStock: 200,
  stock: 4800
},
{
  id: 'ITM-1005',
  code: 'CN-TON-01',
  name: 'HP 88A Toner Cartridge',
  category: 'Consumables',
  subCategory: 'Toner',
  uom: 'Nos',
  weight: 0.8,
  minStock: 150,
  stock: 850
},
{
  id: 'ITM-1006',
  code: 'IT-RTR-01',
  name: 'Cisco ISR 4321 Router',
  category: 'IT Equipment',
  subCategory: 'Routers',
  uom: 'Nos',
  weight: 4.5,
  minStock: 20,
  stock: 115
}];


export const shipments = [
{
  id: 'SHP-2025-00101',
  dispatchId: 'DSP-2025-00101',
  source: 'Delhi National Hub',
  destination: 'Lucknow State Hub',
  status: 'In Transit',
  items: 450,
  weight: 675,
  date: '2025-10-12',
  eta: '2025-10-14'
},
{
  id: 'SHP-2025-00102',
  dispatchId: 'DSP-2025-00102',
  source: 'Mumbai State Hub',
  destination: 'Pune District Hub',
  status: 'Received',
  items: 120,
  weight: 180,
  date: '2025-10-10',
  eta: '2025-10-11'
},
{
  id: 'SHP-2025-00103',
  dispatchId: 'DSP-2025-00103',
  source: 'Bengaluru State Hub',
  destination: 'Mysuru District Hub',
  status: 'Dispatched',
  items: 300,
  weight: 450,
  date: '2025-10-13',
  eta: '2025-10-14'
},
{
  id: 'SHP-2025-00104',
  dispatchId: 'DSP-2025-00104',
  source: 'Lucknow State Hub',
  destination: 'Kanpur District Hub',
  status: 'Packed',
  items: 50,
  weight: 75,
  date: '2025-10-13',
  eta: '2025-10-13'
},
{
  id: 'SHP-2025-00105',
  dispatchId: 'DSP-2025-00105',
  source: 'Delhi National Hub',
  destination: 'Ahmedabad State Hub',
  status: 'Created',
  items: 800,
  weight: 1200,
  date: '2025-10-14',
  eta: '2025-10-16'
},
{
  id: 'SHP-2025-00106',
  dispatchId: 'DSP-2025-00106',
  source: 'Chennai State Hub',
  destination: 'Coimbatore District Hub',
  status: 'Closed',
  items: 200,
  weight: 300,
  date: '2025-10-05',
  eta: '2025-10-06'
}];


export const activityFeed = [
{
  id: 1,
  type: 'dispatch',
  title: 'Dispatch Created',
  desc: 'DSP-2025-00105 created for Ahmedabad State Hub',
  warehouse: 'Delhi National Hub',
  time: '10 mins ago',
  user: 'Arjun Mehta'
},
{
  id: 2,
  type: 'receive',
  title: 'Shipment Received',
  desc: 'SHP-2025-00102 received in full',
  warehouse: 'Pune District Hub',
  time: '1 hour ago',
  user: 'System'
},
{
  id: 3,
  type: 'alert',
  title: 'Low Stock Alert',
  desc: 'Cisco ISR 4321 Router below minimum level',
  warehouse: 'Lucknow State Hub',
  time: '3 hours ago',
  user: 'System'
},
{
  id: 4,
  type: 'return',
  title: 'Return Initiated',
  desc: '5x ThinkPad T14 Gen 3 marked as damaged',
  warehouse: 'Kanpur District Hub',
  time: '5 hours ago',
  user: 'Anita Desai'
},
{
  id: 5,
  type: 'login',
  title: 'User Login',
  desc: 'Priya Sharma logged in',
  warehouse: 'Delhi National Hub',
  time: '6 hours ago',
  user: 'Priya Sharma'
}];


export const alerts = [
{
  id: 1,
  type: 'warning',
  title: 'Low Stock: Cisco ISR 4321 Router',
  desc: 'Lucknow State Hub (Current: 15, Min: 20)'
},
{
  id: 2,
  type: 'error',
  title: 'Overdue Shipment: SHP-2025-00098',
  desc: 'Delayed by 24 hours. Route: Delhi -> Guwahati'
},
{
  id: 3,
  type: 'info',
  title: 'Pending Acknowledgement',
  desc: 'SHP-2025-00095 delivered 48 hrs ago, pending GRN at Agra.'
}];