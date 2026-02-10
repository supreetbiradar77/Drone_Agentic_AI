const { getPilots, getDrones, getMissions, updatePilotStatus } = require("./sheets");

async function agentReply(msg) {
  const message = msg.toLowerCase();

  try {
    const pilots = await getPilots();
    const drones = await getDrones();
    const missions = await getMissions();

    // ========================
    // PILOT AVAILABILITY
    // ========================
   // ========================
// PILOT AVAILABILITY
// ========================
    if (
      message.includes("available") ||
      message.includes("free") ||
      message.includes("pilot available") ||
      message.includes("who is free") ||
      message.includes("any pilot free")
    ) {

      const availablePilots = pilots.filter(
        p => p.Status?.toLowerCase().trim() === "available"
      );

      if (!availablePilots.length)
        return "No pilots currently available.";

      return "Available pilots:\n" +
        availablePilots.map(p =>
          `${p.Name} (${p.Location})`
        ).join("\n");
    }


    // ========================
    // ASSIGNMENT
    // ========================
    if (
      message.includes("assign") ||
      message.includes("allocate") ||
      message.includes("match")
    ) {

      const mission = missions[0];

      const pilot = pilots.find(
        p => p.Status === "Available"
      );

      const drone = drones.find(
        d => d.Status === "Available"
      );

      if (!pilot)
        return "No available pilot.";

      if (!drone)
        return "No available drone.";

      return `
Assignment Suggestion:
Pilot → ${pilot.Name}
Drone → ${drone.Model}
Mission → ${mission.Project_id}
`;
    }

    // ========================
    // URGENT REASSIGNMENT
    // ========================
    if (
      message.includes("urgent") ||
      message.includes("emergency")
    ) {
      const urgentMission = missions.find(
        m => m.Priority?.toLowerCase() === "urgent"
      );

      const altPilot = pilots.find(
        p => p.Status === "Available"
      );

      if (!urgentMission)
        return "No urgent missions currently.";

      if (!altPilot)
        return "No alternate pilot available.";

      return `
Urgent Reassignment Suggestion:
Mission → ${urgentMission.Project_id}
Pilot → ${altPilot.Name}
`;
    }

    // ========================
    // HELP / DEFAULT
    // ========================
    return `
Try asking:

• Which pilots are available?
• Show drone status
• Assign pilot
• Urgent mission assign
• Mark Arjun on leave
`;

  } catch (err) {
    console.error(err);
    return "System error occurred.";
  }
}

module.exports = agentReply;
