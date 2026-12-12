
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface AdminUser {
  id: number;
  email: string;
  role: 'customer' | 'admin';
  is_active: number;
  email_verified_at: string | null;
  created_at: string;
  first_name: string;
  last_name: string;
  phone: string | null;
}

export interface AdminUsersResponse {
  success: boolean;
  message: string;
  total: number;
  users: AdminUser[];
}

export interface AdminOrderItem {
  id: number;
  product_id: string;
  product_title: string;
  product_image: string | null;
  unit_price: string;
  quantity: number;
  subtotal: string;
}

export interface AdminOrder {
  id: number;
  order_number: string;
  total_amount: string;
  shipping_amount: string;
  discount_amount: string;
  currency: string;
  order_status: string;
  payment_status: string;
  created_at: string;

  first_name: string;
  last_name: string;
  email: string;
  phone: string | null;

  address: string;
  city: string;
  postal_code: string;
  country: string;

  items: AdminOrderItem[];
}

export interface AdminOrdersResponse {
  success: boolean;
  message: string;
  total: number;
  orders: AdminOrder[];
}


export interface AdminMessage {
  id: number;
  first_name: string;
  last_name: string;
  phone: string | null;
  email: string;
  order_number: string | null;
  subject: string;
  message: string;
  status: string;
  created_at: string;
  updated_at: string;
}

export interface AdminMessagesResponse {
  success: boolean;
  message: string;
  total: number;
  messages: AdminMessage[];
}

export interface AdminPayment {
  id: number;
  order_id: number;
  payment_provider: string;
  stripe_session_id: string | null;
  stripe_payment_intent_id: string | null;
  amount: string;
  currency: string;
  payment_status: string;
  paid_at: string | null;
  created_at: string;
  updated_at: string;
  order_number: string;
  first_name: string;
  last_name: string;
  email: string;
}

export interface AdminPaymentsResponse {
  success: boolean;
  message: string;
  total: number;
  payments: AdminPayment[];
}



@Injectable({
  providedIn: 'root'
})
export class AdminService {

  private apiUrl = 'http://localhost/my-good-shop-angular-api/api/admin';

  constructor(private http: HttpClient) {}

  getUsers(): Observable<AdminUsersResponse> {
    return this.http.get<AdminUsersResponse>(
      `${this.apiUrl}/get-users.php`,
      { withCredentials: true }
    );
  }


  getOrders(): Observable<AdminOrdersResponse> {
    return this.http.get<AdminOrdersResponse>(
      `${this.apiUrl}/get-orders.php`,
      { withCredentials: true }
    );
  }


  getMessages(): Observable<AdminMessagesResponse> {
    return this.http.get<AdminMessagesResponse>(
      `${this.apiUrl}/get-messages.php`,
      { withCredentials: true }
    );
  }

  getPayments(): Observable<AdminPaymentsResponse> {
    return this.http.get<AdminPaymentsResponse>(
      `${this.apiUrl}/get-payments.php`,
      { withCredentials: true }
    );
  }



}
