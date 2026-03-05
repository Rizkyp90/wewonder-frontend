export interface Category {
    id: number;
    name: string;
    slug: string;
}

export interface TemplateImage {
    id: number;
    template_id: number;
    image_path: string;
}

export interface Template {
    id: number;
    title: string;
    slug: string;
    description: string;
    price_type: 'free' | 'premium';
    price: number;
    thumbnail: string;
    category: Category;
    images: TemplateImage[]; 
}