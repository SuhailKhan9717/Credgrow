

let leads = [];

function openModal() {
    document.getElementById("modal").style.display = "block";
}

function addLead() {
    let name = document.getElementById("name").value;
    let company = document.getElementById("company").value;
    let status = document.getElementById("status").value;
    let source = document.getElementById("source").value;

    leads.push({ name, company, status, source });
    renderLeads();

    document.getElementById("modal").style.display = "none";
}

function renderLeads() {
    let table = document.getElementById("leadTable");
    table.innerHTML = "";

    leads.forEach(lead => {
        table.innerHTML += `
        <tr>
            <td>${lead.name}</td>
            <td>${lead.company}</td>
            <td><span class="status ${lead.status}">${lead.status}</span></td>
            <td>${lead.source}</td>
        </tr>`;
    });
}
