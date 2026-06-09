// Management System - JavaScript Functionality

// Initialize the system on page load
document.addEventListener('DOMContentLoaded', function() {
    initializeSystem();
    updateLastRefreshed();
    if (document.getElementById('revenueChart')) {
        drawCharts();
    }
});

// Initialize system
function initializeSystem() {
    console.log('Management System Initialized');
    loadUserData();
    setupEventListeners();
}

// Setup event listeners
function setupEventListeners() {
    // Add event listeners for buttons and interactive elements
    const editButtons = document.querySelectorAll('.edit-btn');
    editButtons.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            alert('Edit functionality would open a modal here');
        });
    });
}

// Load user data (simulated)
function loadUserData() {
    const userData = {
        username: 'Admin',
        lastLogin: new Date().toLocaleString(),
        totalItems: 4
    };
    console.log('User Data:', userData);
    return userData;
}

// Add new item
function addItem() {
    const itemName = prompt('Enter item name:');
    if (itemName) {
        const table = document.getElementById('itemsTable');
        const newRow = table.insertRow();
        const itemId = String(Math.floor(Math.random() * 1000)).padStart(3, '0');
        
        newRow.innerHTML = `
            <td>#${itemId}</td>
            <td>${itemName}</td>
            <td><span class="status pending">Pending</span></td>
            <td><span class="priority medium">Medium</span></td>
            <td>${new Date().toISOString().split('T')[0]}</td>
            <td><button class="edit-btn" onclick="alert('Edit item: ${itemName}')">Edit</button></td>
        `;
        alert(`Item "${itemName}" added successfully!`);
    }
}

// Export data
function exportData() {
    const data = {
        exportDate: new Date().toLocaleString(),
        items: getTableData(),
        stats: getStatsData()
    };
    
    const csvContent = 'data:text/csv;charset=utf-8,' + 
        'Item ID,Name,Status,Priority,Date\n' +
        data.items.map(item => `${item.id},${item.name},${item.status},${item.priority},${item.date}`).join('\n');
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `management_export_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    alert('Data exported successfully!');
}

// Generate report
function generateReport() {
    const reportData = {
        generatedAt: new Date().toLocaleString(),
        totalRevenue: '$125,450',
        activeUsers: '2,845',
        completedTasks: '1,203',
        pendingIssues: '47'
    };
    
    let reportContent = 'MANAGEMENT SYSTEM REPORT\n';
    reportContent += '='.repeat(50) + '\n\n';
    reportContent += `Generated: ${reportData.generatedAt}\n\n`;
    reportContent += `Total Revenue: ${reportData.totalRevenue}\n`;
    reportContent += `Active Users: ${reportData.activeUsers}\n`;
    reportContent += `Completed Tasks: ${reportData.completedTasks}\n`;
    reportContent += `Pending Issues: ${reportData.pendingIssues}\n`;
    
    const blob = new Blob([reportContent], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `report_${Date.now()}.txt`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    alert('Report generated successfully!');
}

// Sync data
function syncData() {
    const syncStatus = document.createElement('div');
    syncStatus.textContent = 'Syncing data...';
    syncStatus.style.cssText = 'position: fixed; top: 100px; right: 20px; background: #10b981; color: white; padding: 1rem; border-radius: 6px; z-index: 1000;';
    document.body.appendChild(syncStatus);
    
    setTimeout(() => {
        syncStatus.textContent = 'Data synced successfully!';
        syncStatus.style.background = '#10b981';
        
        setTimeout(() => {
            document.body.removeChild(syncStatus);
        }, 3000);
    }, 2000);
}

// Get table data
function getTableData() {
    const table = document.getElementById('itemsTable');
    const items = [];
    
    if (table) {
        table.querySelectorAll('tbody tr').forEach(row => {
            const cells = row.querySelectorAll('td');
            if (cells.length > 0) {
                items.push({
                    id: cells[0].textContent,
                    name: cells[1].textContent,
                    status: cells[2].textContent.trim(),
                    priority: cells[3].textContent.trim(),
                    date: cells[4].textContent
                });
            }
        });
    }
    
    return items;
}

// Get stats data
function getStatsData() {
    return {
        revenue: '$125,450',
        users: '2,845',
        completedTasks: '1,203',
        pendingIssues: '47'
    };
}

// Update last refreshed time
function updateLastRefreshed() {
    const lastUpdateElement = document.getElementById('lastUpdate');
    const refreshTimeElement = document.getElementById('refreshTime');
    const now = new Date();
    
    if (lastUpdateElement) {
        lastUpdateElement.textContent = now.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    }
    
    if (refreshTimeElement) {
        const hours = String(now.getHours()).padStart(2, '0');
        const minutes = String(now.getMinutes()).padStart(2, '0');
        refreshTimeElement.textContent = `${hours}:${minutes}`;
    }
}

// Draw charts (simulated)
function drawCharts() {
    // Revenue Chart
    const revenueCanvas = document.getElementById('revenueChart');
    if (revenueCanvas) {
        const ctx = revenueCanvas.getContext('2d');
        drawSimpleChart(ctx, 'Revenue');
    }
    
    // Activity Chart
    const activityCanvas = document.getElementById('activityChart');
    if (activityCanvas) {
        const ctx = activityCanvas.getContext('2d');
        drawSimpleChart(ctx, 'Activity');
    }
}

// Draw simple chart (using canvas)
function drawSimpleChart(ctx, title) {
    const width = ctx.canvas.width;
    const height = ctx.canvas.height;
    
    // Clear canvas
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, width, height);
    
    // Draw title
    ctx.fillStyle = '#1f2937';
    ctx.font = 'bold 14px Arial';
    ctx.fillText(title + ' Trend', 10, 20);
    
    // Draw sample data
    const data = [30, 45, 40, 65, 55, 70, 60];
    const barWidth = width / data.length;
    const maxValue = Math.max(...data);
    const padding = 40;
    const chartHeight = height - padding * 2;
    
    ctx.strokeStyle = '#e5e7eb';
    ctx.beginPath();
    ctx.moveTo(padding, padding);
    ctx.lineTo(padding, height - padding);
    ctx.lineTo(width - padding, height - padding);
    ctx.stroke();
    
    // Draw bars
    ctx.fillStyle = '#2563eb';
    data.forEach((value, index) => {
        const barHeight = (value / maxValue) * chartHeight;
        const x = padding + (index * barWidth) + (barWidth * 0.1);
        const y = height - padding - barHeight;
        ctx.fillRect(x, y, barWidth * 0.8, barHeight);
    });
}

// Update charts based on date range
function updateCharts() {
    const dateRange = document.getElementById('dateRange').value;
    console.log('Charts updated for:', dateRange);
    alert(`Charts filtered for: ${dateRange}`);
    if (document.getElementById('revenueChart')) {
        drawCharts();
    }
}

// Utility: Format currency
function formatCurrency(value) {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD'
    }).format(value);
}

// Utility: Format date
function formatDate(date) {
    return new Intl.DateTimeFormat('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    }).format(new Date(date));
}

// Log system status
console.log('%cManagement System Loaded Successfully', 'color: #2563eb; font-size: 14px; font-weight: bold;');
console.log('%cVersion: 1.0.0 | Date: June 9, 2026', 'color: #6b7280; font-size: 12px;');