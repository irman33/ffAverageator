import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PinnedPlayersComponent } from './pinned-players.component';

describe('PinnedPlayersComponent', () => {
  let component: PinnedPlayersComponent;
  let fixture: ComponentFixture<PinnedPlayersComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PinnedPlayersComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PinnedPlayersComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
