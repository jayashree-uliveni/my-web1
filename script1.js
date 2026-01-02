// Sample trains data
const trains = [
    { no: 101, name: "Express A", from: "Delhi", to: "Mumbai", dep: "08:00", arr: "20:00", seats: 100 },
    { no: 102, name: "Express B", from: "Mumbai", to: "Chennai", dep: "09:00", arr: "22:00", seats: 50 },
    { no: 103, name: "Express C", from: "Kolkata", to: "Delhi", dep: "07:30", arr: "19:30", seats: 80 },
];

// Display train info in table
const trainTable = document.getElementById("train-table");

trains.forEach(train => {
    const row = document.createElement("tr");
    row.innerHTML = `
        <td>${train.no}</td>
        <td>${train.name}</td>
        <td>${train.from}</td>
        <td>${train.to}</td>
        <td>${train.dep}</td>
        <td>${train.arr}</td>
        <td>${train.seats}</td>
    `;
    trainTable.appendChild(row);
});

// Handle ticket booking
const form = document.getElementById("booking-form");
const ticketDiv = document.getElementById("ticket");

form.addEventListener("submit", function(e){
    e.preventDefault();

    const trainNo = parseInt(document.getElementById("trainNo").value);
    const passengerName = document.getElementById("name").value;
    const age = document.getElementById("age").value;
    const from = document.getElementById("from").value;
    const to = document.getElementById("to").value;

    const train = trains.find(t => t.no === trainNo);

    if(!train){
        alert("Train not found!");
        return;
    }

    if(train.seats <= 0){
        alert("No seats available on this train!");
        return;
    }

    // Reduce available seats
    train.seats--;

    // Generate a PNR (random 6-digit number)
    const pnr = Math.floor(100000 + Math.random() * 900000);

    ticketDiv.innerHTML = `
        <h3>Ticket Booked Successfully!</h3>
        <p><strong>PNR:</strong> ${pnr}</p>
        <p><strong>Passenger Name:</strong> ${passengerName}</p>
        <p><strong>Train:</strong> ${train.name} (${train.no})</p>
        <p><strong>From:</strong> ${from}</p>
        <p><strong>To:</strong> ${to}</p>
        <p><strong>Departure:</strong> ${train.dep}</p>
        <p><strong>Arrival:</strong> ${train.arr}</p>
    `;

    // Update table seats
    trainTable.innerHTML = `
        <tr>
            <th>Train No</th>
            <th>Name</th>
            <th>From</th>
            <th>To</th>
            <th>Departure</th>
            <th>Arrival</th>
            <th>Seats Available</th>
        </tr>
    `;
    trains.forEach(t => {
        const row = document.createElement("tr");
        row.innerHTML = `
            <td>${t.no}</td>
            <td>${t.name}</td>
            <td>${t.from}</td>
            <td>${t.to}</td>
            <td>${t.dep}</td>
            <td>${t.arr}</td>
            <td>${t.seats}</td>
        `;
        trainTable.appendChild(row);
    });

    // Reset form
    form.reset();
});
