import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MatTableModule } from '@angular/material/table';
import { RankingsListComponent } from './components/rankings-list/rankings-list.component';
import { consensusRankings,expertEisenbergRankings, expertRichardRankings, expertCummingsRankings } from './constants/rankings'
import { FormsModule } from '@angular/forms';
import { PinnedPlayersComponent } from './components/pinned-players/pinned-players.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, MatTableModule, RankingsListComponent, FormsModule, PinnedPlayersComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
    consensusRankings = consensusRankings;
    expertEisenbergRankings = expertEisenbergRankings;
    expertRichardRankings = expertRichardRankings;
    expertCummingsRankings = expertCummingsRankings;

    filteredConsensusRankings = this.consensusRankings;
    filteredExpertEisenbergRankings = this.expertEisenbergRankings;
    filteredExpertRichardRankings = this.expertRichardRankings;
    filteredExpertCummingsRankings = this.expertCummingsRankings;
    searchTerm: string = '';
    pinnedPlayers: Set<any> = new Set<any>();

    onSearch(term: string) {
      this.searchTerm = term;
      this.filterRankings(term.toLowerCase());
    }

    filterRankings(searchTerm: string) {
      if (!searchTerm) {
        this.filteredConsensusRankings = this.consensusRankings;
        this.filteredExpertEisenbergRankings = this.expertEisenbergRankings;
        this.filteredExpertRichardRankings = this.expertRichardRankings;
        this.filteredExpertCummingsRankings = this.expertCummingsRankings;
        return;
      }

      this.filteredConsensusRankings = this.consensusRankings.filter(ranking =>
        ranking.name.toLowerCase().trim().includes(searchTerm)
      );
      this.filteredExpertEisenbergRankings = this.expertEisenbergRankings.filter(ranking =>
        ranking.name.toLowerCase().trim().includes(searchTerm)
      );
      this.filteredExpertRichardRankings = this.expertRichardRankings.filter(ranking =>
        ranking.name.toLowerCase().trim().includes(searchTerm)
      );
      this.filteredExpertCummingsRankings = this.expertCummingsRankings.filter(ranking =>
        ranking.name.toLowerCase().trim().includes(searchTerm)
      );
    }

    pinPlayer() {
      this.filteredConsensusRankings.forEach(player => {
        const name = player.name;
        
        const consensusRank = player.rank;
        const eisenbergRank = this.expertEisenbergRankings.find(r => r.name === name)?.rank || 0;
        const richardRank = this.expertRichardRankings.find(r => r.name === name)?.rank || 0;
        const cummingsRank = this.expertCummingsRankings.find(r => r.name === name)?.rank || 0;
        const averageRank = (consensusRank + eisenbergRank + richardRank + cummingsRank) / 4;

        debugger;
        this.pinnedPlayers.add({ name, consensusRank, eisenbergRank, richardRank, cummingsRank, averageRank });
      });
    }
    
    getPinnedPlayersArray() {
      return Array.from(this.pinnedPlayers);
    }

    unpinPlayer(player: any) {
      console.log('Unpinning player:', player);
      this.pinnedPlayers.delete(player);  //
    }

    
}
