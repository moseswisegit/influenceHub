// Variables globales
let currentFilter = 'all';
let allMaquettes = [];

// Fonction d'initialisation
function initMaquettes() {
    console.log('🔍 Initialisation du visualiseur de maquettes...');
    
    // Vérifier que les maquettes sont chargées - plusieurs tentatives
    let attempts = 0;
    const maxAttempts = 10;
    
    function tryInit() {
        attempts++;
        console.log(`Tentative ${attempts}/${maxAttempts}...`);
        
        if (typeof maquettes === 'undefined') {
            if (attempts < maxAttempts) {
                setTimeout(tryInit, 200);
                return;
            }
            
            // Échec après toutes les tentatives
            console.error('❌ Les données des maquettes ne sont pas chargées après', maxAttempts, 'tentatives !');
            const grid = document.getElementById('maquettesGrid');
            if (grid) {
                grid.innerHTML = 
                    '<div class="col-span-full text-center py-12 text-red-500">' +
                    '<span class="material-symbols-outlined text-4xl mb-2 block">error</span>' +
                    '<h3 class="text-xl font-bold mb-2">Erreur de chargement</h3>' +
                    'Les données des maquettes ne sont pas disponibles.<br>' +
                    'Vérifiez que <code class="bg-gray-100 px-2 py-1 rounded">maquettes-data.js</code> est présent dans le même dossier que <code class="bg-gray-100 px-2 py-1 rounded">index.html</code>.<br><br>' +
                    '<small class="text-gray-500">Ouvrez la console du navigateur (F12) pour plus de détails.</small></div>';
            }
            return;
        }
        
        // Succès !
        console.log('✅ Nombre de maquettes chargées:', maquettes.length);
        allMaquettes = maquettes;
        // Trier par ordre logique par défaut
        const sorted = sortMaquettesList(maquettes, 'order');
        renderMaquettes(sorted);
        
        // Recherche en temps réel
        const searchInput = document.getElementById('searchInput');
        if (searchInput) {
            searchInput.addEventListener('input', function(e) {
                filterBySearch(e.target.value);
            });
        }
    }
    
    tryInit();
}

// Attendre que maquettes soit défini avant d'initialiser
function waitForMaquettes(callback, maxAttempts = 50) {
    let attempts = 0;
    const checkInterval = setInterval(function() {
        attempts++;
        if (typeof maquettes !== 'undefined') {
            clearInterval(checkInterval);
            console.log('✅ maquettes est maintenant disponible');
            callback();
        } else if (attempts >= maxAttempts) {
            clearInterval(checkInterval);
            console.error('❌ Timeout: maquettes n\'est toujours pas défini après', maxAttempts, 'tentatives');
            const grid = document.getElementById('maquettesGrid');
            if (grid) {
                grid.innerHTML = 
                    '<div class="col-span-full text-center py-12 text-red-500">' +
                    '<span class="material-symbols-outlined text-4xl mb-2 block">error</span>' +
                    '<h3 class="text-xl font-bold mb-2">Erreur de chargement</h3>' +
                    'Le fichier <code class="bg-gray-100 px-2 py-1 rounded">maquettes-data.js</code> n\'a pas pu être chargé.<br>' +
                    'Vérifiez que le fichier existe dans le même dossier que index.html.<br><br>' +
                    '<small class="text-gray-500">Ouvrez la console du navigateur (F12) pour plus de détails.</small></div>';
            }
        }
    }, 100);
}

// Initialisation - attendre que maquettes soit disponible
waitForMaquettes(function() {
    // DOMContentLoaded ou immédiatement si déjà chargé
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initMaquettes);
    } else {
        initMaquettes();
    }
});

// Rendre les maquettes dans la grille
function renderMaquettes(maquettesToRender) {
    const grid = document.getElementById('maquettesGrid');
    const countElement = document.getElementById('maquettesCount');
    
    if (!grid) {
        console.error('Élément maquettesGrid introuvable !');
        return;
    }
    
    grid.innerHTML = '';
    
    if (!maquettesToRender || maquettesToRender.length === 0) {
        grid.innerHTML = '<div class="col-span-full text-center py-12 text-gray-500"><span class="material-symbols-outlined text-4xl mb-2 block">search_off</span>Aucune maquette trouvée</div>';
        if (countElement) countElement.textContent = '0 maquette trouvée';
        return;
    }
    
    // Les maquettes sont déjà triées par les fonctions appelantes
    // On les utilise directement
    console.log('Affichage de', maquettesToRender.length, 'maquettes');
    
    // Mettre à jour le compteur
    if (countElement) {
        countElement.textContent = `${maquettesToRender.length} maquette${maquettesToRender.length > 1 ? 's' : ''} trouvée${maquettesToRender.length > 1 ? 's' : ''}`;
    }
    
    maquettesToRender.forEach((maquette, index) => {
        try {
            const card = createMaquetteCard(maquette);
            grid.appendChild(card);
        } catch (error) {
            console.error('Erreur lors de la création de la carte pour', maquette.name, ':', error);
        }
    });
}

// Créer une carte de maquette
function createMaquetteCard(maquette) {
    const card = document.createElement('div');
    card.className = 'maquette-card bg-white rounded-lg shadow-md overflow-hidden';
    
    // Badges de profils
    const badges = maquette.profiles.map(profile => {
        const badgeClasses = {
            'admin': 'badge-admin',
            'pme': 'badge-pme',
            'influenceur': 'badge-influenceur',
            'commun': 'badge-commun'
        };
        const badgeLabels = {
            'admin': 'Admin',
            'pme': 'PME',
            'influenceur': 'Influenceur',
            'commun': 'Commun'
        };
        return `<span class="profile-badge ${badgeClasses[profile]}">${badgeLabels[profile]}</span>`;
    }).join('');
    
    // Chemin vers l'aperçu (screen.png)
    const previewPath = maquette.path.replace('/code.html', '/screen.png');
    
    card.innerHTML = `
        <div class="relative">
            <!-- Aperçu de la maquette -->
            <div class="w-full h-48 bg-gray-100 overflow-hidden relative cursor-pointer preview-area">
                <img src="${previewPath}" 
                     alt="Aperçu de ${maquette.name}" 
                     class="w-full h-full object-cover object-top"
                     onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
                <div class="absolute inset-0 bg-gradient-to-b from-transparent to-white flex items-center justify-center" style="display: none;">
                    <span class="material-symbols-outlined text-gray-400 text-4xl">image</span>
                </div>
            </div>
            <!-- Contenu de la carte -->
            <div class="p-4">
                <div class="flex items-start justify-between mb-2">
                    <h3 class="text-base font-bold text-gray-900 flex-1 line-clamp-2">${maquette.name}</h3>
                </div>
                <div class="flex flex-wrap gap-1.5 mb-2">
                    ${badges}
                </div>
                <p class="text-xs text-gray-500 mb-3">${maquette.category || 'Général'}</p>
                <button class="view-maquette-btn w-full bg-primary text-white text-sm font-bold py-2.5 px-4 rounded-lg hover:bg-primary/90 transition-colors flex items-center justify-center gap-2 shadow-md shadow-primary/30">
                    <span class="material-symbols-outlined text-lg">visibility</span>
                    Voir la maquette
                </button>
            </div>
        </div>
    `;
    
    // Ajouter les event listeners
    const previewArea = card.querySelector('.preview-area');
    const viewBtn = card.querySelector('.view-maquette-btn');
    
    previewArea.addEventListener('click', () => openMaquette(maquette));
    viewBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        openMaquette(maquette);
    });
    
    return card;
}

// Ouvrir une maquette dans une modal
function openMaquette(maquette) {
    const modal = document.getElementById('maquetteModal');
    const frame = document.getElementById('maquetteFrame');
    const title = document.getElementById('modalTitle');
    const loadingIndicator = document.getElementById('loadingIndicator');
    
    title.textContent = maquette.name;
    modal.classList.remove('hidden');
    
    // Afficher l'indicateur de chargement
    if (loadingIndicator) {
        loadingIndicator.classList.remove('hidden');
    }
    
    // Charger la maquette
    frame.src = maquette.path;
    
    // Masquer l'indicateur de chargement une fois que l'iframe est chargée
    frame.onload = function() {
        if (loadingIndicator) {
            loadingIndicator.classList.add('hidden');
        }
    };
    
    // Empêcher le scroll du body
    document.body.style.overflow = 'hidden';
}

// Fermer la modal
function closeModal() {
    const modal = document.getElementById('maquetteModal');
    modal.classList.add('hidden');
    document.body.style.overflow = 'auto';
    
    // Réinitialiser l'iframe
    const frame = document.getElementById('maquetteFrame');
    frame.src = '';
}

// Fermer la modal en cliquant en dehors
document.getElementById('maquetteModal').addEventListener('click', function(e) {
    if (e.target === this) {
        closeModal();
    }
});

// Filtrer par profil
function filterMaquettes(profile) {
    currentFilter = profile;
    
    // Mettre à jour les boutons actifs
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active', 'bg-blue-600', 'text-white');
        btn.classList.add('bg-gray-100', 'text-gray-700');
    });
    
    // Activer le bon bouton
    const buttons = document.querySelectorAll('.filter-btn');
    buttons.forEach(btn => {
        if (btn.textContent.includes('Toutes') && profile === 'all') {
            btn.classList.add('active', 'bg-blue-600', 'text-white');
            btn.classList.remove('bg-gray-100', 'text-gray-700');
        } else if (btn.textContent.includes('Administrateur') && profile === 'admin') {
            btn.classList.add('active', 'bg-blue-600', 'text-white');
            btn.classList.remove('bg-gray-100', 'text-gray-700');
        } else if (btn.textContent.includes('PME') && profile === 'pme') {
            btn.classList.add('active', 'bg-blue-600', 'text-white');
            btn.classList.remove('bg-gray-100', 'text-gray-700');
        } else if (btn.textContent.includes('Influenceur') && profile === 'influenceur') {
            btn.classList.add('active', 'bg-blue-600', 'text-white');
            btn.classList.remove('bg-gray-100', 'text-gray-700');
        }
    });
    
    let filtered = getMaquettesByProfile(profile);
    
    // Appliquer le tri actuel
    const sortSelect = document.getElementById('sortSelect');
    const sortValue = sortSelect ? sortSelect.value : 'order';
    filtered = sortMaquettesList(filtered, sortValue);
    
    renderMaquettes(filtered);
}

// Filtrer par recherche
function filterBySearch(searchTerm) {
    const term = searchTerm.toLowerCase().trim();
    
    let filtered = allMaquettes;
    
    // Appliquer le filtre de profil actuel
    if (currentFilter !== 'all') {
        filtered = getMaquettesByProfile(currentFilter);
    }
    
    // Appliquer la recherche
    if (term) {
        filtered = filtered.filter(maquette => 
            maquette.name.toLowerCase().includes(term) ||
            maquette.category.toLowerCase().includes(term) ||
            maquette.profiles.some(p => p.toLowerCase().includes(term))
        );
    }
    
    // Appliquer le tri
    filtered = sortMaquettesList(filtered);
    
    renderMaquettes(filtered);
}

// Trier les maquettes
function sortMaquettes() {
    const sortSelect = document.getElementById('sortSelect');
    const sortValue = sortSelect ? sortSelect.value : 'order';
    
    let filtered = allMaquettes;
    
    // Appliquer le filtre de profil actuel
    if (currentFilter !== 'all') {
        filtered = getMaquettesByProfile(currentFilter);
    }
    
    // Appliquer le tri
    filtered = sortMaquettesList(filtered, sortValue);
    
    renderMaquettes(filtered);
}

// Fonction de tri
function sortMaquettesList(maquettesList, sortBy = 'order') {
    const sorted = [...maquettesList];
    
    switch(sortBy) {
        case 'order':
            return sorted.sort((a, b) => (a.order || 999) - (b.order || 999));
        case 'name':
            return sorted.sort((a, b) => a.name.localeCompare(b.name, 'fr'));
        case 'category':
            return sorted.sort((a, b) => {
                const catCompare = (a.category || '').localeCompare(b.category || '', 'fr');
                if (catCompare !== 0) return catCompare;
                return (a.order || 999) - (b.order || 999);
            });
        default:
            return sorted.sort((a, b) => (a.order || 999) - (b.order || 999));
    }
}

// Navigation fluide vers la section analyse
document.querySelectorAll('a[href="#analyse"]').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        document.getElementById('analyse').scrollIntoView({ behavior: 'smooth' });
    });
});
