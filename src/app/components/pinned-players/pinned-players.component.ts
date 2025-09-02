import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-pinned-players',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './pinned-players.component.html',
  styleUrl: './pinned-players.component.scss'
})
export class PinnedPlayersComponent {
  @Input() pinnedPlayers : any[] = []
  @Output() unpinPlayer = new EventEmitter<any>();
}
