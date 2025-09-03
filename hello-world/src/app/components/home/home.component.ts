import { Component } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { HomeKpiComponent } from './home-kpi/home-kpi.component';
@Component({
  selector: 'app-home',
  imports: [MatCardModule, HomeKpiComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent {}
