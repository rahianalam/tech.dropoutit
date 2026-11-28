-- Live sessions are 15, 25, 35 or 60 minutes, never longer than 60.
-- Move old schedule rules to the nearest allowed length that is not longer.
UPDATE "AvailabilityRule" SET "slotMinutes" = CASE
  WHEN "slotMinutes" >= 60 THEN 60
  WHEN "slotMinutes" >= 35 THEN 35
  WHEN "slotMinutes" >= 25 THEN 25
  ELSE 15
END
WHERE "slotMinutes" NOT IN (15, 25, 35, 60);
