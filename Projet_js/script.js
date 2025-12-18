     // Données stockées en mémoire
        let offres = [
            {id: 1, titre: "Casablanca - Marrakech", destination: "Marrakech", prix: 150, duree: "3 heures", description: "Trajet confortable vers la ville rouge"},
            {id: 2, titre: "Rabat - Fès", destination: "Fès", prix: 120, duree: "2h30", description: "Découvrez la ville impériale"},
            {id: 3, titre: "Tanger - Casablanca", destination: "Casablanca", prix: 200, duree: "5 heures", description: "Traversez le Maroc du nord au sud"}
        ];

        let reservations = [
            {id: 1, client: "Ahmed Alami", depart: "Casablanca", destination: "Marrakech", date: "2024-12-20", passagers: 2, statut: "Confirmée"},
            {id: 2, client: "Fatima Zahra", depart: "Rabat", destination: "Fès", date: "2024-12-22", passagers: 1, statut: "En attente"}
        ];

        let nextOffreId = 4;
        let nextReservationId = 3;
        let editingOffreId = null;
        let editingReservationId = null;

        // Navigation entre pages
        function showPage(pageId) {
            document.querySelectorAll('.page').forEach(page => {
                page.classList.remove('active');
            });
            document.getElementById(pageId).classList.add('active');

            if (pageId === 'offres') {
                displayOffres();
            } else if (pageId === 'reservation') {
                displayReservations();
            }
        }

        // === GESTION DES OFFRES ===
        function displayOffres() {
            const tbody = document.getElementById('offresTableBody');
            tbody.innerHTML = '';

            offres.forEach(offre => {
                const row = `
                    <tr>
                        <td>${offre.titre}</td>
                        <td>${offre.destination}</td>
                        <td>${offre.prix} DH</td>
                        <td>${offre.duree}</td>
                        <td>
                            <button class="btn btn-warning" onclick="editOffre(${offre.id})">✏ Modifier</button>
                            <button class="btn btn-danger" onclick="deleteOffre(${offre.id})">🗑 Supprimer</button>
                        </td>
                    </tr>
                `;
                tbody.innerHTML += row;
            });
        }

        function openOffreModal() {
            editingOffreId = null;
            document.getElementById('offreModalTitle').textContent = 'Ajouter une Offre';
            document.getElementById('offreForm').reset();
            document.getElementById('offreModal').classList.add('show');
        }

        function closeOffreModal() {
            document.getElementById('offreModal').classList.remove('show');
            clearErrors('offre');
        }

        function editOffre(id) {
            const offre = offres.find(o => o.id === id);
            if (!offre) return;

            editingOffreId = id;
            document.getElementById('offreModalTitle').textContent = 'Modifier l\'Offre';
            document.getElementById('offreId').value = id;
            document.getElementById('offreTitre').value = offre.titre;
            document.getElementById('offreDestination').value = offre.destination;
            document.getElementById('offrePrix').value = offre.prix;
            document.getElementById('offreDuree').value = offre.duree;
            document.getElementById('offreDescription').value = offre.description || '';
            
            document.getElementById('offreModal').classList.add('show');
        }

        function submitOffre(event) {
            event.preventDefault();
            
            if (!validateOffreForm()) {
                return;
            }

            const offreData = {
                titre: document.getElementById('offreTitre').value,
                destination: document.getElementById('offreDestination').value,
                prix: parseFloat(document.getElementById('offrePrix').value),
                duree: document.getElementById('offreDuree').value,
                description: document.getElementById('offreDescription').value
            };

            if (editingOffreId) {
                const index = offres.findIndex(o => o.id === editingOffreId);
                offres[index] = { ...offres[index], ...offreData };
                showSuccess('offreSuccess', 'Offre modifiée avec succès!');
            } else {
                offres.push({ id: nextOffreId++, ...offreData });
                showSuccess('offreSuccess', 'Offre ajoutée avec succès!');
            }

            closeOffreModal();
            displayOffres();
        }

        function deleteOffre(id) {
            if (confirm('Voulez-vous vraiment supprimer cette offre?')) {
                offres = offres.filter(o => o.id !== id);
                displayOffres();
                showSuccess('offreSuccess', 'Offre supprimée avec succès!');
            }
        }

        function validateOffreForm() {
            let isValid = true;
            clearErrors('offre');

            const titre = document.getElementById('offreTitre').value.trim();
            const destination = document.getElementById('offreDestination').value.trim();
            const prix = document.getElementById('offrePrix').value;
            const duree = document.getElementById('offreDuree').value.trim();

            if (!titre) {
                showError('offreTitreError', 'offreTitre');
                isValid = false;
            }

            if (!destination) {
                showError('offreDestinationError', 'offreDestination');
                isValid = false;
            }

            if (!prix || prix <= 0) {
                showError('offrePrixError', 'offrePrix');
                isValid = false;
            }

            if (!duree) {
                showError('offreDureeError', 'offreDuree');
                isValid = false;
            }

            return isValid;
        }

        // === GESTION DES RÉSERVATIONS ===
        function displayReservations() {
            const tbody = document.getElementById('reservationsTableBody');
            tbody.innerHTML = '';

            reservations.forEach(res => {
                const statutClass = res.statut === 'Confirmée' ? 'color: green' : res.statut === 'Annulée' ? 'color: red' : 'color: orange';
                const row = `
                    <tr>
                        <td>${res.client}</td>
                        <td>${res.depart}</td>
                        <td>${res.destination}</td>
                        <td>${res.date}</td>
                        <td>${res.passagers}</td>
                        <td style="${statutClass}"><strong>${res.statut}</strong></td>
                        <td>
                            <button class="btn btn-warning" onclick="editReservation(${res.id})">✏ Modifier</button>
                            <button class="btn btn-danger" onclick="deleteReservation(${res.id})">🗑 Supprimer</button>
                        </td>
                    </tr>
                `;
                tbody.innerHTML += row;
            });
        }

        function openReservationModal() {
            editingReservationId = null;
            document.getElementById('reservationModalTitle').textContent = 'Nouvelle Réservation';
            document.getElementById('reservationForm').reset();
            document.getElementById('reservationModal').classList.add('show');
        }

        function closeReservationModal() {
            document.getElementById('reservationModal').classList.remove('show');
            clearErrors('res');
        }

        function editReservation(id) {
            const res = reservations.find(r => r.id === id);
            if (!res) return;

            editingReservationId = id;
            document.getElementById('reservationModalTitle').textContent = 'Modifier la Réservation';
            document.getElementById('reservationId').value = id;
            document.getElementById('resClient').value = res.client;
            document.getElementById('resDepart').value = res.depart;
            document.getElementById('resDestination').value = res.destination;
            document.getElementById('resDate').value = res.date;
            document.getElementById('resPassagers').value = res.passagers;
            document.getElementById('resStatut').value = res.statut;
            
            document.getElementById('reservationModal').classList.add('show');
        }

        function submitReservation(event) {
            event.preventDefault();
            
            if (!validateReservationForm()) {
                return;
            }

            const resData = {
                client: document.getElementById('resClient').value,
                depart: document.getElementById('resDepart').value,
                destination: document.getElementById('resDestination').value,
                date: document.getElementById('resDate').value,
                passagers: parseInt(document.getElementById('resPassagers').value),
                statut: document.getElementById('resStatut').value
            };

            if (editingReservationId) {
                const index = reservations.findIndex(r => r.id === editingReservationId);
                reservations[index] = { ...reservations[index], ...resData };
                showSuccess('reservationSuccess', 'Réservation modifiée avec succès!');
            } else {
                reservations.push({ id: nextReservationId++, ...resData });
                showSuccess('reservationSuccess', 'Réservation ajoutée avec succès!');
            }

            closeReservationModal();
            displayReservations();
        }

        function deleteReservation(id) {
            if (confirm('Voulez-vous vraiment supprimer cette réservation?')) {
                reservations = reservations.filter(r => r.id !== id);
                displayReservations();
                showSuccess('reservationSuccess', 'Réservation supprimée avec succès!');
            }
        }

        function validateReservationForm() {
            let isValid = true;
            clearErrors('res');

            const client = document.getElementById('resClient').value.trim();
            const depart = document.getElementById('resDepart').value;
            const destination = document.getElementById('resDestination').value;
            const date = document.getElementById('resDate').value;
            const passagers = document.getElementById('resPassagers').value;

            if (!client) {
                showError('resClientError', 'resClient');
                isValid = false;
            }

            if (!depart) {
                showError('resDepartError', 'resDepart');
                isValid = false;
            }

            if (!destination) {
                showError('resDestinationError', 'resDestination');
                isValid = false;
            }

            if (!date) {
                showError('resDateError', 'resDate');
                isValid = false;
            }

            if (!passagers || passagers < 1) {
                showError('resPassagersError', 'resPassagers');
                isValid = false;
            }

            return isValid;
        }

        // === GESTION DU CONTACT ===
        function submitContact(event) {
            event.preventDefault();
            
            if (!validateContactForm()) {
                return;
            }

            // Simuler l'envoi du message
            const nom = document.getElementById('contactNom').value;
            const email = document.getElementById('contactEmail').value;
            const tel = document.getElementById('contactTel').value;
            const sujet = document.getElementById('contactSujet').value;
            const message = document.getElementById('contactMessage').value;

            console.log('Message envoyé:', { nom, email, tel, sujet, message });
            
            showSuccess('contactSuccess', 'Votre message a été envoyé avec succès! Nous vous répondrons sous 24h.');
            document.getElementById('contactForm').reset();
        }

        function validateContactForm() {
            let isValid = true;
            clearErrors('contact');

            const nom = document.getElementById('contactNom').value.trim();
            const email = document.getElementById('contactEmail').value.trim();
            const tel = document.getElementById('contactTel').value.trim();
            const sujet = document.getElementById('contactSujet').value;
            const message = document.getElementById('contactMessage').value.trim();

            if (!nom) {
                showError('contactNomError', 'contactNom');
                isValid = false;
            }

            if (!email || !validateEmail(email)) {
                showError('contactEmailError', 'contactEmail');
                isValid = false;
            }

            if (!tel) {
                showError('contactTelError', 'contactTel');
                isValid = false;
            }

            if (!sujet) {
                showError('contactSujetError', 'contactSujet');
                isValid = false;
            }

            if (!message) {
                showError('contactMessageError', 'contactMessage');
                isValid = false;
            }

            return isValid;
        }

        // === FONCTIONS UTILITAIRES ===
        function validateEmail(email) {
            const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            return re.test(email);
        }

        function showError(errorId, inputId) {
            document.getElementById(errorId).classList.add('show');
            document.getElementById(inputId).classList.add('error');
        }

        function clearErrors(prefix) {
            document.querySelectorAll('.error-message').forEach(el => {
                el.classList.remove('show');
            });
            document.querySelectorAll('input, select, textarea').forEach(el => {
                el.classList.remove('error');
            });
        }

        function showSuccess(elementId, message) {
            const successElement = document.getElementById(elementId);
            successElement.textContent = message;
            successElement.classList.add('show');
            
            setTimeout(() => {
                successElement.classList.remove('show');
            }, 5000);
        }

        // Initialisation
        window.onload = function() {
            displayOffres();
            displayReservations();
        };
   
