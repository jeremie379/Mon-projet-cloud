document.addEventListener('DOMContentLoaded', () => {
    // 1. Fonctionnalité de bascule de la barre latérale (pour les petits écrans)
    const toggleButton = document.getElementById('toggle-sidebar');
    const sidebar = document.querySelector('.sidebar');

    toggleButton.addEventListener('click', () => {
        sidebar.classList.toggle('visible');
    });

    // 2. Simulation de chargement de données (Dashboard Data)
    function loadDashboardData() {
        // Simuler un appel API ou un chargement de données
        const simulatedData = {
            sales: 12500,
            users: 452,
            conversionRate: 4.8
        };

        // Afficher un message de résumé
        const dataDisplay = document.getElementById('data-display');
        dataDisplay.innerHTML = `
            <p>Total des ventes ce mois-ci : **${simulatedData.sales.toLocaleString('fr-FR', { style: 'currency', currency: 'USD' })}**</p>
            <p>Nouveaux utilisateurs : **${simulatedData.users}**</p>
        `;

        // Mettre à jour les statistiques clés
        document.getElementById('sales-value').textContent = simulatedData.sales.toLocaleString('fr-FR');
        document.getElementById('users-value').textContent = simulatedData.users.toLocaleString('fr-FR');
        document.getElementById('conversion-value').textContent = `${simulatedData.conversionRate}%`;
    }

    loadDashboardData();

    // 3. Gestion de l'état "actif" dans la navigation
    const navLinks = document.querySelectorAll('.sidebar nav ul li a');

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            // Retirer la classe 'active' de tous les liens
            navLinks.forEach(l => l.classList.remove('active'));
            // Ajouter la classe 'active' au lien cliqué
            e.target.classList.add('active');

            // Sur mobile, fermer la sidebar après le clic
            if (window.innerWidth <= 768) {
                sidebar.classList.remove('visible');
            }
        });
    });

    // Définir le premier lien comme actif au chargement
    if (navLinks.length > 0) {
        navLinks[0].classList.add('active');
    }
});
