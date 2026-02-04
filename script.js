// selecting elements
const btn = document.querySelector("button");
const companyInput = document.querySelector("#company");
const roleInput = document.querySelector("#role");
const statusSelect = document.querySelector("select");
const tbody = document.querySelector("tbody");
const filter = document.querySelector("#filter");
const search = document.querySelector("#searchbar")

// ==============================
// REUSABLE FUNCTION (IMPORTANT)
// creates FULL row + buttons
// ==============================
function addJobToTable(job) {
  const tr = document.createElement("tr");

  const tdCompany = document.createElement("td");
  tdCompany.textContent = job.company;

  const tdRole = document.createElement("td");
  tdRole.textContent = job.role;

  const tdStatus = document.createElement("td");
  tdStatus.textContent = job.status;

  const tdAction = document.createElement("td");

  const editBtn = document.createElement("button");
  editBtn.textContent = "edit";

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "delete";

  // DELETE LOGIC
  deleteBtn.addEventListener("click", function () {
    const rowIndex = tr.rowIndex - 1; // skip header
    tr.remove();

    let jobs = JSON.parse(localStorage.getItem("jobs")) || [];
    jobs.splice(rowIndex, 1);
    localStorage.setItem("jobs", JSON.stringify(jobs));
  });

  //EDIT LOGIC
  editBtn.addEventListener("click", function () {
    let row = editBtn.parentElement.parentElement;
    let cells = row.children;

    let companyText = cells[0].textContent;
    let roleText = cells[1].textContent;
    let statusText = cells[2].textContent;

    companyInput.value = companyText;
    roleInput.value = roleText;
    statusSelect.value = statusText;

    let rowIndex = row.rowIndex - 1;
    row.remove();

    let jobs = JSON.parse(localStorage.getItem("jobs")) || [];
    jobs.splice(rowIndex, 1);
    localStorage.setItem("jobs", JSON.stringify(jobs));
  });

  tdAction.appendChild(editBtn);
  tdAction.appendChild(deleteBtn);

  tr.appendChild(tdCompany);
  tr.appendChild(tdRole);
  tr.appendChild(tdStatus);
  tr.appendChild(tdAction);

  tbody.appendChild(tr);
}

// ==============================
// LOAD OLD JOBS ON PAGE LOAD
// ==============================
let jobs = JSON.parse(localStorage.getItem("jobs")) || [];
jobs.forEach(function (job) {
  addJobToTable(job);
});

// ==============================
// ADD JOB BUTTON
// ==============================
btn.addEventListener("click", function (e) {
  e.preventDefault();

  const companyValue = companyInput.value;
  const roleValue = roleInput.value;
  const statusValue = statusSelect.value;

  if (companyValue === "" || roleValue === "") {
    alert("ENTER COMPANY NAME AND ROLE");
    return;
  }

  if (statusValue === "") {
    alert("ENTER STATUS");
    return;
  }

  const job = {
    company: companyValue,
    role: roleValue,
    status: statusValue,
  };

  // save to localStorage
  jobs.push(job);
  localStorage.setItem("jobs", JSON.stringify(jobs));

  // add to table
  addJobToTable(job);

  // clear form
  companyInput.value = "";
  roleInput.value = "";
  statusSelect.value = "";
});

//Filtering jobs
filter.addEventListener("change", (e) => {
  store = e.target.value;
  rows = tbody.querySelectorAll("tr");
  rows.forEach((row) => {
    let cell = row.children;
    let read = cell[2].textContent;
    if (store === "All") {
      row.style.display = "";
    } else if (read === store) {
      row.style.display = "";
    } else {
      row.style.display = "none";
    }
  });
});

//search
search.addEventListener("input",function(){
 let  read = search.value
  let rows = tbody.querySelectorAll("tr")
  rows.forEach((row)=>{
let cell = row.children
let cellread = cell[0].textContent
let searchtext=read.toLowerCase()
let companytext=cellread.toLowerCase()
if(searchtext===""){
  row.style.display = ""
}else if(companytext.includes(searchtext)){
  row.style.display =""
}else{
  row.style.display ="none"
}

  })

})