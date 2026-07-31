// TheSportsDB API Service (Free API Key: 3)
const BASE_URL = 'https://www.thesportsdb.com/api/v1/json/3';

// League IDs mapping for top tournaments across 7 sports & World Cups
export const LEAGUES_MAP = {
  Cricket: [
    { id: '4481', name: 'Indian Premier League (IPL)', country: 'India' },
    { id: '4480', name: 'ICC Men Cricket World Cup', country: 'International' },
    { id: '4930', name: 'ICC T20 World Cup', country: 'International' },
    { id: '4534', name: 'The Ashes', country: 'England / Australia' }
  ],
  Football: [
    { id: '4328', name: 'English Premier League', country: 'England' },
    { id: '4480', name: 'FIFA World Cup', country: 'International' },
    { id: '4335', name: 'UEFA Champions League', country: 'Europe' },
    { id: '4331', name: 'German Bundesliga', country: 'Germany' },
    { id: '4332', name: 'Italian Serie A', country: 'Italy' }
  ],
  Basketball: [
    { id: '4387', name: 'NBA', country: 'USA' },
    { id: '4539', name: 'FIBA Basketball World Cup', country: 'International' },
    { id: '4388', name: 'EuroLeague Basketball', country: 'Europe' }
  ],
  Volleyball: [
    { id: '4880', name: 'FIVB Volleyball Nations League', country: 'International' },
    { id: '4881', name: 'FIVB Volleyball World Championship', country: 'International' },
    { id: '4900', name: 'CEV Champions League Volleyball', country: 'Europe' }
  ],
  Hockey: [
    { id: '4380', name: 'NHL (Ice Hockey)', country: 'USA / Canada' },
    { id: '4920', name: 'FIH Hockey World Cup', country: 'International' },
    { id: '4921', name: 'FIH Pro League', country: 'International' }
  ],
  Kabaddi: [
    { id: '5001', name: 'Pro Kabaddi League (PKL)', country: 'India' },
    { id: '5002', name: 'Kabaddi World Cup', country: 'International' }
  ],
  Formula1: [
    { id: '4370', name: 'Formula 1 Grand Prix', country: 'International' }
  ]
};

// Fetch live and recent events for a given sport or league
export async function fetchLeagueEvents(leagueId) {
  try {
    const nextRes = await fetch(`${BASE_URL}/eventsnext.php?id=${leagueId}`);
    const nextData = await nextRes.json();
    
    const lastRes = await fetch(`${BASE_URL}/eventslast.php?id=${leagueId}`);
    const lastData = await lastRes.json();

    return {
      upcoming: nextData.events || [],
      recent: lastData.results || []
    };
  } catch (error) {
    console.error(`Error fetching events for league ${leagueId}:`, error);
    return { upcoming: [], recent: [] };
  }
}

// Fetch League Table / Standings
export async function fetchLeagueTable(leagueId, season = '2025-2026') {
  try {
    const res = await fetch(`${BASE_URL}/lookuptable.php?l=${leagueId}&s=${season}`);
    const data = await res.json();
    return data.table || [];
  } catch (error) {
    console.error(`Error fetching table for league ${leagueId}:`, error);
    return [];
  }
}

// Fetch Team Details & Squad
export async function fetchTeamDetails(teamId) {
  try {
    const teamRes = await fetch(`${BASE_URL}/lookupteam.php?id=${teamId}`);
    const teamData = await teamRes.json();

    const playersRes = await fetch(`${BASE_URL}/lookup_all_players.php?id=${teamId}`);
    const playersData = await playersRes.json();

    return {
      team: teamData.teams ? teamData.teams[0] : null,
      squad: playersData.player || []
    };
  } catch (error) {
    console.error(`Error fetching team ${teamId}:`, error);
    return { team: null, squad: [] };
  }
}

// Fetch Player Details
export async function fetchPlayerDetails(playerId) {
  try {
    const res = await fetch(`${BASE_URL}/lookupplayer.php?id=${playerId}`);
    const data = await res.json();
    return data.players ? data.players[0] : null;
  } catch (error) {
    console.error(`Error fetching player ${playerId}:`, error);
    return null;
  }
}

// Search Teams and Players
export async function searchSportsDB(query) {
  try {
    const teamsRes = await fetch(`${BASE_URL}/searchteams.php?t=${encodeURIComponent(query)}`);
    const teamsData = await teamsRes.json();

    const playersRes = await fetch(`${BASE_URL}/searchplayers.php?p=${encodeURIComponent(query)}`);
    const playersData = await playersRes.json();

    return {
      teams: teamsData.teams || [],
      players: playersData.player || []
    };
  } catch (error) {
    console.error(`Error searching SportsDB for ${query}:`, error);
    return { teams: [], players: [] };
  }
}
