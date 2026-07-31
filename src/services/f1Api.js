// Formula 1 Open APIs Service (Ergast F1 REST API & OpenF1)
const ERGAST_URL = 'https://ergast.com/api/f1';
const OPENF1_URL = 'https://api.openf1.org/v1';

// Fetch Current Season F1 Schedule & Race Results
export async function fetchF1Races(year = 'current') {
  try {
    const res = await fetch(`${ERGAST_URL}/${year}.json`);
    const data = await res.json();
    return data.MRData?.RaceTable?.Races || [];
  } catch (error) {
    console.error('Error fetching F1 schedule:', error);
    return [];
  }
}

// Fetch Current Driver Standings
export async function fetchF1DriverStandings() {
  try {
    const res = await fetch(`${ERGAST_URL}/current/driverStandings.json`);
    const data = await res.json();
    return data.MRData?.StandingsTable?.StandingsLists[0]?.DriverStandings || [];
  } catch (error) {
    console.error('Error fetching F1 driver standings:', error);
    return [];
  }
}

// Fetch Current Constructor / Team Standings
export async function fetchF1ConstructorStandings() {
  try {
    const res = await fetch(`${ERGAST_URL}/current/constructorStandings.json`);
    const data = await res.json();
    return data.MRData?.StandingsTable?.StandingsLists[0]?.ConstructorStandings || [];
  } catch (error) {
    console.error('Error fetching F1 constructor standings:', error);
    return [];
  }
}

// Fetch Latest Session Telemetry / Driver Positions from OpenF1 API
export async function fetchOpenF1Drivers() {
  try {
    const res = await fetch(`${OPENF1_URL}/drivers?session_key=latest`);
    const data = await res.json();
    return data || [];
  } catch (error) {
    console.error('Error fetching OpenF1 drivers:', error);
    return [];
  }
}
