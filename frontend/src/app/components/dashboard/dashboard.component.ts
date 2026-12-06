import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { DashboardService } from '../../services/dashboard.service';
import { DashboardSummary } from '../../models';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <h2 class="mb-3">Operations Dashboard</h2>

    <div class="row g-3 mb-4">
      <div class="col-6 col-md-3"><div class="card stat-card p-3"><div class="text-muted small">Venues</div><div class="fs-3 fw-bold">{{ s?.venueCount ?? 0 }}</div></div></div>
      <div class="col-6 col-md-3"><div class="card stat-card p-3"><div class="text-muted small">Events</div><div class="fs-3 fw-bold">{{ s?.eventCount ?? 0 }}</div></div></div>
      <div class="col-6 col-md-3"><div class="card stat-card p-3"><div class="text-muted small">Speakers</div><div class="fs-3 fw-bold">{{ s?.speakerCount ?? 0 }}</div></div></div>
      <div class="col-6 col-md-3"><div class="card stat-card p-3"><div class="text-muted small">Sessions</div><div class="fs-3 fw-bold">{{ s?.sessionCount ?? 0 }}</div></div></div>
      <div class="col-6 col-md-3"><div class="card stat-card p-3"><div class="text-muted small">Registrations</div><div class="fs-3 fw-bold">{{ s?.registrationCount ?? 0 }}</div></div></div>
      <div class="col-6 col-md-3"><div class="card stat-card p-3"><div class="text-muted small">Active</div><div class="fs-3 fw-bold text-success">{{ s?.activeRegistrationCount ?? 0 }}</div></div></div>
      <div class="col-6 col-md-3"><div class="card stat-card p-3"><div class="text-muted small">Cancelled</div><div class="fs-3 fw-bold text-danger">{{ s?.cancelledRegistrationCount ?? 0 }}</div></div></div>
    </div>

    <div class="row g-3">
      <div class="col-lg-7">
        <div class="card">
          <div class="card-header fw-semibold">Upcoming Events</div>
          <div class="card-body p-0">
            @if (s && s.upcomingEvents.length) {
              <table class="table table-hover mb-0">
                <thead><tr><th>Code</th><th>Name</th><th>Start</th><th>End</th><th>Registered</th><th>Capacity</th></tr></thead>
                <tbody>
                  @for (e of s.upcomingEvents; track e.eventId) {
                    <tr>
                      <td><a routerLink="/events">{{ e.eventCode }}</a></td>
                      <td>{{ e.eventName }}</td>
                      <td>{{ e.startDate }}</td>
                      <td>{{ e.endDate }}</td>
                      <td>{{ e.activeCount }}</td>
                      <td>{{ e.eventCapacity }}</td>
                    </tr>
                  }
                </tbody>
              </table>
            } @else {
              <p class="p-3 text-muted mb-0">No upcoming published events.</p>
            }
          </div>
        </div>
      </div>
      <div class="col-lg-5">
        <div class="card">
          <div class="card-header fw-semibold">Events by Status</div>
          <div class="card-body">
            @if (s && statusKeys.length) {
              @for (k of statusKeys; track k) {
                <div class="mb-2">
                  <div class="d-flex justify-content-between"><span class="status-pill status-{{k}}">{{ k }}</span><span class="fw-bold">{{ s.eventsByStatus[k] }}</span></div>
                </div>
              }
            } @else {
              <p class="text-muted mb-0">No events yet.</p>
            }
          </div>
        </div>
      </div>
    </div>
  `
})
export class DashboardComponent implements OnInit {
  s?: DashboardSummary;
  statusKeys: string[] = [];
  constructor(private ds: DashboardService) {}
  ngOnInit(): void {
    this.ds.summary().subscribe({
      next: (d) => { this.s = d; this.statusKeys = Object.keys(d.eventsByStatus || {}); },
      error: (e) => console.error(e)
    });
  }
}
