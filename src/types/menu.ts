export interface OptionChoice {
  id: string
  label: string
  priceDelta?: number
}

export interface OptionGroup {
  id: string
  title: string
  required: boolean
  choices: OptionChoice[]
}

export interface MenuItem {
  id: string
  name: string
  description?: string
  ingredients?: string[]
  price: number
  priceLabel?: string
  image: string
  categoryId: string
  badge?: string
  featured?: boolean
  optionGroups?: OptionGroup[]
}

export interface MenuCategory {
  id: string
  name: string
  subtitle?: string
  items: MenuItem[]
}

export interface OpeningHour {
  dayIndex: number // 0 = Dimanche, 1 = Lundi, ..., 6 = Samedi
  dayName: string
  hours: string
  openMinutes?: number
  closeMinutes?: number
}

export interface AtmosphereReel {
  id: string
  title: string
  caption: string
  videoSrc: string
  poster: string
  tag: string
}

export interface AtmospherePhoto {
  id: string
  src: string
  title: string
  subtitle: string
}

export interface GoogleReview {
  id: string
  author: string
  dateLabel: string
  rating: number
  text: string
  avatarColor: string
}

export interface RestaurantValue {
  id: string
  number: string
  title: string
  description: string
  icon: "leaf" | "flame" | "heart" | "shield"
}

export interface SpecialtyHighlight {
  id: string
  categoryId: string
  title: string
  subtitle: string
  image: string
  tag: string
}

export interface SelectedOption {
  groupId: string
  groupTitle: string
  choiceId: string
  choiceLabel: string
  priceDelta: number
}

export interface CartItem {
  cartKey: string
  item: MenuItem
  quantity: number
  selectedOptions: SelectedOption[]
  unitPrice: number
}
