
// ==========================================================
// TONY APLIN - PERSONAL WEBSITE
// JAVASCRIPT APPLICATION
// ==========================================================


// ==========================================================
// SECTION 1: LOAD SKEGNESS MASTERS LEADERBOARD
// ==========================================================

async function loadSkegnessLeaderboard() {

    // Identify the HTML elements we want to update.

    const tableBody = document.getElementById(
        "leaderboard-body"
    );

    const status = document.getElementById(
        "leaderboard-status"
    );

    const title = document.getElementById(
        "leaderboard-title"
    );

    // Stop if we are not on the leaderboard page.

    if (!tableBody || !status || !title) {
        return;
    }

    try {

        // ==================================================
        // SECTION 1.1: RETRIEVE JSON DATA
        // ==================================================

        const response = await fetch(
            "../data/skegness_leaderboard.json"
        );

        if (!response.ok) {
            throw new Error("Unable to load leaderboard.");
        }

        const leaderboard = await response.json();


        // ==================================================
        // SECTION 1.2: CLEAR EXISTING TABLE DATA
        // ==================================================

        tableBody.replaceChildren();


        // ==================================================
        // SECTION 1.3: CHECK FOR AVAILABLE RESULTS
        // ==================================================

        if (leaderboard.length === 0) {

            status.textContent = "No results available.";

            return;

        }


        // ==================================================
        // SECTION 1.4: UPDATE TOURNAMENT INFORMATION
        // ==================================================

        // Retrieve the tournament year.

        const tournamentYear = leaderboard[0].year;

        // Update the leaderboard heading.

        title.textContent =
            "Skegness Masters " + tournamentYear;

        // Display the total number of players.

        status.textContent =
            leaderboard.length + " players";


        // ==================================================
        // SECTION 1.5: GENERATE LEADERBOARD ROWS
        // ==================================================

        // Loop through every player in the JSON file.

        leaderboard.forEach(player => {

            // Create a new HTML table row.

            const row = document.createElement("tr");

            // Define the values for each column.

            const values = [
                player.place,
                player.name,
                player.day_1,
                player.day_2,
                player.points
            ];

            // Create a table cell for each value.

            values.forEach(value => {

                const cell = document.createElement("td");

                cell.textContent = value ?? "-";

                row.appendChild(cell);

            });

            // Add the completed row to the leaderboard.

            tableBody.appendChild(row);

        });


        // ==================================================
        // SECTION 1.6: CONFIRM SUCCESS
        // ==================================================

        console.log("Leaderboard loaded successfully!");

        console.table(leaderboard);


    } catch (error) {

        // ==================================================
        // SECTION 1.7: ERROR HANDLING
        // ==================================================

        status.textContent =
            "Unable to load tournament results.";

        console.error("Leaderboard error:", error);

    }

}


// ==========================================================
// SECTION 2: INITIALISE APPLICATION
// ==========================================================

// Run the function when the HTML page has finished loading.

document.addEventListener(
    "DOMContentLoaded",
    loadSkegnessLeaderboard
);


// ==========================================================
// END OF JAVASCRIPT APPLICATION
// ==========================================================
