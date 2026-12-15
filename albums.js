// first = most recent, i.e big banner; ohers smaller tiles underneath.
// so !!!rmber to put newest addition at the top!!!
//To add an album later, copy one block, change the details, and upload its photos. 
const albums = [
  {
    id: "faves",             
    label: "faves",  
    title: "faves",
    folder: "pics/",           
    photos: ["dec_26/000072000002", "dec_26/000072000003", "dec_26/000072000004", "dec_26/000072000011", "dec_26/000072000010", "dec_26/000072000015", "dec_26/000072000029", "dec_26/000072000030", "dec_26/000072000032", "dec_26/000072000034", "dec_26/000072000035", "nov_26/000071140002", "nov_26/000071140017", "nov_26/000071140018", "nov_26/000071140020", "nov_26/000071140032", "nov_26/000071140035", 66960007, 66960014, 66960023, 66960019, 66960020, 66960022, 66960025, 66960028, 66960029, "000017", "000025", "000082", "000091", "000096", "2023/000069980031", "2023/000069980011", "2023/000069970006", "archive/0001", "archive/0007", "archive/0013", "archive/0185", "archive/0231", "archive/0236"],  
    digits: 12,
    cover: 66960027
  },
  {
    id: "dec",             
    label: "dec",  
    title: "dec",
    folder: "pics/dec_26/",        
    start: 72000001,
    end: 72000037,
    digits: 12,
    cover: 72000025
  },
  {
    id: "nov",
    title: "nov",
    folder: "pics/nov_26/",
    start: 71140001,
    end: 71140039,
    digits: 12
  },
  {
    id: "halloween",
    title: "halloween",
    folder: "pics/",    
    start: 66959999,               
    end: 66960032,
    digits: 12,
    cover: 66960029
  },
  {
    id: "oct",
    title: "oct",
    folder: "pics/",    
    start: 1,               
    end: 90,
    digits: 6,
    cover: 30
  },
  {
    id: "'26",
    title: "'26",
    folder: "pics/",    
    start: 91,               
    end: 99,
    digits: 6,
    cover: 93
  },
  {
    id: "'23",
    title: "'23",
    folder: "pics/2023/",    
    start: 69979979,               
    end: 69980037,
    digits: 12,
    cover: 69980001
  },
  {
    id: "archive",
    title: "archive",
    folder: "pics/archive/",
    start: 1,
    end: 406,
    digits: 4,
    cover: 7
  }
];

// helper used by both pages: builds the file path for photo number n
function photoPath(album, n) {
  const name = typeof n === "string" ? n : String(n).padStart(album.digits, "0");
  return album.folder + name + ".jpg";
}


