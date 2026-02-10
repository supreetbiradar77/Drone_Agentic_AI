const { google } = require("googleapis");

// Google auth setup
const auth = new google.auth.GoogleAuth({
  keyFile: "credentials.json",
  scopes: ["https://www.googleapis.com/auth/spreadsheets"],
});

const sheets = google.sheets({
  version: "v4",
  auth,
});

// ===============================
// READ SHEET GENERIC FUNCTION
// ===============================
async function readSheet(range) {
  const res = await sheets.spreadsheets.values.get({
    spreadsheetId: process.env.SHEET_ID,
    range,
  });

  return res.data.values || [];
}

// ===============================
// CONVERT SHEET ROWS TO JSON
// ===============================
function toJSON(rows) {
  if (!rows.length) return [];

  const headers = rows[0].map(h => h.trim());

  return rows.slice(1).map(row => {
    let obj = {};
    headers.forEach((h, i) => {
      obj[h] = row[i] ? row[i].toString().trim() : "";
    });
    return obj;
  });
}

// ===============================
// PILOT DATA
// ===============================
async function getPilots() {
  const rows = await readSheet("PilotRoster!A:H");
  return toJSON(rows);
}

// ===============================
// DRONE DATA
// ===============================
async function getDrones() {
  const rows = await readSheet("DroneFleet!A:G");
  return toJSON(rows);
}

// ===============================
// MISSION DATA
// ===============================
async function getMissions() {
  const rows = await readSheet("Missions!A:H");
  return toJSON(rows);
}

// ===============================
// UPDATE PILOT STATUS (2-WAY SYNC)
// ===============================
async function updatePilotStatus(name, status) {
  const rows = await readSheet("PilotRoster!A:H");

  for (let i = 1; i < rows.length; i++) {
    if (rows[i][1]?.trim() === name.trim()) {
      await sheets.spreadsheets.values.update({
        spreadsheetId: process.env.SHEET_ID,
        range: `PilotRoster!F${i + 1}`,
        valueInputOption: "RAW",
        requestBody: {
          values: [[status]],
        },
      });

      return true;
    }
  }

  return false;
}

// ===============================
// EXPORT ALL FUNCTIONS
// ===============================
module.exports = {
  getPilots,
  getDrones,
  getMissions,
  updatePilotStatus,
};
