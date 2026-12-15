import raw from './data.json'
import web from '../assets/thumbs/web.svg'
import data from '../assets/thumbs/data.svg'
import mobile from '../assets/thumbs/mobile.svg'
import design from '../assets/thumbs/design.svg'
import devops from '../assets/thumbs/devops.svg'
import type { Course, ThumbKey } from '../types'

export const courses = raw as Course[]

export const thumbs: Record<ThumbKey, string> = { web, data, mobile, design, devops }

export const categories: string[] = Array.from(new Set(courses.map((c) => c.category)))
export const levels: string[] = ['Cơ bản', 'Trung cấp', 'Nâng cao']
// Làm tròn lên bội số 50.000 để khớp với step của thanh trượt giá
export const MAX_PRICE: number = Math.ceil(Math.max(...courses.map((c) => c.price)) / 50000) * 50000
