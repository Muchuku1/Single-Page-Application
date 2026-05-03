How the Single Page Application works

This is a Single Page Application that sends a request to the Dictionary API and gets the definition of the word serched for. The link to the deployed app is attached below:

https://muchuku1.github.io/Single-Page-Application/


User Instructions
1. The user enters a word in the search bar.
2. The app sends a request to the Dictionary API:
   
   https://api.dictionaryapi.dev/api/v2/entries/en/{word}
   
3. The response is parsed and displayed:
   - Definitions
   - Examples
   - Pronunciation audio (if available)
4. Users can save words to a local list.




Note: 

The Audio Feature

If available, the app retrieves pronunciation audio from the API and plays it using the computer's audio system.
Some words don't have audio therefore 'No audio available' will be displayed

Word Not Found error
The page will also display 'Word Not found' if such a word isn't found in the API but most common words are available.

