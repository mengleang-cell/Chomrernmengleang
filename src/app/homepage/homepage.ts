import { CommonModule, NgFor } from '@angular/common';
import { Component } from '@angular/core';
import { CartList } from '../service/cart-list';
import { ProductsApi } from '../service/products-api';

declare const Swal: any;

@Component({
  selector: 'app-homepage',
  imports: [CommonModule, NgFor],
  templateUrl: './homepage.html',
  styleUrls: ['./homepage.css'],
})
export class Homepage {
  constructor(private cartList: CartList, private productsApi: ProductsApi) {}
  async ngOnInit() {
    this.apiProducts = await this.productsApi.getApiProduct();
  }
  apiProducts: any[] = [];
  products: any[] = [
    {
      id: 10,
      name: 'Collector Ling',

      price: 75.59,
      imageUrl:
        'https://i.pinimg.com/736x/a6/17/f2/a617f28004eb63655c75090bf2936057.jpg',
    },
    {
      id: 20,
      name: 'Collector Cecilion',

      price: 64.49,
      imageUrl:
        'https://i.pinimg.com/736x/2b/91/36/2b9136f4cbb61f9fcc12c4816b9906da.jpg',
    },
    {
      id: 21,
      name: 'Collector Louyi',

      price: 52.99,
      imageUrl:
        'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQRQqioz85RoEr0jmAioGXizrxT9b8KKU5DPg&s',
    },
    {
      id: 30,
      name: 'Collector LapuLapu',

      price: 64.49,
      imageUrl:
        'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTEQ7upzUaf9LBYv_5VoJPeoOZXgCKe9zVS1w&s',
    },
    {
      id: 40,
      name: 'Collector Badang',

      price: 56.49,
      imageUrl:
        'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ2snTlGqc4bBmD34grL6JpP7-_v9yoaykM6A&s',
    },
  ];
  count = 0;
  showBtn = false;

  // clearAllOrders() {
  //   Swal.fire({
  //     title: "Are you sure?",
  //     text: "You won't be able to revert this!",
  //     icon: "warning",
  //     showCancelButton: true,
  //     confirmButtonColor: "#3085d6",
  //     cancelButtonColor: "#d33",
  //     confirmButtonText: "Yes, delete it!"
  //   }).then((result: any) => {
  //     if (result.isConfirmed) {
  //       this.showBtn = false;
  //       this.products.forEach(product => {
  //         product.count = 0;
  //       });
  //       Swal.fire({
  //         title: "Deleted!",
  //         text: "Your file has been deleted.",
  //         icon: "success"
  //       });
  //     }
  //   });
  // }

  onAdd(item: any) {
    // Play sound on button click
    // this.clickSound.play().catch((e) => {
    //   console.error("Failed to play sound:", e);
    // });
    this.cartList.getCart(item);

    Swal.fire({
      toast: true,
      position: 'top-right',
      icon: 'success',
      title: `added ${item.name} `,
      showConfirmButton: false,
      timer: 1500,
      timerProgressBar: true,
    });
  }
}
