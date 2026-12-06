import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  template: `
    <nav class="navbar navbar-expand-lg app-header shadow-sm">
      <div class="container-fluid">
        <a class="navbar-brand text-white fw-bold" routerLink="/dashboard">
          <span class="me-1">&#127881;</span> Event Ops Portal
          <small class="d-block fw-normal" style="font-size:.7rem;opacity:.85">LNT Construction &middot; Internal</small>
        </a>
        <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#nav">
          <span class="navbar-toggler-icon"></span>
        </button>
        <div class="collapse navbar-collapse" id="nav">
          <ul class="navbar-nav ms-auto">
            <li class="nav-item"><a class="nav-link text-white" routerLink="/dashboard" routerLinkActive="active">Dashboard</a></li>
            <li class="nav-item"><a class="nav-link text-white" routerLink="/venues" routerLinkActive="active">Venues</a></li>
            <li class="nav-item"><a class="nav-link text-white" routerLink="/events" routerLinkActive="active">Events</a></li>
            <li class="nav-item"><a class="nav-link text-white" routerLink="/speakers" routerLinkActive="active">Speakers</a></li>
            <li class="nav-item"><a class="nav-link text-white" routerLink="/sessions" routerLinkActive="active">Sessions</a></li>
            <li class="nav-item"><a class="nav-link text-white" routerLink="/registrations" routerLinkActive="active">Registrations</a></li>
          </ul>
        </div>
      </div>
    </nav>
  `
})
export class NavbarComponent {}
