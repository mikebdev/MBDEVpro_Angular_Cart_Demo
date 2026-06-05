import { Component, signal, computed, effect } from '@angular/core';

@Component({
  selector: 'app-cart',
  imports: [],
  templateUrl: './cart.html',
  styleUrl: './cart.css',
})
export class Cart {

  private STORAGE_KEY = 'cart_data';
  //cart = signal<any[]>([]);

  // Effect to save cart data to localStorage whenever it changes
  // Registers an "effect" that will be scheduled & executed whenever the signals that it reads changes.
  constructor() {
    effect(() => {
      const value = this.cart();
      //const storedCart = localStorage.getItem(this.STORAGE_KEY);

      if (typeof localStorage !== 'undefined') {
        localStorage.setItem(this.STORAGE_KEY, JSON.stringify(value));
      }
    })
  }

  // Sample products to add to the cart
  products = [
    { id: 1, name: 'Tron LightcycleRun', price: 12.99 },
    { id: 2, name: 'Guardians of the Hamburger: Cosmic Rewind', price: 15.99 },
    { id: 3, name: 'Star Wars: Rise of the Cheeseburger', price: 10.99 }
  ];

  // Computed property to get the total count of items in the cart
  // The computed function creates a reactive value that automatically updates when the signals it depends on change.
  count = computed(() => this.cart().length);

  // Computed property to calculate the total price of items in the cart
  // The reduce method iterates through the cart array, summing up the price of each item to calculate the total cost.
  total = computed(()=>{
    return this.cart().reduce((sum, item) => sum + item.price, 0);
  })


  // Initialize the cart with data from localStorage if available
  cart = signal<any[]>(this.loadCart());

  // Method to load cart data from localStorage
  loadCart(): any[] {
    if (typeof localStorage === 'undefined') return [];
    const storedCart = localStorage.getItem(this.STORAGE_KEY);
    return storedCart ? JSON.parse(storedCart) : [];
  }

  // Method to add a product to the cart
  //The spread operator (...) in Angular leverages standard ES6 JavaScript syntax to expand elements of an array (or properties of an object)
  // into individual items. In Angular templates, it’s particularly useful for passing array elements as separate arguments to component methods,
  // avoiding manual indexing and making templates cleaner.
  addToCart(product: any) {
    this.cart.update(c => [...c, product]);
  }


  // Method to remove a product from the cart by index
  removeFromCart(index: number) {
    this.cart.update(c => c.filter((_, i) => i !== index));
  }


}
