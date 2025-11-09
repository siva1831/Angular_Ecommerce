import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-main-page',
  templateUrl: './main-page.component.html',
  styleUrls: ['./main-page.component.css']
})
export class MainPageComponent {
constructor(private router: Router) {}
categories = [
  {
    id: 1, 
    name: 'Handwoven Sarees',
    imageUrl: '../../assets/images/Handwoven.jpeg',
   },
  {
    id: 2, 
    name: 'Handcrafted Jewelry',
    imageUrl: '../../assets/images/jewelary.jpeg' 
   },
  {
    id: 3, 
    name: 'High Tea Fashion',
    imageUrl: '../../assets/images/hightea.jpeg'
    },
  {
    id: 4, 
    name: 'Timeless 90s Collection',
    imageUrl: '../../assets/images/timeless.jpeg' 
   },
];


  goToProductDetails(category: any) {
     this.router.navigate(['/productslist'], {
      queryParams: { id: category.id }
    });
  }


}
