let statuses = ["Open", "Analyzed", "Approved", "Implemented", "Verified", "Closed"];

let requests = JSON.parse(localStorage.getItem("requests")) || [];

function saveRequests() {
  localStorage.setItem("requests", JSON.stringify(requests));
}

function generateId() {
  if (requests.length === 0) {
    return 1;
  }

  return requests[requests.length - 1].id + 1;
}

function addRequest() {
  let description = document.getElementById("description").value.trim();
  let type = document.getElementById("type").value;
  let priority = document.getElementById("priority").value;
  let component = document.getElementById("component").value.trim();
  let submittedBy = document.getElementById("submittedBy").value.trim();

  if (description === "" || component === "" || submittedBy === "") {
    alert("Please fill all fields");
    return;
  }

  let newRequest = {
    id: generateId(),
    description: description,
    type: type,
    priority: priority,
    component: component,
    submittedBy: submittedBy,
    statusIndex: 0,
    history: ["Open"]
  };

  requests.push(newRequest);
  saveRequests();

  alert("Change Request Added Successfully!");
  window.location.href = "requests.html";
}

function displayRequests() {
  let table = document.getElementById("requestsTable");

  if (!table) {
    return;
  }

  table.innerHTML = "";

  if (requests.length === 0) {
    table.innerHTML = `
      <tr>
        <td colspan="7">No change requests available.</td>
      </tr>
    `;
    return;
  }

  requests.forEach((request, index) => {
    let statusName = statuses[request.statusIndex];

    table.innerHTML += `
      <tr>
        <td>${request.id}</td>
        <td>${request.description}</td>
        <td>${request.type}</td>
        <td>${request.priority}</td>
        <td>${request.component}</td>
        <td><span class="status ${statusName}">${statusName}</span></td>
        <td>
          <button class="small-btn details" onclick="viewDetails(${request.id})">Details</button>
          <button class="small-btn next" onclick="nextStatus(${index})">Next</button>
          <button class="small-btn delete" onclick="deleteRequest(${index})">Delete</button>
        </td>
      </tr>
    `;
  });
}

function nextStatus(index) {
  if (requests[index].statusIndex < statuses.length - 1) {
    requests[index].statusIndex++;
    let newStatus = statuses[requests[index].statusIndex];
    requests[index].history.push(newStatus);

    saveRequests();
    displayRequests();
  } else {
    alert("This request is already Closed.");
  }
}

function deleteRequest(index) {
  let confirmDelete = confirm("Are you sure you want to delete this request?");

  if (confirmDelete) {
    requests.splice(index, 1);
    saveRequests();
    displayRequests();
  }
}

function viewDetails(id) {
  localStorage.setItem("selectedRequestId", id);
  window.location.href = "details.html";
}

function loadDetails() {
  let detailsBox = document.getElementById("detailsBox");
  let selectedId = Number(localStorage.getItem("selectedRequestId"));

  let request = requests.find(req => req.id === selectedId);

  if (!request) {
    detailsBox.innerHTML = `
      <div class="details-card">
        <h2>Request Not Found</h2>
        <a href="requests.html" class="main-btn">Back to Requests</a>
      </div>
    `;
    return;
  }

  let statusName = statuses[request.statusIndex];

  let workflowHTML = statuses.map((status, index) => {
    let activeClass = index <= request.statusIndex ? "active-step" : "";
    return `<span class="${activeClass}">${status}</span>`;
  }).join("");

  let historyHTML = request.history.map(status => {
    return `<span>${status}</span>`;
  }).join("");

  detailsBox.innerHTML = `
    <div class="details-card">
      <h2>Change Request #${request.id}</h2>

      <p><strong>Description:</strong> ${request.description}</p>
      <p><strong>Type:</strong> ${request.type}</p>
      <p><strong>Priority:</strong> ${request.priority}</p>
      <p><strong>Affected Component:</strong> ${request.component}</p>
      <p><strong>Submitted By:</strong> ${request.submittedBy}</p>
      <p><strong>Current Status:</strong> <span class="status ${statusName}">${statusName}</span></p>

      <div class="history">
        <h3>Workflow Progress</h3>
        ${workflowHTML}
      </div>

      <div class="history">
        <h3>Status History</h3>
        ${historyHTML}
      </div>

      <br>
      <a href="requests.html" class="main-btn">Back to Requests</a>
    </div>
  `;
}

function loadDashboard() {
  let total = requests.length;
  let open = requests.filter(req => statuses[req.statusIndex] === "Open").length;
  let closed = requests.filter(req => statuses[req.statusIndex] === "Closed").length;
  let high = requests.filter(req => req.priority === "High").length;

  document.getElementById("totalRequests").innerText = total;
  document.getElementById("openRequests").innerText = open;
  document.getElementById("closedRequests").innerText = closed;
  document.getElementById("highRequests").innerText = high;
}


function signup() {
  let username = document.getElementById("signupUsername").value;
  let password = document.getElementById("signupPassword").value;

  if (username === "" || password === "") {
    alert("Please fill all fields");
    return;
  }

  let user = { username, password };

  localStorage.setItem("user", JSON.stringify(user));

  alert("Account created successfully!");
  window.location.href = "login.html";
}

function login() {
  let username = document.getElementById("loginUsername").value;
  let password = document.getElementById("loginPassword").value;

  let savedUser = JSON.parse(localStorage.getItem("user"));

  if (!savedUser) {
    alert("No account found. Please sign up first.");
    return;
  }

  if (username === savedUser.username && password === savedUser.password) {
    alert("Login successful!");
    window.location.href = "index.html";
  } else {
    alert("Invalid username or password");
  }
}