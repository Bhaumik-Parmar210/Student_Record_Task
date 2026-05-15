const students = [

  {
    name:"Rahul Sharma",
    marks:85,
    class:"10th",
    address:"Delhi"
  },

  {
    name:"Priya Patel",
    marks:92,
    class:"11th",
    address:"Ahmedabad"
  },

  {
    name:"Aman Verma",
    marks:78,
    class:"12th",
    address:"Mumbai"
  },

  {
    name:"Sneha Singh",
    marks:88,
    class:"10th",
    address:"Jaipur"
  }

];

const studentContainer =
document.getElementById("studentContainer");

const searchBox =
document.getElementById("searchBox");

function displayStudents(data){

  studentContainer.innerHTML = "";

  data.map((student)=>{

    studentContainer.innerHTML += `

      <div class="card">

        <h2>${student.name}</h2>

        <p><b>Marks:</b> ${student.marks}</p>

        <p><b>Class:</b> ${student.class}</p>

        <p><b>Address:</b> ${student.address}</p>

      </div>

    `;

  });

}

displayStudents(students);

searchBox.addEventListener("keyup", ()=>{

  const searchText =
  searchBox.value.toLowerCase();

  const filteredStudents =
  students.filter((student)=>{

    return student.name
    .toLowerCase()
    .includes(searchText);

  });

  displayStudents(filteredStudents);

});