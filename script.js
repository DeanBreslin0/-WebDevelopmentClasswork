// NYC Water Consumption Analysis - JavaScript

// Set active navigation link based on current page
document.addEventListener('DOMContentLoaded', function() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPage) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });

    // Load data and populate pages
    if (typeof waterData !== 'undefined') {
        populateAnalysisPage();
        setupFilterFunctionality();
        // If on filter page, show all data as cards by default
        const resultsDiv = document.getElementById('filter-results');
        if (resultsDiv) {
            displayFilterResults(waterData, 'All Years');
        }
    }
});

// Display latest year data on analysis page
function populateAnalysisPage() {
    if (typeof waterData === 'undefined') return;
    
    // Get the latest data (2024)
    const latestData = waterData[0];
    const latestStatsDiv = document.getElementById('latest-stats');
    
    if (latestStatsDiv) {
        latestStatsDiv.innerHTML = `
            <p><strong>Year:</strong> ${latestData.year}</p>
            <p><strong>Population:</strong> ${parseInt(latestData.new_york_city_population).toLocaleString()}</p>
            <p><strong>Daily Consumption:</strong> ${latestData.nyc_consumption_million_gallons_per_day} Million Gallons</p>
            <p><strong>Per Capita:</strong> ${latestData.per_capita_gallons_per_person_per_day} Gallons/Person/Day</p>
        `;
    }

    // Display trends summary
    const trendsSummary = document.getElementById('trends-summary');
    if (trendsSummary && waterData.length > 1) {
        const oldestData = waterData[waterData.length - 1];
        const consumptionChange = (
            (parseFloat(latestData.nyc_consumption_million_gallons_per_day) - 
             parseFloat(oldestData.nyc_consumption_million_gallons_per_day)) / 
            parseFloat(oldestData.nyc_consumption_million_gallons_per_day) * 100
        ).toFixed(2);
        
        const perCapitaChange = (
            (parseFloat(latestData.per_capita_gallons_per_person_per_day) - 
             parseFloat(oldestData.per_capita_gallons_per_person_per_day)) / 
            parseFloat(oldestData.per_capita_gallons_per_person_per_day) * 100
        ).toFixed(2);

        trendsSummary.innerHTML = `
            <p><strong>Comparison: 1995 vs 2024</strong></p>
            <p>Total Consumption Change: <span style="color: ${consumptionChange > 0 ? 'red' : 'green'}">${consumptionChange > 0 ? '+' : ''}${consumptionChange}%</span></p>
            <p>Per Capita Change: <span style="color: ${perCapitaChange > 0 ? 'red' : 'green'}">${perCapitaChange > 0 ? '+' : ''}${perCapitaChange}%</span></p>
        `;
    }

    // Populate data table
    const tableContainer = document.getElementById('data-table-container');
    if (tableContainer) {
        const table = createDataTable(waterData);
        tableContainer.innerHTML = '';
        tableContainer.appendChild(table);
    }
}

// Create a data table from water data
function createDataTable(data) {
    const table = document.createElement('table');
    
    // Create header
    const thead = document.createElement('thead');
    const headerRow = document.createElement('tr');
    const headers = ['Year', 'Population', 'Total Consumption (MGD)', 'Per Capita (GPD)'];
    
    headers.forEach(headerText => {
        const th = document.createElement('th');
        th.textContent = headerText;
        headerRow.appendChild(th);
    });
    thead.appendChild(headerRow);
    table.appendChild(thead);

    // Create body
    const tbody = document.createElement('tbody');
    data.forEach(item => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${item.year}</td>
            <td>${parseInt(item.new_york_city_population).toLocaleString()}</td>
            <td>${item.nyc_consumption_million_gallons_per_day}</td>
            <td>${item.per_capita_gallons_per_person_per_day}</td>
        `;
        tbody.appendChild(row);
    });
    table.appendChild(tbody);

    return table;
}

// Create card elements for filtered display
function createCard(item) {
    const card = document.createElement('div');
    card.className = 'data-card';
    card.innerHTML = `
        <h4>${item.year}</h4>
        <p><strong>Population:</strong> ${parseInt(item.new_york_city_population).toLocaleString()}</p>
        <p><strong>Consumption:</strong> ${item.nyc_consumption_million_gallons_per_day} MGD</p>
        <p><strong>Per Capita:</strong> ${item.per_capita_gallons_per_person_per_day ? item.per_capita_gallons_per_person_per_day + ' GPD' : 'N/A'}</p>
    `;
    return card;
}

function createCards(data) {
    const container = document.createElement('div');
    container.className = 'cards-container';
    data.forEach(item => {
        container.appendChild(createCard(item));
    });
    return container;
}

// Setup filter functionality
function setupFilterFunctionality() {
    if (typeof waterData === 'undefined') return;

    // Filter by year range
    const filterBtn = document.getElementById('filter-btn');
    const resetBtn = document.getElementById('reset-btn');
    
    if (filterBtn) {
        filterBtn.addEventListener('click', function() {
            const startYear = parseInt(document.getElementById('start-year').value);
            const endYear = parseInt(document.getElementById('end-year').value);
            
            const filtered = waterData.filter(item => {
                const year = parseInt(item.year);
                    if (found) {
                        resultsDiv.innerHTML = '';
                        resultsDiv.appendChild(createCard(found));
                    } else {
                        resultsDiv.innerHTML = '<p style="color: red;">Year not found in dataset. Please enter a year between 1995 and 2024.</p>';
                    }
            
            const resultsDiv = document.getElementById('search-results');
            if (resultsDiv) {
                if (found) {
                    resultsDiv.innerHTML = `
                        <table style="margin-top: 15px;">
                            <thead>
                                <tr>
                                    <th>Year</th>
                                    <th>Population</th>
                                    <th>Total Consumption (MGD)</th>
                                    <th>Per Capita (GPD)</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td>${found.year}</td>
                                    <td>${parseInt(found.new_york_city_population).toLocaleString()}</td>
                                    <td>${found.nyc_consumption_million_gallons_per_day}</td>
                                    <td>${found.per_capita_gallons_per_person_per_day}</td>
                                </tr>
                            </tbody>
                        </table>
                    `;
                } else {
                    resultsDiv.innerHTML = '<p style="color: red;">Year not found in dataset. Please enter a year between 1995 and 2024.</p>';
                }
            }
        });
    }
}

// Display filtered results
function displayFilterResults(filteredData, filterLabel) {
    const resultsDiv = document.getElementById('filter-results');
    if (!resultsDiv) return;

    if (filteredData.length === 0) {
        resultsDiv.innerHTML = '<p>No data found for the selected range.</p>';
        return;
    }

    resultsDiv.innerHTML = `<h4>Results for ${filterLabel} (${filteredData.length} records)</h4>`;
    const cards = createCards(filteredData);
    resultsDiv.appendChild(cards);
}