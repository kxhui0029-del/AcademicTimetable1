/**
 * HTML Template Generator for Admin Pages
 * This helper creates consistent admin management pages
 */

function generateAdminPage(config) {
    const {
        title,
        subtitle,
        activeNav,
        tableHeaders,
        formFields,
        entityName
    } = config;

    return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${title} - Timetable System</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="../../css/main.css">
    <link rel="stylesheet" href="../../css/dashboard.css">
</head>
<body>
    <button id="mobileMenuToggle" class="mobile-menu-toggle">☰</button>
    
    <div class="dashboard-layout">
        ${getSidebar(activeNav)}

        <main class="main-content">
            <div class="content-header">
                <h1 class="page-title">${title}</h1>
                <p class="page-subtitle">${subtitle}</p>
            </div>

            <div class="content-body">
                <div class="action-bar">
                    <div class="search-box">
                        <span class="search-icon">🔍</span>
                        <input type="text" id="searchInput" class="form-control" placeholder="Search ${entityName.toLowerCase()}s...">
                    </div>
                    <div class="action-buttons">
                        <button id="add${entityName}Btn" class="btn btn-primary">➕ Add ${entityName}</button>
                    </div>
                </div>

                <div class="data-table-container">
                    <table class="table">
                        <thead>
                            <tr>${tableHeaders.map(h => `<th>${h}</th>`).join('')}<th>Actions</th></tr>
                        </thead>
                        <tbody id="${entityName.toLowerCase()}sTableBody"></tbody>
                    </table>
                </div>
            </div>
        </main>
    </div>

    ${getModal(entityName, formFields)}

    <script src="../../js/data-store.js"></script>
    <script src="../../js/utils.js"></script>
    <script src="../../js/auth.js"></script>
    <script src="../../js/dashboard.js"></script>
    <script src="../../js/admin.js"></script>
</body>
</html>`;
}

function getSidebar(activeNav) {
    const navs = ['dashboard', ' lecturers', 'students', 'subjects', 'timeslots', 'rooms'];
    // Return sidebar HTML...
}

function getModal(entityName, formFields) {
    // Return modal HTML...
}
