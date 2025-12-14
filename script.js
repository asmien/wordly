
// This function runs when the user submits the form
function searchWord(event) {

  // Stop the page from refreshing
  event.preventDefault();

  // Get the input value from the form
  var enteredWord = event.target.word.value;

  // Get the results div from the page
  var resultsDiv = document.getElementById("results");

  // Clear any previous results
  resultsDiv.innerHTML = "";

  // Check if the user typed anything
  if (enteredWord === "") {
    resultsDiv.innerHTML =
      "<p class='error'>Please enter a word.</p>";
    return;
  }

  // Show loading message while fetching data
  resultsDiv.innerHTML = "Loading...";

  // Build the API URL using the entered word
  var apiLink =
    "https://api.dictionaryapi.dev/api/v2/entries/en/" + enteredWord;

  // Send request to the Dictionary API
  fetch(apiLink)
    .then(function (response) {

      // Check if the response is successful
      if (response.ok === false) {
        resultsDiv.innerHTML =
          "<p class='error'>Word not found.</p>";
        return;
      }

      // Convert response to JSON
      return response.json();
    })
    .then(function (data) {

      // If no data is returned, stop the function
      if (data === undefined) {
        return;
      }

      // Get the first object from the API response
      var wordInfo = data[0];

      // Get the word text
      var wordText = wordInfo.word;

      // Get the meanings array
      var meaningsArray = wordInfo.meanings;

      // Get the first meaning
      var firstMeaning = meaningsArray[0];

      // Get part of speech
      var partOfSpeech = firstMeaning.partOfSpeech;

      // Get definitions array
      var definitionsArray = firstMeaning.definitions;

      // Get the first definition
      var definitionText = definitionsArray[0].definition;

      // Start building the output HTML
      var outputHtml = "";

      outputHtml += "<div class='result-box'>";
      outputHtml += "<h2>" + wordText + "</h2>";
      outputHtml +=
        "<p><strong>Part of Speech:</strong> " +
        partOfSpeech +
        "</p>";
      outputHtml +=
        "<p><strong>Definition:</strong> " +
        definitionText +
        "</p>";
      outputHtml += "</div>";

      // Display the result on the page
      resultsDiv.innerHTML = outputHtml;
    });
}

