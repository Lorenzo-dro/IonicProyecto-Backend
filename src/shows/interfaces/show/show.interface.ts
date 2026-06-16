export interface TvShow {
    _id: string
    posters: string[]
    title: string
    categories: Category[]
    episodes: number
    year: number
    plot: string
}

export interface Category {
    _id: string
    name: string
    img: string
}