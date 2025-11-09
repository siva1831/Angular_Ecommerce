/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { Component, OnInit } from '@angular/core';
import { ProductService } from '../../services/product.service';
import { Product } from '../../common/product';
import { ActivatedRoute } from '@angular/router';
import { CartItem } from '../../common/cart-item';
import { CartService } from '../../services/cart.service';
import { ProductsAvailable } from '../../common/products-available';

@Component({
  selector: 'app-product-list',
  templateUrl: './product-list.component.html',
  styleUrl: './product-list.component.css'
})
export class ProductListComponent implements OnInit {

  products: Product[] = [];
  currentCategoryId: number = 1;
  previousCategoryId: number = 1;
  searchMode: boolean = false;

  // new properties for pagination

  thePageNumber: number = 1;
  thePageSize: number = 5;
  theTotalElements: number = 0;

  previousKeyWord: string = "";
  backgroundImage: any;
  productsAvailable: ProductsAvailable[] = [];
  selectedProducts: any;
  
  constructor(
    private productService: ProductService,
    private route: ActivatedRoute,
    private cartService: CartService
  ) { }

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      const categoryId = params['id'];
      console.log('Category ID:', categoryId);
      this.setBackground(categoryId);
      this.listProducts();
      this.loadProducts(Number(categoryId));
    });

  }
  setBackground(categoryId: string) {
    switch (categoryId) {
      case '1':
        this.backgroundImage = "url('../../../assets/images/handwoven_bg (1).jpeg')";
        break;
      case '2':
        this.backgroundImage = "url('../../../assets/images/handwoven_bg (5).jpeg')";
        break;
      case '3':
        this.backgroundImage = "url('../../../assets/images/handwoven_bg (4).jpeg')";
        break;
      case '4':
        this.backgroundImage = "url('../../../assets/images/handwoven_bg (2).jpeg')";
        break;
      default:
        this.backgroundImage = "url('../../../assets/images/Mainpage_bg.jpeg')";
        break;
    }
  }
  listProducts() {
    this.searchMode = this.route.snapshot.paramMap.has('keyword');
    if (this.searchMode) {
      this.handleSearchProducts();
    } else {
      this.handleListProduct();
    }
  }

  loadProducts(categoryId: number) {
    this.productsAvailable = [
    {
      id: 1,
      name: 'Handwoven Sarees',
      products: [
        { id: 101, name: 'Uppada Pattu', price: 129.99, imageUrl: '../../../assets/images/uppada.jpeg' },
        { id: 102, name: 'Pochampalli', price: 89.99, imageUrl: '../../../assets/images/pochampalli.jpeg' },
        { id: 103, name: 'kanchi Pattu', price: 199.99, imageUrl: '../../../assets/images/kanchipattu.jpeg' },
        { id: 104, name: 'Banaras', price: 179.99, imageUrl: '../../../assets/images/banaras.jpeg' },
      ],
    },
    {
      id: 2,
      name: 'Handcrafted Jewelry',
      products: [
        { id: 201, name: 'Temple Necklace', price: 79.99, imageUrl: '../../../assets/images/temple (1).jpeg' },
        { id: 202, name: 'Kundan Earrings', price: 59.99, imageUrl: '../../../assets/images/earrings.jpeg' },
        { id: 203, name: 'Oxidized Bangles', price: 49.99, imageUrl: '../../../assets/images/temple (3).jpeg' },
        { id: 204, name: 'Pearl Choker', price: 99.99, imageUrl: '../../../assets/images/temple (2).jpeg' },
      ],
    },
    {
      id: 3,
      name: 'High Tea Fashion',
      products: [
        { id: 301, name: 'Elegant Gown', price: 229.99, imageUrl: '../../../assets/images/highfashion (1).jpeg' },
        { id: 302, name: 'Chic Blazer', price: 149.99, imageUrl: '../../../assets/images/highfashion (2).jpeg' },
        { id: 303, name: 'Velvet Dress', price: 189.99, imageUrl: '../../../assets/images/highfashion (3).jpeg' },
        { id: 304, name: 'Classic Clutch', price: 89.99, imageUrl: '../../../assets/images/highfashion (4).jpeg' },
      ],
    },
    {
      id: 4,
      name: 'Timeless 90s Collection',
      products: [
        { id: 401, name: 'Green pavada', price: 39.99, imageUrl: '../../../assets/images/timeless (1).jpeg' },
        { id: 402, name: 'Hues of yellow', price: 59.99, imageUrl: '../../../assets/images/timeless (2).jpeg' },
        { id: 403, name: 'Timeless Chic style', price: 29.99, imageUrl: '../../../assets/images/timeless (3).jpeg' },
        { id: 404, name: 'Timeless checks print', price: 79.99, imageUrl: '../../../assets/images/timeless (4).jpeg' },
      ],
    }
  ];
    const category = this.productsAvailable.find(cat => cat.id === categoryId);
    if (category) {
      this.selectedProducts = category.products;
    }
  }   

  handleSearchProducts() {
    const theKeyWord: string = this.route.snapshot.paramMap.get('keyword')!;
    /* if we have a different keyword than previous
    then set the thePageNumber to 1 */
    if (this.previousKeyWord !== theKeyWord) {
      this.thePageNumber = 1;
    }

    this.previousKeyWord = theKeyWord;

    console.log(`keyword=${theKeyWord}, thePageNumber=${this.thePageNumber}`);

    // now search for the products using the keyword
    this.productService.searchProductListPaginate(this.thePageNumber - 1, this.thePageSize, theKeyWord).subscribe(
      this.processResult()
    )
  }

  handleListProduct() {
    /*check if "id" parameter avaialble*/
    const hasCategoryId: boolean = this.route.snapshot.paramMap.has('id');

    /*get the "id" param string. convert string to number using "+" sysmbol 
    else use "1" as default*/
    this.currentCategoryId = hasCategoryId ? +this.route.snapshot.paramMap.get('id')! : 1;

    if (this.previousCategoryId !== this.currentCategoryId) {
      this.thePageNumber = 1;
    }
    this.previousCategoryId = this.currentCategoryId;

    console.log(`currentCategoryId=${this.currentCategoryId}, thePageNumber=${this.thePageNumber}`);

    /*now get the products for the given category id */
    this.productService.getProductListPaginate(this.thePageNumber - 1, //decreased by 1 as in spring sequence start from '0'
      this.thePageSize,
      this.currentCategoryId
    ).subscribe(
      this.processResult()
    );
  }
  updatePageSize(pageSize: string) {
    this.thePageSize = +pageSize;
    this.thePageNumber = 1;
    this.listProducts();
  }

  processResult() {
    return (data: any) => {
      this.products = data._embedded.products;
      this.thePageNumber = data.page.number + 1;
      this.thePageSize = data.page.size;
      this.theTotalElements = data.page.totalElements;
    }
  }

 addToCart(product: any) {
  product.quantity = 1;
  const cartItem = new CartItem(product);
  this.cartService.addToCart(cartItem);
}

increaseQuantity(product: any) {
  product.quantity++;
  // this.cartService.incrementQuantity(product);
}

decreaseQuantity(product: any) {
  if (product.quantity > 1) {
    product.quantity--;
    this.cartService.decrementQuantity(product);
  } else {
    product.quantity = 0;
    // this.cartService.removeItem(product);
  }
}


}
