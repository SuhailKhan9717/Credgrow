
let accounts = [];

function openModal() {
    document.getElementById("modal").style.display = "block";
}

function addAccount() {
    let company = document.getElementById("company").value;
    let industry = document.getElementById("industry").value;
    let phone = document.getElementById("phone").value;
    let type = document.getElementById("type").value;
    let owner = document.getElementById("owner").value;

    accounts.push({ company, industry, phone, type, owner });
    renderAccounts();

    document.getElementById("modal").style.display = "none";
}

function renderAccounts() {
    let table = document.getElementById("accountTable");
    table.innerHTML = "";

    accounts.forEach(acc => {
        table.innerHTML += `
        <tr>
            <td>${acc.company}</td>
            <td>${acc.industry}</td>
            <td>${acc.phone}</td>
            <td>${acc.type}</td>
            <td>${acc.owner}</td>
        </tr>`;
    });
}