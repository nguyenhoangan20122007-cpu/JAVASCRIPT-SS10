const teamHistory = [
  {
    name: "Messi",
    position: "Forward",
    nationality: "Argentina",
    seasons: {
      "2022-2023": { matches: 34, goals: 21, assists: 14, yellowCards: 3 },
      "2023-2024": { matches: 32, goals: 25, assists: 15, yellowCards: 2 },
      "2024-2025": { matches: 28, goals: 18, assists: 12, yellowCards: 1 },
    },
  },
  {
    name: "Ronaldo",
    position: "Forward",
    nationality: "Portugal",
    seasons: {
      "2022-2023": { matches: 38, goals: 28, assists: 8, yellowCards: 5 },
      "2023-2024": { matches: 35, goals: 30, assists: 10, yellowCards: 4 },
      "2024-2025": { matches: 30, goals: 22, assists: 9, yellowCards: 3 },
    },
  },
];

const generatePlayerSeasonReport = (playerName, teamHistory) => {
  const player = teamHistory.find(p => p.name === playerName);

  if (!player) {
    return "Không tìm thấy cầu thủ " + playerName;
  }

  const seasonKeys = Object.keys(player.seasons);
  const seasonValues = Object.values(player.seasons);

  // Gộp tính tổng trong 1 lần reduce
  const totals = seasonValues.reduce((acc, s) => {
    acc.totalMatches += s.matches;
    acc.totalGoals += s.goals;
    acc.totalAssists += s.assists;
    acc.totalYellowCards += s.yellowCards;
    return acc;
  }, {
    totalMatches: 0,
    totalGoals: 0,
    totalAssists: 0,
    totalYellowCards: 0
  });

  let bestSeasonKey = seasonKeys[0];

  seasonKeys.forEach(key => {
    const current = player.seasons[key];
    const best = player.seasons[bestSeasonKey];

    if (
      current.goals > best.goals ||
      (current.goals === best.goals && current.assists > best.assists)
    ) {
      bestSeasonKey = key;
    }
  });

  const bestSeasonData = player.seasons[bestSeasonKey];

  return {
    name: player.name,
    position: player.position,
    nationality: player.nationality,
    careerStats: {
      ...totals,
      averageGoalsPerMatch: +(totals.totalGoals / totals.totalMatches).toFixed(2),
      averageAssistsPerMatch: +(totals.totalAssists / totals.totalMatches).toFixed(2),
      bestSeason: {
        season: bestSeasonKey,
        goals: bestSeasonData.goals,
        assists: bestSeasonData.assists
      }
    }
  };
};

console.log(generatePlayerSeasonReport("Messi", teamHistory));