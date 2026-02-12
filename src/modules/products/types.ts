export interface ProductDto {
    id: number;
    title: string;
    description: string;
    category: string;
    price: number;
    discountPercentage: number;
    rating: number;
    stock: number;
    tags: string[];
    brand: string;
    sku: string;
    weight: number;
    dimensions: ProductDimensionsDto;
    warrantyInformation: string;
    shippingInformation: string;
    availabilityStatus: string;
    reviews: ProductReviewDto[];
    returnPolicy: string;
    minimumOrderQuantity: number;
    meta: ProductMetaDto;
    thumbnail: string;
    images: string[];
}

export interface ProductDimensionsDto {
    width: number;
    height: number;
    depth: number;
}

export interface ProductReviewDto {
    rating: number;
    comment: string;
    date: string;
    reviewerName: string;
    reviewerEmail: string;
}

export interface ProductMetaDto {
    createdAt: string;
    updatedAt: string;
    barcode: string;
    qrCode: string;
}

export interface ProductsResponseDto {
    products: ProductDto[];
    total: number;
    skip: number;
    limit: number;
}

export interface GetProductsResult {
    products: ProductDto[];
    total: number;
    skip: number;
    limit: number;
}

export interface GetProductsParams {
    q?: string;
    limit?: number;
    skip?: number;
}