const loading = document.getElementById("loading")
const caracterLength = document.getElementById("caracter-length")
const readingTimer = document.getElementById("reading-timer")
const text = document.getElementById("text")
const buttonEl = document.getElementById("button-el")


let data = []

buttonEl.addEventListener("click", function(){
   let removeSpace = text.value.trim()
   data.push(removeSpace)
   loading.textContent = removeSpace
   const lengtsh = removeSpace.length
   caracterLength.textContent = `${lengtsh} : caractors`
  let word = removeSpace.split(" ").filter(function(words){
     return  words !== ""
    


  })
  

  const raound = Math.ceil(word.length /200)

  readingTimer.textContent = `${raound} : min`
  console.log(raound)
  text.value = ""

})





// 1- pata text ya user
// 2 - hesabu characters
// 3 - hesabu words
// 4 - hesabu reading time 
// 5 - onyesha matokeo