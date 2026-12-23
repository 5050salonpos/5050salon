let imgFade="images/fade.jpg";
let imgBrush="images/brush.jpg";
let imgChiskop="images/chiskop.jpg";
let imgBeard="images/beard.jpg";
let imgTrim="images/trimming.jpg";
let imgDye="images/dye.jpg";
let imgMohawk="images/mohawk.jpg";
let imgBleach="images/bleach.jpg";
let imgColour="images/colour.jpg";
let imgKids="images/kids.jpg";
let imgKidsFade="images/kids-fade.jpg";
let imgSofn="images/softnfree.jpg";
let imgEasy="images/easywaves.jpg";
let imgRestore="images/restore.jpg";
let imgFree="images/freeflow.jpg";
let imgDark="images/darkandlovely.jpg";
let imgJustKids="images/justforkids.jpg";
let imgBlow="images/blowout.jpg";
let imgBlack="images/blackvelvet.jpg";
let imgStep="images/Step1.jpg";
let imgWash="images/hairwash.jpg";
let imgTreatment="images/treatment.jpg";
let imgRelax=imgSofn;
let imgBarber=imgFade;
let imgHair=imgSofn;
let imgBraids=imgSofn;

let defaultStyles=[
{name:"Adult Cut / Fade",price:50,cat:"Adult",img:imgFade},
{name:"Adult Brush",price:40,cat:"Adult",img:imgBrush},
{name:"Adult Chiskop",price:40,cat:"Adult",img:imgChiskop},
{name:"Beard Shave",price:15,cat:"Adult",img:imgBeard},
{name:"Adult Trimming",price:20,cat:"Adult",img:imgTrim},
{name:"Cut and Dye Tapper Fade",price:80,cat:"Adult",img:imgFade},
{name:"Cut and Dye Mohawk",price:80,cat:"Adult",img:imgMohawk},
{name:"Cut and Dye Short Hair",price:70,cat:"Adult",img:imgDye},
{name:"Cut and Bleach",price:120,cat:"Adult",img:imgBleach},
{name:"Cut and Dye Colour",price:180,cat:"Adult",img:imgColour},
{name:"Cut and Dye Grey White",price:200,cat:"Adult",img:imgBleach},
{name:"Kids Cut / Fade",price:40,cat:"Kids",img:imgKidsFade},
{name:"Kids Brush",price:40,cat:"Kids",img:imgKids},
{name:"Kids Chiskop",price:40,cat:"Kids",img:imgKids},
{name:"Kids Trimming",price:15,cat:"Kids",img:imgKidsFade},
{name:"Kids Cut and Dye Short",price:60,cat:"Kids",img:imgDye},
{name:"Kids Cut and Dye Mohawk Tapper",price:70,cat:"Kids",img:imgMohawk},
{name:"Sofn Free",price:120,cat:"Hair Relax",img:imgSofn},
{name:"Easy Waves",price:120,cat:"Hair Relax",img:imgEasy},
{name:"Restore",price:120,cat:"Hair Relax",img:imgRestore},
{name:"Free Flow",price:100,cat:"Hair Relax",img:imgFree},
{name:"Dark and Lovely",price:120,cat:"Hair Relax",img:imgDark},
{name:"Dark and Lovely No-Lye",price:150,cat:"Hair Relax",img:imgDark},
{name:"Just For Kids",price:100,cat:"Hair Relax",img:imgJustKids},
{name:"Afro Blow",price:100,cat:"Hair Relax",img:imgBlow},
{name:"Black Velvet",price:100,cat:"Hair Relax",img:imgBlack},
{name:"Step 1",price:80,cat:"Hair Relax",img:imgStep},
{name:"Hair Wash",price:60,cat:"Hair Relax",img:imgWash},
{name:"Hair Treatment",price:80,cat:"Hair Relax",img:imgTreatment}
];

function getStyles(){
let saved=localStorage.getItem("styles");
let version=localStorage.getItem("stylesVersion");
if(!saved || version!="50salon-v7"){
localStorage.setItem("styles",JSON.stringify(defaultStyles));
localStorage.setItem("stylesVersion","50salon-v7");
return defaultStyles;
}
return JSON.parse(saved);
}

function saveStyles(list){
localStorage.setItem("styles",JSON.stringify(list));
localStorage.setItem("stylesVersion","50salon-v7");
}

function getData(key){
try{
return JSON.parse(localStorage.getItem(key) || "[]");
}catch(e){
return [];
}
}

function saveData(key,list){
localStorage.setItem(key,JSON.stringify(list));
}

function clearOldAppointments(){
if(localStorage.getItem("appsCleaned50")){
return;
}
let oldNames=["Walk-in Client","Regular Client","Kids Client"];
let keys=["apps","appointments"];
keys.forEach(function(key){
let list=getData(key);
let cleaned=list.filter(function(a){
return oldNames.indexOf(a.name)<0;
});
saveData(key,cleaned);
});
localStorage.setItem("appsCleaned50","yes");
}

function populateData(){
clearOldAppointments();
if(localStorage.getItem("seeded50")){
return;
}
if(getData("clients").length<1){
saveData("clients",[
{name:"Walk-in Client",phone:"",style:"Adult Cut / Fade"},
{name:"Regular Client",phone:"",style:"Beard Shave"}
]);
}
if(getData("staff").length<1){
saveData("staff",[
{name:"Admin",role:"Owner",phone:""},
{name:"Barber 1",role:"Barber",phone:""},
{name:"Barber 2",role:"Barber",phone:""}
]);
}
localStorage.setItem("seeded50","yes");
}

populateData();
getStyles();