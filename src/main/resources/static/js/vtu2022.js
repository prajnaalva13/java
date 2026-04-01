const courses = {
  1: [
    { code:"MAT101", name:"Engineering Mathematics I", credits:4, type:"Core" },
    { code:"PHY101", name:"Engineering Physics", credits:3, type:"Core" },
    { code:"ELE101", name:"Basic Electrical", credits:3, type:"Core" },
    { code:"CIV101", name:"Engineering Mechanics", credits:3, type:"Core" },
    { code:"CSE101", name:"Problem Solving with C", credits:3, type:"Core" },
    { code:"EL101", name:"Engineering Drawing", credits:2, type:"Elective" },
    { code:"HS101", name:"English", credits:2, type:"Elective" }
  ],
  2: [
    { code:"MAT102", name:"Engineering Mathematics II", credits:4, type:"Core" },
    { code:"CH102", name:"Engineering Chemistry", credits:3, type:"Core" },
    { code:"EC102", name:"Basic Electronics", credits:3, type:"Core" },
    { code:"ME102", name:"Manufacturing Process", credits:3, type:"Core" },
    { code:"CSE102", name:"Python Programming", credits:3, type:"Core" },
    { code:"ENV102", name:"Environmental Studies", credits:2, type:"Elective" },
    { code:"BIO102", name:"Biology for Engineers", credits:2, type:"Elective" }
  ],
  3: [
    { code:"CS301", name:"Data Structures", credits:4, type:"Core" },
    { code:"CS302", name:"OOP with Java", credits:4, type:"Core" },
    { code:"CS303", name:"Computer Organization", credits:3, type:"Core" },
    { code:"CS304", name:"Discrete Mathematics", credits:3, type:"Core" },
    { code:"CS305", name:"Unix Programming", credits:3, type:"Core" },
    { code:"CS3E1", name:"IoT Basics", credits:2, type:"Elective" },
    { code:"CS3E2", name:"Cyber Ethics", credits:2, type:"Elective" }
  ],
  4: [
    { code:"CS401", name:"Design & Analysis of Algorithms", credits:4, type:"Core" },
    { code:"CS402", name:"Operating Systems", credits:4, type:"Core" },
    { code:"CS403", name:"DBMS", credits:4, type:"Core" },
    { code:"CS404", name:"Software Engineering", credits:3, type:"Core" },
    { code:"CS405", name:"Microcontrollers", credits:3, type:"Core" },
    { code:"CS4E1", name:"UI/UX Design", credits:2, type:"Elective" },
    { code:"CS4E2", name:"Data Visualization", credits:2, type:"Elective" }
  ],
  5: [
    { code:"CS501", name:"Computer Networks", credits:4, type:"Core" },
    { code:"CS502", name:"Web Technologies", credits:4, type:"Core" },
    { code:"CS503", name:"Machine Learning", credits:4, type:"Core" },
    { code:"CS504", name:"Compiler Design", credits:3, type:"Core" },
    { code:"CS505", name:"Cloud Computing", credits:3, type:"Core" },
    { code:"CS5E1", name:"Blockchain", credits:2, type:"Elective" },
    { code:"CS5E2", name:"AR/VR", credits:2, type:"Elective" }
  ],
  6: [
    { code:"CS601", name:"Artificial Intelligence", credits:4, type:"Core" },
    { code:"CS602", name:"Big Data Analytics", credits:4, type:"Core" },
    { code:"CS603", name:"Mobile App Development", credits:3, type:"Core" },
    { code:"CS604", name:"DevOps", credits:3, type:"Core" },
    { code:"CS605", name:"Software Testing", credits:3, type:"Core" },
    { code:"CS6E1", name:"Robotics", credits:2, type:"Elective" },
    { code:"CS6E2", name:"Digital Marketing", credits:2, type:"Elective" }
  ],
  7: [
    { code:"CS701", name:"Information Security", credits:4, type:"Core" },
    { code:"CS702", name:"Data Science", credits:4, type:"Core" },
    { code:"CS703", name:"Distributed Systems", credits:4, type:"Core" },
    { code:"CS704", name:"Project Phase I", credits:3, type:"Core" },
    { code:"CS705", name:"Internship", credits:3, type:"Core" },
    { code:"CS7E1", name:"Ethical Hacking", credits:2, type:"Elective" },
    { code:"CS7E2", name:"AI in Healthcare", credits:2, type:"Elective" }
  ],
  8: [
    { code:"CS801", name:"Project Phase II", credits:8, type:"Core" },
    { code:"CS802", name:"Seminar", credits:2, type:"Core" },
    { code:"CS803", name:"Entrepreneurship", credits:3, type:"Core" },
    { code:"CS804", name:"Professional Ethics", credits:3, type:"Core" },
    { code:"CS805", name:"Quality Management", credits:3, type:"Core" },
    { code:"CS8E1", name:"Startup Management", credits:2, type:"Elective" },
    { code:"CS8E2", name:"Green Computing", credits:2, type:"Elective" }
  ]
};

window.onload = () => {
  const semSelect = document.getElementById("semester");
  for (let i = 1; i <= 8; i++) {
    semSelect.innerHTML += `<option value="${i}">Semester ${i}</option>`;
  }
};

