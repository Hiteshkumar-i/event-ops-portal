import { Routes } from '@angular/router';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { VenueListComponent } from './components/venues/venue-list.component';
import { EventListComponent } from './components/events/event-list.component';
import { SpeakerListComponent } from './components/speakers/speaker-list.component';
import { SessionTimetableComponent } from './components/sessions/session-timetable.component';
import { RegistrationListComponent } from './components/registrations/registration-list.component';

export const routes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  { path: 'dashboard', component: DashboardComponent, title: 'Dashboard | Event Ops' },
  { path: 'venues', component: VenueListComponent, title: 'Venues | Event Ops' },
  { path: 'events', component: EventListComponent, title: 'Events | Event Ops' },
  { path: 'speakers', component: SpeakerListComponent, title: 'Speakers | Event Ops' },
  { path: 'sessions', component: SessionTimetableComponent, title: 'Sessions | Event Ops' },
  { path: 'registrations', component: RegistrationListComponent, title: 'Registrations | Event Ops' },
  { path: '**', redirectTo: 'dashboard' }
];
