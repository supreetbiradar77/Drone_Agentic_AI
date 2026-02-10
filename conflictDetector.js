function detectConflicts(pilot, drone, mission) {
  let conflicts = [];
  let warnings = [];

  if (pilot.Status !== "Available")
    conflicts.push("Pilot not available");

  if (!pilot.Certifications?.includes(mission.RequiredSkills))
    conflicts.push("Certification mismatch");

  if (drone.Status === "Maintenance")
    conflicts.push("Drone in maintenance");

  if (pilot.Location !== drone.Location)
    warnings.push("Pilot & drone location mismatch");

  return { conflicts, warnings };
}

module.exports = detectConflicts;
