const player = {
    name: "De Bruyne",
    position: "Midfielder",
    goals: 8,
    assists: 25,
    matchesPlayed: 35
};

const addPerformanceScore = (playerObj) => {
    const performancePerMatch =
        (playerObj.goals + playerObj.assists) / playerObj.matchesPlayed;

    if (performancePerMatch > 1) {
        playerObj.isKeyPlayer = true;
    } else {
        playerObj.isKeyPlayer = false;
    }

    console.log("Name: " + playerObj.name);
    console.log("Position:" + playerObj.position);
    console.log("Goals:" + playerObj.goals);
    console.log("Matches Played:" + playerObj.matchesPlayed);
    console.log("Performance Per Match:" + performancePerMatch);
    console.log("Is Key Player:" + playerObj.isKeyPlayer);
};

addPerformanceScore(player);