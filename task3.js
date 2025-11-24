function tellFortune(jobTitle, geographicLocation, partnerName, numberOfChildren) {
    return `You will be a ${jobTitle} in ${geographicLocation}, and married to ${partnerName} with ${numberOfChildren} kids.`;
}
console.log(tellFortune('software engineer', 'Jordan', 'Alice', 3));


function calculateDogAge(puppyAge) {
    let dogYears = puppyAge * 7;
    return `Your doggie is ${dogYears} years old in dog years!`;
}

console.log(calculateDogAge(1));