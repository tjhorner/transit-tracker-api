-- migrate:up

-- Alternate trip ID that a feed's GTFS-RT trip updates may use instead of trip_id.
-- Populated from the column named by the realtimeTripIdColumn quirk.
ALTER TABLE trips ADD COLUMN realtime_trip_id text;

-- migrate:down

ALTER TABLE trips DROP COLUMN realtime_trip_id;
