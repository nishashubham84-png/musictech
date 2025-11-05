console.log('lets write the java script')

let currentSong = new Audio();

let songs;


function secondsToMinutesSeconds(seconds) {
   if (isNaN(seconds) || seconds < 0) {
      return "invalid input";
   }

   const minutes = Math.floor(seconds / 60);
   const remainingSeconds = Math.floor(seconds % 60);

   const formattedMinutes = String(minutes).padStart(2, "0");
   const formattedSeconds = String(remainingSeconds).padStart(2, "0");

   return `${formattedMinutes} : ${formattedSeconds}`;
}


async function getSongs() {
   let a = await fetch("Songs")
   let response = await a.text();
   console.log(response)
   let div = document.createElement("div")
   div.innerHTML = response;
   let as = div.getElementsByTagName("a")
   let songs = []
   for (let index = 0; index < as.length; index++) {
      const element = as[index];
      if (element.href.endsWith(".mp3")) {
         songs.push(element.href.split("/Songs/")[1])
      }
   }
   return songs


}

const playMusic = (song, pause = false) => {
   currentSong.src = "/Songs/" + song

   if (!pause) {
      currentSong.play()
      play.src = "pause.svg"
   }
   document.querySelector(".songinfo").innerHTML = decodeURI(song)
   document.querySelector(".songtime").innerHTML = "00:00 // 00:00"
}
async function main() {

   songs = await getSongs()

   playMusic(songs[0], true)

   let songUL = document.querySelector(".songs-list").getElementsByTagName("ul")[0]

   for (const song of songs) {
      songUL.innerHTML = songUL.innerHTML + `<li> <img class="invert img-1" src="song.svg" alt="">
                        <div class="info">                      
                            <div> ${song.replaceAll("%20", " ")}</div>
                            <div>Shubham</div>
                        </div>
                        <div class="Playnow flex a-1" >
                            <span>Play Now</span>
                        <img class="invert img-1 " src="play.svg" alt="">
                    </div> </li>`;

   }


   Array.from(document.querySelector(".songs-list").getElementsByTagName("li")).forEach(e => {

      e.addEventListener("click", element => {
         console.log(e.querySelector(".info").firstElementChild.innerHTML)
         playMusic(e.querySelector(".info").firstElementChild.innerHTML.trim())
      })
   })


   play.addEventListener("click", () => {
      if (currentSong.paused) {
         currentSong.play()
         play.src = "pause.svg"
      }
      else {
         currentSong.pause()
         play.src = "play.svg"
      }
   })

   currentSong.addEventListener("timeupdate", () => {
      console.log(currentSong.currentTime, currentSong.duration);
      document.querySelector(".songtime").innerHTML =
         `${secondsToMinutesSeconds(currentSong.currentTime)} / 
   ${secondsToMinutesSeconds(currentSong.duration)}`
      document.querySelector(".circle").style.left = (currentSong.currentTime /
         currentSong.duration) * 100 + "%"

   })

   // Add eventlisterner to the bar

   document.querySelector(".seekbar").addEventListener("click", e => {
      let parcent = (e.offsetX / e.target.getBoundingClientRect().width) * 100;
      document.querySelector(".circle").style.left = parcent + "%";
      currentSong.currentTime = ((currentSong.duration) * parcent) / 100
   })




   document.querySelector(".hamburger").addEventListener("click", () => {
      document.querySelector(".left").style.left = "0"
   })


   // add event listner to the cross svg an cross svg -2 
   document.querySelector(".cross").addEventListener("click", () => {
      document.querySelector(".left").style.left = "-100%"
   })


   document.querySelector(".cross-2").addEventListener("click", () => {
      document.querySelector(".buttons").style.top = "-30%"
   })



   // add event listner to the hamurger-2
   document.querySelector(".hamburger-2").addEventListener("click", () => {
      document.querySelector(".buttons").style.top = "69px"


   })

// add event listner to the searhbar

document.querySelector(".search1").addEventListener("click", () => {
      document.querySelector(".search").style.width = "156.6px"
   })


document.querySelector(".search1").addEventListener("click", () => {
      document.querySelector(".cross-3").style.display = "block"
   })


document.querySelector(".cross-3").addEventListener("click", () => {
      document.querySelector(".search").style.width = "38px"
   })

document.querySelector(".cross-3").addEventListener("click", () => {
      document.querySelector(".cross-3").style.display = "none"
   })

document.querySelector(".search1").addEventListener("click", () => {
      document.querySelector(".text-2").style.display = "block"
   })

document.querySelector(".cross-3").addEventListener("click", () => {
      document.querySelector(".text-2").style.display = "none"
   })









   // add event listener to the next and  reverse svg or button

   reverse.addEventListener("click", () => {
      console.log("Reverse clicked")
      console.log(currentSong)
      let index = songs.indexOf(currentSong.src.split("/").slice(-1)[0])
      console.log(songs, index)
      if ((index - 1) >= 0)
         playMusic(songs[index - 1])
   })


   next.addEventListener("click", () => {
      currentSong.pause()
      console.log("Next clicked")
      let index = songs.indexOf(currentSong.src.split("/").slice(-1)[0])
      if ((index + 1) < songs.length - 1){
         playMusic(songs[index + 1])
      }
   })


    
   //  add event listner to the volume icon / button




}
main()
