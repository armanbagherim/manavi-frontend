export interface SliderItem {
  id: number
  slider: number
  title: string
  description: string
  image: string
  primary_button_text: string
  primary_button_url: string
  secondary_button_text: string
  secondary_button_url: string
  background_color: string
  sort_order: number | null
  is_active: boolean
  created_at: string
  updated_at: string
}

export interface HomeSlider {
  id: number
  name: string
  is_active: boolean
  auto_play: boolean
  auto_play_interval: number
  items: SliderItem[]
  created_at: string
  updated_at: string
}
