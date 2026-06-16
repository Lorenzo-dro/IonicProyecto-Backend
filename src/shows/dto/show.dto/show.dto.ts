export class TvShowDto {
    _id: string
    posters: string[]
    title: string
    categories: CategoryDto[]
    episodes: number
    year: number
    plot: string
}

export class CategoryDto {
    _id: string
    name: string
    img: string
}