import { Component, Input } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
@Component({
  selector: 'app-home-kpi',
  imports: [MatCardModule],
  templateUrl: './home-kpi.component.html',
  styleUrl: './home-kpi.component.css',
})
export class HomeKpiComponent {
  @Input() title: string = ''; // First input
  @Input() value: string = ''; // Second input
}
