export class Product {
  constructor(
    public id: number,
    public name: string,
    public price: number,
    public imageUrl: string
  ) {}
}

export class ProductsAvailable {
  constructor(
    public id: number,
    public name: string,
    public products: Product[]
  ) {}
}
