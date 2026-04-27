document.addEventListener('DOMContentLoaded', () => {
    const resourcesGrid = document.getElementById('resourcesGrid');
    const filterBtns = document.querySelectorAll('.filter-btn');
    const searchInput = document.getElementById('searchInput');
    
    let allResources = [];

    // Fetch resources data
    fetch('assets/data/resources.json')
        .then(response => response.json())
        .then(data => {
            allResources = data;
            renderResources(allResources);
        })
        .catch(error => {
            console.error('Error loading resources:', error);
            resourcesGrid.innerHTML = `
                <div class="loading-state" style="grid-column: 1 / -1;">
                    <i class="ph ph-warning-circle" style="font-size: 2rem; color: #EF4444;"></i>
                    <p class="mt-sm">Failed to load resources. Please try again later.</p>
                </div>
            `;
        });

    function renderResources(resources) {
        resourcesGrid.innerHTML = '';
        
        if (resources.length === 0) {
            resourcesGrid.innerHTML = `
                <div class="loading-state" style="grid-column: 1 / -1;">
                    <i class="ph ph-magnifying-glass" style="font-size: 2rem; color: var(--text-muted);"></i>
                    <p class="mt-sm">No resources found matching your criteria.</p>
                </div>
            `;
            return;
        }

        resources.forEach(resource => {
            const card = document.createElement('div');
            card.className = 'resource-card';
            
            // Generate a background color based on the type
            let bgColorClass = 'bg-primary-light';
            if (resource.type === 'article') bgColorClass = 'bg-secondary-light';
            if (resource.type === 'video') bgColorClass = 'bg-accent-light';

            card.innerHTML = `
                <div class="resource-img-placeholder" style="background-color: var(--${resource.type === 'article' ? 'secondary-light' : resource.type === 'video' ? 'accent-light' : 'primary-light'}); color: var(--${resource.type === 'article' ? 'secondary' : resource.type === 'video' ? 'accent' : 'primary'});">
                    <i class="ph ${resource.icon}"></i>
                </div>
                <div class="resource-content">
                    <span class="resource-tag ${resource.colorClass}">${resource.typeLabel}</span>
                    <h3 class="resource-title">${resource.title}</h3>
                    <p class="resource-desc">${resource.description}</p>
                    <a href="#" class="resource-link ${resource.colorClass}">
                        ${resource.type === 'video' ? 'Watch Video' : resource.type === 'meditation' ? 'Listen Now' : 'Read Article'} 
                        <i class="ph ph-arrow-right"></i>
                    </a>
                </div>
            `;
            resourcesGrid.appendChild(card);
        });
    }

    // Filtering logic
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Update active button
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterType = btn.getAttribute('data-filter');
            filterResources(filterType, searchInput.value);
        });
    });

    // Search logic
    searchInput.addEventListener('input', (e) => {
        const activeFilterBtn = document.querySelector('.filter-btn.active');
        const filterType = activeFilterBtn ? activeFilterBtn.getAttribute('data-filter') : 'all';
        filterResources(filterType, e.target.value);
    });

    function filterResources(type, searchTerm) {
        let filtered = allResources;

        if (type !== 'all') {
            filtered = filtered.filter(res => res.type === type);
        }

        if (searchTerm && searchTerm.trim() !== '') {
            const term = searchTerm.toLowerCase().trim();
            filtered = filtered.filter(res => 
                res.title.toLowerCase().includes(term) || 
                res.description.toLowerCase().includes(term)
            );
        }

        renderResources(filtered);
    }
});
