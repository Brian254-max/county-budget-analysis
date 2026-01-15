function showTab(tabName) {
    var contents = document.querySelectorAll('.tab-content');
    for (var i = 0; i < contents.length; i++) {
        contents[i].classList.remove('active');
    }
    var tabs = document.querySelectorAll('.tab');
    for (var i = 0; i < tabs.length; i++) {
        tabs[i].classList.remove('active');
    }
    document.getElementById(tabName).classList.add('active');
    event.target.classList.add('active');
}

// Chart 1: Budget Allocation
new Chart(document.getElementById('chart1'), {
    type: 'pie',
    data: {
        labels: ['Day-to-Day (61%)', 'Development (39%)'],
        datasets: [{
            data: [9794, 6224],
            backgroundColor: ['#3b82f6', '#10b981']
        }]
    },
    options: { responsive: true, maintainAspectRatio: false }
});

// Chart 2: Revenue Sources
new Chart(document.getElementById('chart2'), {
    type: 'doughnut',
    data: {
        labels: ['National Gov (53%)', 'Previous Balance (38%)', 'County Collections (9%)'],
        datasets: [{
            data: [53, 38, 9],
            backgroundColor: ['#8b5cf6', '#f59e0b', '#ef4444']
        }]
    },
    options: { responsive: true, maintainAspectRatio: false }
});

// Chart 3: Top Revenue Sources
new Chart(document.getElementById('chart3'), {
    type: 'bar',
    data: {
        labels: ['Hospital Fees', 'Cess', 'Parking', 'Permits', 'Markets'],
        datasets: [{
            label: 'Amount (KSh M)',
            data: [216.23, 19.01, 13.70, 9.94, 8.06],
            backgroundColor: '#3b82f6'
        }]
    },
    options: { responsive: true, maintainAspectRatio: false }
});

// Chart 4: Spending Breakdown
new Chart(document.getElementById('chart4'), {
    type: 'pie',
    data: {
        labels: ['Salaries (75%)', 'Development (16%)', 'Corporations (5%)', 'Other (4%)'],
        datasets: [{
            data: [75, 16, 5, 4],
            backgroundColor: ['#6366f1', '#10b981', '#f59e0b', '#ec4899']
        }]
    },
    options: { responsive: true, maintainAspectRatio: false }
});

// Chart 5: Project Spending by Sector
new Chart(document.getElementById('chart5'), {
    type: 'bar',
    data: {
        labels: ['Roads', 'ICT', 'Water', 'Lands', 'Trade'],
        datasets: [{
            label: 'Amount (KSh M)',
            data: [199.49, 39.15, 12.94, 9.42, 4.02],
            backgroundColor: ['#3b82f6', '#8b5cf6', '#10b981', '#f59e0b', '#ef4444']
        }]
    },
    options: { responsive: true, maintainAspectRatio: false }
});

// Department Performance Data
var depts = [
    {name: 'Health Services', spent: 246.63, rate: 20},
    {name: 'Public Service', spent: 1140.89, rate: 20},
    {name: 'Roads & Transport', spent: 199.49, rate: 12},
    {name: 'Finance & ICT', spent: 152.24, rate: 10}
];

var deptHTML = '<div class="chart-container"><h3>Department Performance</h3>';
for (var i = 0; i < depts.length; i++) {
    var d = depts[i];
    deptHTML += '<div class="dept-spending">';
    deptHTML += '<div class="dept-header">';
    deptHTML += '<span class="dept-name">' + d.name + '</span>';
    deptHTML += '<span class="dept-rate">' + d.rate + '%</span>';
    deptHTML += '</div>';
    deptHTML += '<div class="progress-bar">';
    deptHTML += '<div class="progress-fill" style="width:' + d.rate + '%"></div>';
    deptHTML += '</div>';
    deptHTML += '<p style="font-size:0.85rem;color:#6b7280;margin-top:5px">Spent: KSh ' + d.spent + 'M</p>';
    deptHTML += '</div>';
}
deptHTML += '</div>';
document.getElementById('deptList').innerHTML = deptHTML;

// Major Projects Data
var projects = [
    {name: 'Digital Revenue System', loc: 'Countywide', amt: 39.15},
    {name: 'Kambi Safi Road', loc: 'Amwathi Ward', amt: 5.00},
    {name: 'Kamuya Borehole', loc: 'Njia Ward', amt: 5.00},
    {name: 'Mt Kenya Solar', loc: 'Kisima Ward', amt: 5.00},
    {name: 'Municipality Fencing', loc: 'Meru Town', amt: 9.42}
];

var projHTML = '<h3 style="margin-top:30px">Major Projects Completed</h3>';
for (var i = 0; i < projects.length; i++) {
    var p = projects[i];
    projHTML += '<div class="project-card">';
    projHTML += '<h4>' + p.name + '</h4>';
    projHTML += '<div class="location">📍 ' + p.loc + '</div>';
    projHTML += '<div class="amount">KSh ' + p.amt + 'M</div>';
    projHTML += '<span class="status">✓ Complete</span>';
    projHTML += '</div>';
}
document.getElementById('projectList').innerHTML = projHTML;
