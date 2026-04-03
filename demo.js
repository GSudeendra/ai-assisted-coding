//function to calculate area of circle

function calculateArea(radius) {
    if (radius < 0) {
        return "Radius cannot be negative.";
    }
    return Math.PI * Math.pow(radius, 2);
}

// Example usage:
const radius = 5;
const area = calculateArea(radius);
console.log(`The area of a circle with radius ${radius} is: ${area.toFixed(2)}`);


//function to fetch data from API
async function fetchData(url) {
    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        return data;
    } catch (error) {
        console.error("Error fetching data:", error);
        throw error;
    }
}