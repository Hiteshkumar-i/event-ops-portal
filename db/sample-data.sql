-- ============================================================================
-- Sample / seed data for the Event Operations Portal (event_ops)
-- Run AFTER schema.sql on a clean database.
-- ============================================================================
USE event_ops;

INSERT INTO venue (venue_id, venue_code, venue_name, address, city, capacity, facilities) VALUES
  (1, 'HALL-A', 'Main Hall A', 'LNT Campus, North Wing', 'Bengaluru', 200, 'Projector,WiFi,Stage'),
  (2, 'HALL-B', 'Seminar Hall B', 'LNT Campus, North Wing', 'Bengaluru', 80,  'Whiteboard,WiFi'),
  (3, 'AUD-1',  'Auditorium 1',  'LNT Campus, Main Block', 'Chennai',    500, 'PA System,Projector');

INSERT INTO event (event_id, event_code, event_name, event_type, start_date, end_date, description, event_status, event_capacity) VALUES
  (1, 'CONF-2026', 'LNT Tech Conference 2026', 'Conference', '2026-12-10', '2026-12-12', 'Annual internal technology conference', 'PUBLISHED', 5),
  (2, 'WS-2026',   'Safety Workshop 2026',      'Workshop',   '2026-12-15', '2026-12-15', 'Internal safety compliance workshop',  'DRAFT',     50);

INSERT INTO speaker (speaker_id, speaker_name, organisation, email, phone, expertise) VALUES
  (1, 'Dr. Anita Rao',   'LNT Construction', 'anita.rao@lnt.example',   '+91-90000-10001', 'AI & ML'),
  (2, 'Mr. Rajesh Kumar','LNT Construction', 'rajesh.kumar@lnt.example','+91-90000-20002', 'Structural Engineering');

INSERT INTO session (session_id, event_id, venue_id, speaker_id, session_title, start_date_time, end_date_time, session_capacity) VALUES
  (1, 1, 1, 1, 'Keynote: Future of Construction', '2026-12-10 09:00:00', '2026-12-10 10:00:00', 200),
  (2, 1, 2, 2, 'Workshop: Site Safety',           '2026-12-10 10:00:00', '2026-12-10 11:00:00', 80);

INSERT INTO registration (registration_id, event_id, attendee_name, attendee_email, phone, registration_date, registration_status, session_selection) VALUES
  (1, 1, 'Attendee 1', 'att1@lnt.example', '90000001', '2026-11-20', 'ACTIVE',    'Keynote'),
  (2, 1, 'Attendee 2', 'att2@lnt.example', '90000002', '2026-11-21', 'ACTIVE',    'Keynote'),
  (3, 1, 'Attendee 3', 'att3@lnt.example', '90000003', '2026-11-22', 'CANCELLED', 'Keynote');
