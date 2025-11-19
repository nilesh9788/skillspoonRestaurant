// Franchise data model and types
export interface MenuItem {
  id: number
  name: string
  description: string
  price: number
  image: string
  category: string
  prepTime: string
  rating: number
  isVeg: boolean
  isPopular?: boolean
  allergens?: string[]
  calories?: number
}

export interface RestaurantInfo {
  name: string
  description: string
  address: string
  phone: string
  email: string
  website: string
  hours: Record<string, string>
  amenities: Array<{ name: string; icon: string }>
  specialties: string[]
  photos: string[]
  cuisineTypes: string[]
  priceRange: string
}

export interface Table {
  id: number
  tableNumber: number
  capacity: number
  status: "available" | "occupied" | "reserved" | "maintenance"
  currentGuests?: number
  assignedAt?: Date
  reservedUntil?: Date
}

export interface Franchise {
  id: string
  name: string
  address: string
  phone: string
  email: string
  city: string
  state: string
  zipCode: string
  managerId: string
  managerName: string
  managerEmail: string
  status: "active" | "inactive" | "pending"
  createdAt: Date
  updatedAt: Date
  tables: number
  cuisineType: string
  rating: number
  reviews: number
  openHours: string
  deliveryEnabled: boolean
  takeawayEnabled: boolean
  dineInEnabled: boolean
  menuItems: MenuItem[]
  restaurantInfo: RestaurantInfo
  tablesList: Table[]
}

export interface FranchiseManager {
  id: string
  name: string
  email: string
  phone: string
  franchiseIds: string[]
  role: "franchise-owner" | "franchise-manager"
  createdAt: Date
  status: "active" | "inactive"
}

export interface FranchiseAnalytics {
  franchiseId: string
  totalRevenue: number
  totalOrders: number
  averageOrderValue: number
  activeOrders: number
  completedOrders: number
  pendingOrders: number
  date: Date
}

// Mock franchise data
const createMenuItems = (): MenuItem[] => [
  {
    id: 1,
    name: "Chicken Biryani",
    description:
      "Aromatic basmati rice with tender chicken pieces, saffron, and traditional spices. Served with raita and shorba.",
    price: 299,
    image: "/chicken-biryani-rice.jpg",
    category: "biryani",
    prepTime: "25 mins",
    rating: 4.5,
    isVeg: false,
    isPopular: true,
    allergens: ["Dairy"],
    calories: 650,
  },
  {
    id: 2,
    name: "Paneer Tikka",
    description: "Grilled cottage cheese marinated in yogurt and aromatic spices, served with mint chutney.",
    price: 249,
    image: "/paneer-tikka-grilled.jpg",
    category: "starters",
    prepTime: "15 mins",
    rating: 4.3,
    isVeg: true,
    isPopular: true,
    allergens: ["Dairy"],
    calories: 320,
  },
  {
    id: 3,
    name: "Dal Makhani",
    description: "Creamy black lentils slow-cooked with butter, cream, and aromatic spices. A true Punjabi delicacy.",
    price: 199,
    image: "/dal-makhani-curry.jpg",
    category: "mains",
    prepTime: "20 mins",
    rating: 4.4,
    isVeg: true,
    allergens: ["Dairy"],
    calories: 280,
  },
  {
    id: 4,
    name: "Butter Naan",
    description: "Soft and fluffy Indian bread baked in tandoor and brushed with butter.",
    price: 49,
    image: "/butter-naan.png",
    category: "breads",
    prepTime: "10 mins",
    rating: 4.2,
    isVeg: true,
    allergens: ["Gluten", "Dairy"],
    calories: 150,
  },
  {
    id: 5,
    name: "Mango Lassi",
    description: "Refreshing yogurt drink blended with fresh mango pulp and a touch of cardamom.",
    price: 89,
    image: "/mango-lassi.png",
    category: "beverages",
    prepTime: "5 mins",
    rating: 4.6,
    isVeg: true,
    allergens: ["Dairy"],
    calories: 180,
  },
  {
    id: 6,
    name: "Gulab Jamun",
    description: "Soft milk dumplings fried to golden perfection and soaked in aromatic sugar syrup.",
    price: 99,
    image: "/gulab-jamun-dessert.png",
    category: "desserts",
    prepTime: "5 mins",
    rating: 4.3,
    isVeg: true,
    allergens: ["Dairy", "Gluten"],
    calories: 250,
  },
]

const createTables = (count: number): Table[] => {
  const tables: Table[] = []
  for (let i = 1; i <= count; i++) {
    tables.push({
      id: i,
      tableNumber: i,
      capacity: i <= 4 ? 2 : i <= 8 ? 4 : 6,
      status: i === 1 ? "occupied" : "available",
      currentGuests: i === 1 ? 2 : undefined,
      assignedAt: i === 1 ? new Date() : undefined,
    })
  }
  return tables
}

const createRestaurantInfo = (franchiseName: string, address: string): RestaurantInfo => ({
  name: franchiseName,
  description:
    "Experience authentic Indian flavors in a warm, welcoming atmosphere. Our chefs use traditional recipes passed down through generations, combined with the finest ingredients to create memorable dining experiences.",
  address,
  phone: "+91 98765 43210",
  email: "info@skillspoon.com",
  website: "www.skillspoon.com",
  hours: {
    monday: "11:00 AM - 11:00 PM",
    tuesday: "11:00 AM - 11:00 PM",
    wednesday: "11:00 AM - 11:00 PM",
    thursday: "11:00 AM - 11:00 PM",
    friday: "11:00 AM - 12:00 AM",
    saturday: "11:00 AM - 12:00 AM",
    sunday: "11:00 AM - 11:00 PM",
  },
  amenities: [
    { name: "Free WiFi", icon: "wifi" },
    { name: "Parking Available", icon: "car" },
    { name: "Card Payments", icon: "credit-card" },
    { name: "Family Friendly", icon: "users" },
  ],
  specialties: [
    "Authentic Biryani",
    "Tandoor Specialties",
    "Fresh Naan Bread",
    "Traditional Curries",
    "Vegetarian Options",
    "Dessert Selection",
  ],
  photos: [
    "/modern-restaurant-interior.png",
    "/indian-food-platter.jpg",
    "/restaurant-dining-area.png",
    "/chef-cooking.png",
  ],
  cuisineTypes: ["Indian", "North Indian", "Biryani", "Vegetarian"],
  priceRange: "₹₹",
})

export const mockFranchises: Franchise[] = [
  {
    id: "fr-001",
    name: "skillSpoon Restro - Downtown",
    address: "123 Food Street, Sector 18",
    phone: "+91 98765 43210",
    email: "downtown@skillspoon.com",
    city: "Noida",
    state: "UP",
    zipCode: "201301",
    managerId: "mgr-001",
    managerName: "Rajesh Kumar",
    managerEmail: "rajesh@skillspoon.com",
    status: "active",
    createdAt: new Date("2024-01-15"),
    updatedAt: new Date("2024-10-23"),
    tables: 12,
    cuisineType: "Indian",
    rating: 4.5,
    reviews: 1250,
    openHours: "11:00 AM - 11:00 PM",
    deliveryEnabled: true,
    takeawayEnabled: true,
    dineInEnabled: true,
    menuItems: createMenuItems(),
    restaurantInfo: createRestaurantInfo(
      "skillSpoon Restro - Downtown",
      "123 Food Street, Sector 18, Noida, Uttar Pradesh 201301",
    ),
    tablesList: createTables(12),
  },
  {
    id: "fr-002",
    name: "skillSpoon Restro - Mall",
    address: "456 Shopping Complex, Sector 62",
    phone: "+91 87654 32109",
    email: "mall@skillspoon.com",
    city: "Noida",
    state: "UP",
    zipCode: "201309",
    managerId: "mgr-002",
    managerName: "Priya Singh",
    managerEmail: "priya@skillspoon.com",
    status: "active",
    createdAt: new Date("2024-03-20"),
    updatedAt: new Date("2024-10-23"),
    tables: 20,
    cuisineType: "Indian",
    rating: 4.3,
    reviews: 890,
    openHours: "10:00 AM - 10:00 PM",
    deliveryEnabled: true,
    takeawayEnabled: true,
    dineInEnabled: true,
    menuItems: createMenuItems(),
    restaurantInfo: createRestaurantInfo(
      "skillSpoon Restro - Mall",
      "456 Shopping Complex, Sector 62, Noida, Uttar Pradesh 201309",
    ),
    tablesList: createTables(20),
  },
  {
    id: "fr-003",
    name: "skillSpoon Restro - Airport",
    address: "789 Airport Road, Sector 25",
    phone: "+91 76543 21098",
    email: "airport@skillspoon.com",
    city: "Noida",
    state: "UP",
    zipCode: "201301",
    managerId: "mgr-003",
    managerName: "Amit Patel",
    managerEmail: "amit@skillspoon.com",
    status: "active",
    createdAt: new Date("2024-05-10"),
    updatedAt: new Date("2024-10-23"),
    tables: 15,
    cuisineType: "Indian",
    rating: 4.6,
    reviews: 2100,
    openHours: "24 Hours",
    deliveryEnabled: true,
    takeawayEnabled: true,
    dineInEnabled: true,
    menuItems: createMenuItems(),
    restaurantInfo: createRestaurantInfo(
      "skillSpoon Restro - Airport",
      "789 Airport Road, Sector 25, Noida, Uttar Pradesh 201301",
    ),
    tablesList: createTables(15),
  },
]

export const mockFranchiseManagers: FranchiseManager[] = [
  {
    id: "mgr-001",
    name: "Rajesh Kumar",
    email: "rajesh@skillspoon.com",
    phone: "+91 98765 43210",
    franchiseIds: ["fr-001"],
    role: "franchise-manager",
    createdAt: new Date("2024-01-15"),
    status: "active",
  },
  {
    id: "mgr-002",
    name: "Priya Singh",
    email: "priya@skillspoon.com",
    phone: "+91 87654 32109",
    franchiseIds: ["fr-002"],
    role: "franchise-manager",
    createdAt: new Date("2024-03-20"),
    status: "active",
  },
  {
    id: "mgr-003",
    name: "Amit Patel",
    email: "amit@skillspoon.com",
    phone: "+91 76543 21098",
    franchiseIds: ["fr-003"],
    role: "franchise-manager",
    createdAt: new Date("2024-05-10"),
    status: "active",
  },
]

export const mockFranchiseAnalytics: FranchiseAnalytics[] = [
  {
    franchiseId: "fr-001",
    totalRevenue: 45000,
    totalOrders: 120,
    averageOrderValue: 375,
    activeOrders: 8,
    completedOrders: 110,
    pendingOrders: 2,
    date: new Date(),
  },
  {
    franchiseId: "fr-002",
    totalRevenue: 52000,
    totalOrders: 145,
    averageOrderValue: 358,
    activeOrders: 12,
    completedOrders: 130,
    pendingOrders: 3,
    date: new Date(),
  },
  {
    franchiseId: "fr-003",
    totalRevenue: 68000,
    totalOrders: 180,
    averageOrderValue: 377,
    activeOrders: 15,
    completedOrders: 162,
    pendingOrders: 3,
    date: new Date(),
  },
]
