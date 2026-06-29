let zoo = [
    "https://www.torontozoo.com/img/1200/20181102105832166AfricanClawedFrog.jpg",
    "https://www.torontozoo.com/img/1200/20260113093855326IMG8273edit.jpg",
    "https://www.torontozoo.com/img/1200/20250825043828444AfricanSpurredTortoiseAdobeStock583226845.jpg",
    "https://www.torontozoo.com/img/1200/20180605035542897AldabraTortoise.jpg",
    "https://www.torontozoo.com/img/1200/20180606110833270BlackCrake.jpg",
    "https://www.torontozoo.com/img/1200/20180606112722677BlueBelliedRoller.jpg",
    "https://www.torontozoo.com/img/1200/20190302031403927GaboonViper.jpg",
    "https://www.torontozoo.com/img/1200/20190417015419675GreyNeckedCrownedCrane.jpg",
    "https://www.torontozoo.com/img/1200/20190417013144232Hammerkop.jpg",
    "https://www.torontozoo.com/img/1200/20190416033639288Colorfulcichlidfromlakemalawi.jpg",
    "https://www.torontozoo.com/img/1200/2025122503040223920230704IMG5816s.jpg",
    "https://www.torontozoo.com/img/1200/20260120025042420LeopardBushFishpublicdomainstock.jpg",
    "https://www.torontozoo.com/img/1200/20260120021609457Mantella202601081X2A6073.jpg",
    "https://www.torontozoo.com/img/1200/20190417030535753NakedMoleRat.jpg",
    "https://www.torontozoo.com/img/1200/20190417020851199Ngege.jpg",
    "https://www.torontozoo.com/img/1200/20190417021015792Nilesoftshelledturtle.jpg",
    "https://www.torontozoo.com/img/1200/20190821045058347PygmyHippoLoRes4.jpg",
    "https://www.torontozoo.com/img/1200/20260120011653605RadiatedTortoise.jpg",
    "https://www.torontozoo.com/img/1200/20190417023145530RedRiverHog.jpg",
    "https://www.torontozoo.com/img/1200/20190415031153910RingTailedLemur2.jpg",
    "https://www.torontozoo.com/img/1200/20190417025826460RoyalPython.jpg",
    "https://www.torontozoo.com/img/1200/20190417030955313SacredIbis.jpg",
    "https://www.torontozoo.com/img/1200/20190417034603195SlenderTailedMeerkat.jpg",
    "https://www.torontozoo.com/img/1200/20260109101904603KEN6413.jpg",
    "https://www.torontozoo.com/img/640/20190417034721018Speckledmousebird2.jpg",
    "https://www.torontozoo.com/img/640/20260120023117401SpiderTortoise1X2A8214.jpg",
    "https://www.torontozoo.com/img/640/20190417034809974StrawColouredFruitBat.jpg",
    "https://www.torontozoo.com/img/640/20260120021152310TomatoFrog202601081X2A6068.jpg",
    "https://www.torontozoo.com/img/640/20190417033714981VeiledCameleon.jpg",
    "https://www.torontozoo.com/images/animals/VPEater.jpg",
    "https://www.torontozoo.com/img/640/20190416035528815WestAfricanDwarfCrocodile.jpg",
    "https://www.torontozoo.com/img/640/20190417034113525Ngozigorillaawareness2.jpg",
    "https://www.torontozoo.com/img/1200/20190417021424539OliveBaboon2.jpg",
    "https://www.torontozoo.com/img/1200/20190417021617114Ostrich2.jpg",
    "https://www.torontozoo.com/img/1200/20190417023051262RedPanda2.jpg",
    "https://www.torontozoo.com/img/1200/20190415031302858RiverHippo.jpg",
    "https://www.torontozoo.com/img/640/20251215093330591lion1X2A9228.jpg",
    "https://www.torontozoo.com/img/640/20180605095023944Penguin1.jpg",
    "https://www.torontozoo.com/img/640/20180614091937872Cheetah.jpg",
    "https://www.torontozoo.com/img/640/20251215092349713commoneland.jpg",
    "https://www.torontozoo.com/img/1200/20260118121931738kudu58A1453crop.jpg",
    "https://www.torontozoo.com/img/1200/20221015104920593IMG5453.JPG",
    "https://www.torontozoo.com/img/1200/20190416033908252MarabouStork.jpg",
    "https://www.torontozoo.com/img/1200/202601061137108451X2A9670GiraffeMstari.jpg",
    "https://www.torontozoo.com/img/1200/20190415031911572SouthernGroundHornbill.jpg",
    "https://www.torontozoo.com/img/1200/20190415031547736hyena.jpg",
    "https://www.torontozoo.com/img/1200/20190415030140993Wharthog.jpg",
    "https://www.torontozoo.com/img/1200/20260325114453339watusi.jpg",
    "https://www.torontozoo.com/img/1200/20190416034825481WhiteRhino.jpg",
    "https://www.torontozoo.com/img/1200/20190302031958911WhiteBreastedCormorant.JPG",
    "https://www.torontozoo.com/img/1200/20190302032352927WhiteHeadedVulture.jpg,"
]

let btns = document.querySelectorAll(".btn")
let n = 0
let ids =[]
let level=[]
btns.forEach((elem) => {
    elem.addEventListener("click", (item) => {
       
            document.getElementById("root").innerHTML=" "
        
        if (item.target.innerHTML == "Level 1") {
            n = 3
        }


        else if (item.target.innerHTML == "Level 2") {
            n = 4
        }
        else if (item.target.innerHTML == "Level 3") {
            n = 5
        }
        else if (item.target.innerHTML == "Level 4") {
            n = 6
        }
        zoo=zoo.sort((a,b)=>0.5 - Math.random())
        level=[]
        for(let j=0;j<n;j++){
        level.push(zoo[j])
        level.push(zoo[j])}
        level=level.sort((a,b)=>0.5 - Math.random())
        for (let i = 0; i < n * 2; i++) {
            let box = document.createElement("div")
            box.className="col"
            let nkar = document.createElement("img")
            nkar.src = "https://upload.wikimedia.org/wikipedia/commons/thumb/4/46/Question_mark_%28black%29.svg/250px-Question_mark_%28black%29.svg.png"
            nkar.id="id"+i
            nkar.onclick=()=>{
            nkar.src=level[i]
                if(ids.length<2){
                ids.push(nkar.id)
                console.log(ids)
            }
            if(ids.length==2){
            setTimeout(()=>{


            if(document.getElementById(ids[0]).src != document.getElementById(ids[1]).src){


            document.getElementById(ids[0]).src="https://upload.wikimedia.org/wikipedia/commons/thumb/4/46/Question_mark_%28black%29.svg/250px-Question_mark_%28black%29.svg.png"
             document.getElementById(ids[1]).src="https://upload.wikimedia.org/wikipedia/commons/thumb/4/46/Question_mark_%28black%29.svg/250px-Question_mark_%28black%29.svg.png"
               } ids=[]
                },500)
            }
            }
            box.append(nkar)

            document.getElementById("root").append(box)
            document.getElementById("root").style=`width:${130*n}px`


        }
        console.log(n)
    })
})
// for(let i=1; i<=10; i++){ 
         
//     for(let y=1; y<=10;y++){      
//      let box = document.createElement("div")
         
//     box.innerHTML=`${i}*${y}=${i*y}`
//             document.getElementById("row").append(box)
//     }
    
// }