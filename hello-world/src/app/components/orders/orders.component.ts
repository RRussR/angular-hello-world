import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

export interface Order {
  id: string;
  customer: string;
  date: string;
  status: 'Pending' | 'Shipped' | 'Delivered' | 'Cancelled';
  total: number;
}

@Component({
  selector: 'app-orders',
  imports: [CommonModule],
  templateUrl: './orders.component.html',
  styleUrl: './orders.component.scss',
})
export class OrdersComponent {
  orders: Order[] = [
    {
      id: 'ORD001',
      customer: 'Alice Johnson',
      date: '2025-09-01',
      status: 'Pending',
      total: 250.0,
    },
    {
      id: 'ORD002',
      customer: 'Bob Smith',
      date: '2025-08-30',
      status: 'Shipped',
      total: 120.5,
    },
    {
      id: 'ORD003',
      customer: 'Charlie Davis',
      date: '2025-08-28',
      status: 'Delivered',
      total: 450.0,
    },
    {
      id: 'ORD004',
      customer: 'Diana Evans',
      date: '2025-08-25',
      status: 'Cancelled',
      total: 75.0,
    },
    {
      id: 'ORD005',
      customer: 'Ethan Williams',
      date: '2025-08-24',
      status: 'Shipped',
      total: 330.25,
    },
  ];
}
