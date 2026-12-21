
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Customer {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  postalCode: string;
  country: string;
  deliveryInstructions: string;
}

export interface CustomerResponse {
  success: boolean;
  message: string;
  customerId?: string;
}

export interface OrderResponse {
  success: boolean;
  message: string;
  orderId?: string;
  orderNumber?: string;
}

export interface OrderItemInput {
  productId: string;
  title: string;
  image: string | null;
  price: number;
  quantity: number;

  selectedSize?: string;
  selectedSizeGroup?: 'Homme' | 'Femme' | '';
  selectedJacketSize?: string;
  selectedTrouserSize?: string;

  productColors?: {
    name: string;
    hex: string;
  }[];
}

export interface AddOrderItemsResponse {
  success: boolean;
  message: string;
  orderId?: string | number;
  totalAmount?: string;
  productsCount?: number;
}

export interface StripeCheckoutResponse {
  success: boolean;
  message?: string;
  checkoutUrl?: string;
  sessionId?: string;
}


export interface ConfirmedOrderProduct {
  productId: string;
  title: string;
  image: string | null;
  unitPrice: string;
  quantity: number;
  subtotal: string;

  selectedSize?: string | null;
  selectedSizeGroup?: 'Homme' | 'Femme' | null;
  selectedJacketSize?: string | null;
  selectedTrouserSize?: string | null;

  productColors?: {
    name: string;
    hex: string;
  }[] | null;
}

export interface ConfirmedOrderResponse {
  success: boolean;
  message?: string;
  orderNumber?: string;
  orderStatus?: string;
  paymentStatus?: string;
  transactionStatus?: string;
  subtotalAmount?: string;
  discountAmount?: string;
  shippingAmount?: string;
  amountPaid?: string;
  currency?: string;
  products?: ConfirmedOrderProduct[];
}

export interface CustomerOrderProduct {
  productId: string;
  title: string;
  image: string | null;
  unitPrice: string;
  quantity: number;
  subtotal: string;

  selectedSize?: string | null;
  selectedSizeGroup?: 'Homme' | 'Femme' | null;
  selectedJacketSize?: string | null;
  selectedTrouserSize?: string | null;

  productColors?: {
    name: string;
    hex: string;
  }[] | null;
}


export interface CustomerOrder {
  id: string;
  orderNumber: string;
  totalAmount: string;
  subtotalAmount: string;
  discountAmount: string;
  shippingAmount: string;
  currency: string;
  orderStatus: string;
  paymentStatus: string;
  createdAt: string;
  products: CustomerOrderProduct[];
}

export interface CustomerOrdersResponse {
  success: boolean;
  message: string;
  orders: CustomerOrder[];
}



@Injectable({
  providedIn: 'root'
})
export class CheckoutService {

  private apiUrl = 'http://localhost/my-good-shop-angular-api/api';

  constructor(private http: HttpClient) {}

  createCustomer(customer: Customer): Observable<CustomerResponse> {
    return this.http.post<CustomerResponse>(
      `${this.apiUrl}/customers/create.php`,
      customer,
      { withCredentials: true }
    );
  }

  
  createOrder(
    totalAmount: number,
    customerId?: string
  ): Observable<OrderResponse> {

    const body: {
      totalAmount: number;
      customerId?: string;
    } = {
      totalAmount
    };

    if (customerId) {
      body.customerId = customerId;
    }

    return this.http.post<OrderResponse>(
      `${this.apiUrl}/orders/create.php`,
      body,
      { withCredentials: true }
    );

  }


  addOrderItems(
    orderId: string,
    items: OrderItemInput[]
  ): Observable<AddOrderItemsResponse> {
    return this.http.post<AddOrderItemsResponse>(
      `${this.apiUrl}/orders/add-items.php`,
      {
        orderId,
        items
      },
      { withCredentials: true }
    );
  }

  createStripeCheckoutSession(
    orderId: string
  ): Observable<StripeCheckoutResponse> {

    return this.http.post<StripeCheckoutResponse>(
      `${this.apiUrl}/payments/create-checkout-session.php`,
      {
        orderId
      }
    );
  }


  getOrderBySession(sessionId: string): Observable<ConfirmedOrderResponse> {
    return this.http.get<ConfirmedOrderResponse>(
      `${this.apiUrl}/payments/get-order.php`,
      {
        params: {
          session_id: sessionId
        }
      }
    );
  }

  getMyOrders(): Observable<CustomerOrdersResponse> {
    return this.http.get<CustomerOrdersResponse>(
      `${this.apiUrl}/orders/list.php`,
      { withCredentials: true }
    );
  }

}
