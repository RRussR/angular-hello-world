import { Component, ViewChild } from '@angular/core';
import { BreakpointObserver } from '@angular/cdk/layout';
import { Router, RouterModule } from '@angular/router';

import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
import { MatSidenav, MatSidenavModule } from '@angular/material/sidenav';
import { MatToolbarModule } from '@angular/material/toolbar';
import { CommonModule } from '@angular/common';

interface MenuItem {
  path: string;
  title: string;
  icon: string;
}

@Component({
  selector: 'app-layout',
  imports: [
    CommonModule,
    RouterModule,
    MatToolbarModule,
    MatListModule,
    MatSidenavModule,
    MatIconModule,
  ],
  templateUrl: './layout.component.html',
  styleUrl: './layout.component.css',
})
export class LayoutComponent {
  title = 'material-responsive-sidenav';
  @ViewChild(MatSidenav)
  sidenav!: MatSidenav;
  isMobile = false;
  isCollapsed = false;

  constructor(private observer: BreakpointObserver, private router: Router) {}

  menuItems: MenuItem[] = [
    { path: '/home', title: 'Home', icon: 'home' },
    { path: '/about', title: 'About', icon: 'info' },
    { path: '/contact', title: 'Contact', icon: 'contact_page' },
    { path: '/orders', title: 'Orders', icon: 'currency_exchange' },
  ];

  ngOnInit() {
    this.observer
      .observe(['(max-width: 800px)'])
      .subscribe((screenSize: { matches: any }) => {
        if (screenSize.matches) {
          this.isMobile = true;
        } else {
          this.isMobile = false;
        }
      });
  }

  toggleCollapse() {
    this.isCollapsed = !this.isCollapsed;
  }
}
