document.getElementById('searchButton').addEventListener('click', function() {
    const topic = document.getElementById('topicInput').value.trim();

    if (topic) {
        // Redirect to the next page with the topic in the URL as a query parameter
        window.location.href = `nextPage.html?topic=${encodeURIComponent(topic)}`;
    } else {
        alert('Please enter a topic.');
    }
});