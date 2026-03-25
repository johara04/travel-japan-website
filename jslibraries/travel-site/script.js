// Slider
new Glide('.glide', {
    type: 'carousel',
    autoplay: 2500
    }).mount();
    
    // Scroll animations
    AOS.init({
    duration: 900
    });
    
    // Map
    var map = L.map('map').setView([36.2048, 138.2529], 5);
    
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© OpenStreetMap'
    }).addTo(map);
    
    L.marker([35.6762,139.6503]).addTo(map).bindPopup("Tokyo");
    L.marker([34.6937,135.5023]).addTo(map).bindPopup("Osaka");
    L.marker([35.0116,135.7681]).addTo(map).bindPopup("Kyoto");
    
    // Chart
    const ctx = document.getElementById('travelChart');
    
    new Chart(ctx, {
    type: 'bar',
    data: {
    labels: ['Spring', 'Summer', 'Fall', 'Winter'],
    datasets: [{
    label: 'Tourist Popularity',
    data: [95, 65, 90, 50]
    }]
    },
    options:{
    responsive:true
    }
    });