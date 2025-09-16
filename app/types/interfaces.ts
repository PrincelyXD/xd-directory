export type Author = {
    _id: number
    name: string
    image: string
}

export interface Post {
    _id: number
    views: number
    _createdAt: string
    author: Author,
    title: string
    image:string
    description: string
    category: string,
}