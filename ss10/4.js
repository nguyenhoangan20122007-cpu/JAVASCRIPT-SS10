const players = [
{ name: "Messi", years: 18, salary: 100 },
{ name: "Ronaldo", years: 20, salary: 95 }, 
{ name: "Neymar", years: 12, salary: 90 }, 
{ name: "Mbappe", years: 7, salary: 85 }, 
{ name: "Haaland", years: 5, salary: 80 }, 
{ name: "Modric", years: 22, salary: 70 }, 
{ name: "Benzema", years: 19, salary: 75 }
];

const analyzeSalary = (minYears, teamPlayers) => {

    const eligiblePlayers = teamPlayers.filter(p => p.years >= minYears);

    let totalSalary = 0;
    let highestPaidPlayer = null;
    let lowestPaidPlayer = null;

    if (eligiblePlayers.length > 0) {

        totalSalary = eligiblePlayers.reduce((sum, p) => sum + p.salary, 0);

        highestPaidPlayer = eligiblePlayers.reduce(
            (max, p) => p.salary > max.salary ? p : max
        );

        lowestPaidPlayer = eligiblePlayers.reduce(
            (min, p) => p.salary < min.salary ? p : min
        );
    }

    return {
        totalSalary,
        highestPaidPlayer,
        lowestPaidPlayer
    };
};

console.log(analyzeSalary(10, players));
console.log(analyzeSalary(30, players));