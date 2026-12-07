
async function searchWebsite() {

    // Get what the visitor typed
    let input = document.getElementById("searchInput").value.toLowerCase().trim();

    // Get the results container
    let results = document.getElementById("searchResults");

    // List all website pages
    let pages = [
        { file: "index.html", title: "Introduction" },
        { file: "Howwemet.html", title: "How We Met" },
        { file: "WhereIwentwrong.html", title: "Where I Went Wrong"}
    ];

    // Clear previous results
    results.innerHTML = "";

    // Check for empty search
    if (input === "") {
        results.textContent = "Please enter something to search.";
        return;
    }

    // Track the number of results
    let foundResults = 0;

    // Search through each webpage
    for (let page of pages) {

        try {

            // Load the webpage
            let response = await fetch(page.file);

            if (!response.ok) {
                throw new Error("Could not load " + page.file);
            }

            // Read webpage HTML
            let html = await response.text();

            // Convert HTML into readable document
            let parser = new DOMParser();
            let documentPage = parser.parseFromString(html, "text/html");

            // Get webpage text
            let pageText = documentPage.body.textContent.toLowerCase();

            // Check whether the search term exists
            if (pageText.includes(input)) {

                foundResults++;

                // Create clickable result
                let link = document.createElement("a");

                link.href = page.file;
                link.textContent = page.title;

                // Add result to webpage
                results.appendChild(link);
                results.appendChild(document.createElement("br"));
            }

        } catch (error) {

            console.error("Search error:", error);

        }
    }

    // Display message if nothing was found
    if (foundResults === 0) {

        results.textContent = "No results found. Try another word.";

    }

    else {

        let message = document.createElement("p");

        message.textContent = foundResults + " page(s) found!";

        results.prepend(message);

    }

}

