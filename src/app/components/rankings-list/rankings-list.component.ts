import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-rankings-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './rankings-list.component.html',
  styleUrl: './rankings-list.component.scss'
})
export class RankingsListComponent {
  @Input() rankings: any[] = [];
  @Input() expertName: string = '';
}
