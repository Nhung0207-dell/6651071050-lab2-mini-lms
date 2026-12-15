export type Level = 'Cơ bản' | 'Trung cấp' | 'Nâng cao'
export type ThumbKey = 'web' | 'data' | 'mobile' | 'design' | 'devops'

export interface Course {
  id: number
  title: string
  instructor: string
  category: string
  level: Level
  price: number
  rating: number
  students: number
  hours: number
  thumb: ThumbKey
  description: string
  syllabus: string[]
}

export type SortKey = 'popular' | 'rating' | 'price-asc' | 'price-desc' | 'title'

export interface Filters {
  query: string
  category: string
  level: string
  maxPrice: number
  minRating: number
  sort: SortKey
  page: number
}
