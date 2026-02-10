# 🚁 Drone Operations Coordinator AI Agent

An AI-powered coordination system designed to assist drone operations teams in managing pilots, drones, and project assignments efficiently.  
The system integrates with Google Sheets as a lightweight database and provides a conversational interface for real-time operational queries.

---

## 🌟 Features

### ✅ Pilot Roster Management
- View available pilots
- Track pilot assignments
- Update pilot status (Available / Assigned / On Leave)
- Google Sheets sync (2-way)

### ✅ Drone Fleet Management
- Track drone availability
- Check maintenance status
- View drone capabilities and location

### ✅ Assignment Coordination
- Match pilots to projects based on:
  - Skills
  - Certifications
  - Location
  - Availability
- Suggest pilot-drone combinations

### ✅ Conflict Detection
- Certification mismatch alerts
- Maintenance conflicts
- Availability conflicts
- Location mismatch warnings

### ✅ Urgent Reassignment Support
- Detect urgent/high-priority missions
- Recommend alternate available pilots

### ✅ Conversational AI Interface
Users can ask:

- "Which pilots are available?"
- "Assign pilot for mission"
- "Show drone status"
- "Urgent mission assign"

---

## 🛠 Tech Stack

- Node.js
- Express.js
- Google Sheets API
- HTML/CSS frontend chat UI
- OpenAI API (optional conversational enhancement)

---

## 📊 Data Storage

Google Sheets used as database:

### PilotRoster
