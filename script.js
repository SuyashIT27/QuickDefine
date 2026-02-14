let givenWord = document.getElementById("inputData");
let enterButton = document.getElementById("enterBtn");
let outGivenWord = document.getElementById("givenWord");
let meaning = document.getElementById("meaning");
let example = document.getElementById("example");
let audio1 = document.getElementById("audio");
let synonyms = document.getElementById("synonyms");
let antonyms = document.getElementById("antonyms");
let url = "https://api.dictionaryapi.dev/api/v2/entries/en/";
enterButton.addEventListener("click", async () => {
  let word = givenWord.value.trim();
  if (!word) {
    alert("Please enter the word!");
    return;
  }
  url = `https://api.dictionaryapi.dev/api/v2/entries/en/${word}`;
  let GetData = await fetchData(url);
  if (!GetData) {
    audio1.src = "";
    meaning.innerText = "Meaning is not found";
    example.innerText = "Example is not found";
    antonyms.innerText = "Antonyms is not found";
    synonyms.innerText = "Synonyms is not found";
    return;
  }
  outGivenWord.innerText = givenWord.value;
  //Taking data from api
  audio1.src = GetData.audio;
  meaning.innerText = GetData.meaning;
  example.innerText = GetData.example;
  antonyms.innerText = GetData.antonymsOutput;
  synonyms.innerText = GetData.synonymsOutput;
});
async function fetchData(EnterURL) {
  try {
    let data = await fetch(EnterURL);
    if (!data.ok) {
      throw new Error();
    }
    let jsonData = await data.json();
    console.log(jsonData);
    //Geeting the data
    let audio = jsonData[0].phonetics[0].audio;
    let meaning =
      jsonData[0]?.meanings[0]?.definitions[0]?.definition ||
      "No Meaning is found";
    let example =
      jsonData[0]?.meanings[0]?.definitions[0]?.example ||
      "No example is found";
    let antonymsOutput =
      jsonData[0]?.meanings[0]?.definitions[0]?.antonyms[0] ||
      "Antonyms not found";
    let synonymsOutput =
      jsonData[0]?.meanings[0]?.definitions[0]?.synonyms[0] ||
      "Synonyms not found";

    console.log(meaning);
    console.log(audio);
    console.log(example);
    console.log(antonymsOutput);
    return { audio, meaning, example, antonymsOutput, synonymsOutput };
  } catch (error) {
    return null;
  }
}
