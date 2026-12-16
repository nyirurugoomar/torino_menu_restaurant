export type BadgeVariant =
  | 'Popular'
  | 'New'
  | "Chef's Special"
  | 'Vegetarian'
  | string

export interface LanguageOption {
  code: string
  label: string
}

export interface SocialLink {
  platform: string
  url: string
  label?: string
}

export interface OpeningHourEntry {
  days: string
  hours?: string
  dailyHours?: 'Weekdays',
  weekendHours?: 'Weekends'
}

export interface RestaurantInfo {
  name: string
  tagline?: string | null
  logo?: string | null
  heroImage?: string | null
  currency: string
  address?: string | null
  phone?: string | null
  email?: string | null
  openingHours?: OpeningHourEntry[]
  socialLinks?: SocialLink[]
  /**
   * Populate only when translations are available.
   * The language selector stays hidden when fewer than 2 languages are configured.
   */
  languages?: LanguageOption[]
  defaultLanguage?: string
}

export interface MenuItem {
  id: string
  name: string
  description?: string | null
  price?: number | null
  currency?: string
  image?: string | null
  badge?: BadgeVariant | null
  preparationTime?: string | null
  ingredients?: string[]
  dietaryInfo?: string[]
  translations?: Record<
    string,
    {
      name?: string
      description?: string
      ingredients?: string[]
      dietaryInfo?: string[]
    }
  >
}

export type CategoryIconName =
  | 'flame'
  | 'salad'
  | 'utensils'
  | 'wheat'
  | 'pizza'

export interface MenuCategory {
  id: string
  name: string
  icon?: CategoryIconName
  description?: string | null
  image?: string | null
  items: MenuItem[]
  translations?: Record<
    string,
    {
      name?: string
      description?: string
    }
  >
}

/**
 * Torino restaurant metadata.
 * Optional fields (tagline, address, phone, openingHours, socialLinks) are
 * hidden until supplied.
 */
export const restaurantInfo: RestaurantInfo = {
  name: 'Torino',
  tagline: null,
  logo: '/images/logo/torino-logo.png',
  heroImage: '/images/hero/torino-hero.jpg',
  currency: 'RWF',
  address: 'Kigali,KG 178 ST',
  phone: 'Tel: +250788400771',
  email: null,
  openingHours: [
    {
      days: 'Weekdays',
      hours: '10:00 AM - 01:00 AM',
    },
    {
      days: 'Weekend',
      hours: '10:00 AM - 02:00 AM',
    },
  ],
  socialLinks: [],
  languages: [],
  defaultLanguage: 'en',
}

/**
 * Torino menu categories and items sourced from supplied photographs.
 * Prices, descriptions, ingredients, badges, and preparation times are omitted
 * until supplied by the restaurant.
 */
export const menuCategories: MenuCategory[] = [
  {
    id: 'starters-sides',
    name: 'Starters & Sides',
    icon: 'flame',
    description: null,
    image: null,
    items: [
      {
        id: 'akanawume',
        name: 'Akanawume',
        description: null,
        price: null,
        image: '/images/menu/akanawume.jpg',
        badge: null,
        preparationTime: null,
        ingredients: [],
        dietaryInfo: [],
      },
      {
        id: 'umuhigo',
        name: 'Umuhigo',
        description: null,
        price: null,
        image: '/images/menu/umuhigo.jpeg',
        badge: null,
        preparationTime: null,
        ingredients: [],
        dietaryInfo: [],
      },
      {
        id: 'dodos-banana',
        name: 'Dodos Banana',
        description: null,
        price: null,
        image: '/images/menu/dodos-banana.jpg',
        badge: null,
        preparationTime: null,
        ingredients: [],
        dietaryInfo: [],
      },
      {
        id: 'djadja-banana',
        name: 'Djadja Banana',
        description: null,
        price: null,
        image: '/images/menu/djadja-banana.jpg',
        badge: null,
        preparationTime: null,
        ingredients: [],
        dietaryInfo: [],
      },
      {
        id: 'torino-buccia',
        name: 'Torino Buccia',
        description: null,
        price: null,
        image: '/images/menu/torino-buccia.jpg',
        badge: null,
        preparationTime: null,
        ingredients: [],
        dietaryInfo: [],
      },
      {
        id: 'beef-brochette',
        name: 'Beef brochette',
        description: null,
        price: null,
        image: '/images/menu/beef-brochette.png',
        badge: null,
        preparationTime: null,
        ingredients: [],
        dietaryInfo: [],
      },
      {
        id: 'zingalo-brochette',
        name: 'Zingalo brochette',
        description: null,
        price: null,
        image: '/images/menu/zingalo-brochette.jpg',
        badge: null,
        preparationTime: null,
        ingredients: [],
        dietaryInfo: [],
      },
      {
        id: 'fish-brochette',
        name: 'Fish brochette',
        description: null,
        price: null,
        image: '/images/menu/fish-brochette.jpg',
        badge: null,
        preparationTime: null,
        ingredients: [],
        dietaryInfo: [],
      },
      {
        id: 'torino-blabla',
        name: 'Torino blabla',
        description: null,
        price: null,
        image: '/images/menu/torino-blabla.jpg',
        badge: null,
        preparationTime: null,
        ingredients: [],
        dietaryInfo: [],
      },
    ],
  },
  {
    id: 'salads',
    name: 'Salads',
    icon: 'salad',
    description: null,
    image: null,
    items: [
      {
        id: 'torino-salad',
        name: 'Torino Salad',
        description: null,
        price: null,
        image: '/images/menu/torino-salad.jpg',
        badge: null,
        preparationTime: null,
        ingredients: [],
        dietaryInfo: [],
      },
      {
        id: 'torino-chef-salad',
        name: 'Torino Chef Salad',
        description: null,
        price: null,
        image: '/images/menu/torino-chef-salad.jpg',
        badge: null,
        preparationTime: null,
        ingredients: [],
        dietaryInfo: [],
      },
    ],
  },
  {
    id: 'main-courses',
    name: 'Main Courses',
    icon: 'utensils',
    description: null,
    image: null,
    items: [
      {
        id: 'torino-steak',
        name: 'Torino Steak',
        description: null,
        price: null,
        image: '/images/menu/torino-steak.jpg',
        badge: null,
        preparationTime: null,
        ingredients: [],
        dietaryInfo: [],
      },
      {
        id: 'torino-chicken',
        name: 'Torino Chicken',
        description: null,
        price: null,
        image: '/images/menu/torino-chicken.jpg',
        badge: null,
        preparationTime: null,
        ingredients: [],
        dietaryInfo: [],
      },
      {
        id: 'kuku-park',
        name: 'Kuku Park',
        description: null,
        price: null,
        image: '/images/menu/kuku-park.jpg',
        badge: null,
        preparationTime: null,
        ingredients: [],
        dietaryInfo: [],
      },
      {
        id: 'torino-sterno',
        name: 'Torino Sterno',
        description: null,
        price: null,
        image: '/images/menu/torino-sterno.jpg',
        badge: null,
        preparationTime: null,
        ingredients: [],
        dietaryInfo: [],
      },
      {
        id: 'torino-costelette',
        name: 'Torino Costelette',
        description: null,
        price: null,
        image: '/images/menu/torino-costelette.jpg',
        badge: null,
        preparationTime: null,
        ingredients: [],
        dietaryInfo: [],
      },
      {
        id: 'torino-saltimbocca',
        name: 'Torino Saltimbocca',
        description: null,
        price: null,
        image: '/images/menu/torino-saltimbocca.jpg',
        badge: null,
        preparationTime: null,
        ingredients: [],
        dietaryInfo: [],
      },
      {
        id: 'torino-capretto',
        name: 'Torino Capretto',
        description: null,
        price: null,
        image: '/images/menu/torino-capretto.jpg',
        badge: null,
        preparationTime: null,
        ingredients: [],
        dietaryInfo: [],
      },
      {
        id: 'goat-boilo',
        name: 'Goat Boilo',
        description: null,
        price: null,
        image: '/images/menu/goat-boilo.jpg',
        badge: null,
        preparationTime: null,
        ingredients: [],
        dietaryInfo: [],
      },
      {
        id: 'torino-dorso',
        name: 'Torino Dorso',
        description: null,
        price: null,
        image: '/images/menu/torino-dorso.jpg',
        badge: null,
        preparationTime: null,
        ingredients: [],
        dietaryInfo: [],
      },
      {
        id: 'torino-stinco',
        name: 'Torino Stinco',
        description: null,
        price: null,
        image: '/images/menu/torino-stinco.jpg',
        badge: null,
        preparationTime: null,
        ingredients: [],
        dietaryInfo: [],
      },
      {
        id: 'torino-carne',
        name: 'Torino Carne',
        description: null,
        price: null,
        image: '/images/menu/torino-carne.jpg',
        badge: null,
        preparationTime: null,
        ingredients: [],
        dietaryInfo: [],
      },
      {
        id: 'torino-mucca',
        name: 'Torino Mucca',
        description: null,
        price: null,
        image: '/images/menu/torino-mucca.jpg',
        badge: null,
        preparationTime: null,
        ingredients: [],
        dietaryInfo: [],
      },
      {
        id: 'torino-manzo',
        name: 'Torino Manzo',
        description: null,
        price: null,
        image: '/images/menu/torino-manzo.jpg',
        badge: null,
        preparationTime: null,
        ingredients: [],
        dietaryInfo: [],
      },
      {
        id: 'torino-scapula',
        name: 'Torino Scapula',
        description: null,
        price: null,
        image: '/images/menu/torino-scapula.jpg',
        badge: null,
        preparationTime: null,
        ingredients: [],
        dietaryInfo: [],
      },
      {
        id: 'mbuzi-ya-torino',
        name: 'Mbuzi ya Torino',
        description: null,
        price: null,
        image: '/images/menu/mbuzi-ya-torino.jpg',
        badge: null,
        preparationTime: null,
        ingredients: [],
        dietaryInfo: [],
      },
      {
        id: 'torino-fegatto',
        name: 'Torino fegatto',
        description: null,
        price: null,
        image: '/images/menu/torino-fegatto.png',
        badge: null,
        preparationTime: null,
        ingredients: [],
        dietaryInfo: [],
      },
      {
        id: 'torino-capra',
        name: 'Torino Capra',
        description: null,
        price: null,
        image: '/images/menu/torino-capra.jpg',
        badge: null,
        preparationTime: null,
        ingredients: [],
        dietaryInfo: [],
      },
      {
        id: 'torino-pasta',
        name: 'Torino pasta',
        description: null,
        price: null,
        image: '/images/menu/torino-pasta.jpg',
        badge: null,
        preparationTime: null,
        ingredients: [],
        dietaryInfo: [],
      },
      {
        id: 'torino-master-chicken',
        name: 'Torino master chicken',
        description: null,
        price: null,
        image: '/images/menu/torino-master-chicken.jpg',
        badge: null,
        preparationTime: null,
        ingredients: [],
        dietaryInfo: [],
      },
      {
        id: 'torino-meatball',
        name: 'Torino meatball',
        description: null,
        price: null,
        image: '/images/menu/torino-meatball.jpg',
        badge: null,
        preparationTime: null,
        ingredients: [],
        dietaryInfo: [],
      },
      {
        id: 'torino-macinata',
        name: 'Torino macinata',
        description: null,
        price: null,
        image: '/images/menu/torino-macinata.jpg',
        badge: null,
        preparationTime: null,
        ingredients: [],
        dietaryInfo: [],
      },
    ],
  },
  {
    id: 'rice-potatoes',
    name: 'Rice & Potatoes',
    icon: 'wheat',
    description: null,
    image: null,
    items: [
      {
        id: 'torino-potatoes',
        name: 'Torino Potatoes',
        description: null,
        price: null,
        image: '/images/menu/torino-potatoes.png',
        badge: null,
        preparationTime: null,
        ingredients: [],
        dietaryInfo: [],
      },
      {
        id: 'torino-potatoes-beef-chicken-sausage',
        name: 'Torino Potatoes (Beef / Chicken / Sausage)',
        description: null,
        price: null,
        image: '/images/menu/torino-potatoes-beef-chicken-sausage.jpg',
        badge: null,
        preparationTime: null,
        ingredients: [],
        dietaryInfo: [],
      },
      {
        id: 'fried-rice-chicken-or-beef',
        name: 'Fried Rice (Chicken or Beef)',
        description: null,
        price: null,
        image: '/images/menu/fried-rice-chicken-or-beef.jpg',
        badge: null,
        preparationTime: null,
        ingredients: [],
        dietaryInfo: [],
      },
      {
        id: 'torino-goat-riz-colle',
        name: 'Torino Goat Riz Collé',
        description: null,
        price: null,
        image: '/images/menu/torino-goat-riz-colle.jpg',
        badge: null,
        preparationTime: null,
        ingredients: [],
        dietaryInfo: [],
      },
      {
        id: 'torino-mao-beef-chicken-sausage',
        name: 'Torino Mao (Beef / Chicken / Sausage)',
        description: null,
        price: null,
        image: '/images/menu/torino-mao-beef-chicken-sausage.jpg',
        badge: null,
        preparationTime: null,
        ingredients: [],
        dietaryInfo: [],
      },
    ],
  },
  {
    id: 'pizza',
    name: 'Pizza',
    icon: 'pizza',
    description: null,
    image: null,
    items: [
      {
        id: 'torino-pizza',
        name: 'Torino Pizza',
        description: null,
        price: null,
        image: '/images/menu/torino-pizza.jpg',
        badge: null,
        preparationTime: null,
        ingredients: [],
        dietaryInfo: [],
      },
      {
        id: 'torino-mezzaluna-pizza',
        name: 'Torino Mezzaluna Pizza',
        description: null,
        price: null,
        image: '/images/menu/torino-mezzaluna-pizza.jpg',
        badge: null,
        preparationTime: null,
        ingredients: [],
        dietaryInfo: [],
      },
      {
        id: 'calzone-pizza',
        name: 'Calzone Pizza',
        description: null,
        price: null,
        image: '/images/menu/calzone-pizza.jpg',
        badge: null,
        preparationTime: null,
        ingredients: [],
        dietaryInfo: [],
      },
    ],
  },
]
