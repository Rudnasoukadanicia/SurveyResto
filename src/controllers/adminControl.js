import { getDB } from '../../config/database.js';
import brcypt from 'bcrypt';

// affiche la page de connexion

const loginPage = (req, res) => {
    res.render('admin/login', {
        title: 'Connexion Admin',
        error: null
    });
}

// verifier les identifiants

const loginAdmin = async (req, res) => {
    try {
        const { email, password } = req.body;

        const adminEmail = process.env.ADMIN_EMAIL;
        const adminPasswordHash = process.env.ADMIN_PASSWORD_HASH;

        if (!adminEmail || !adminPasswordHash) {
            return res.status(500).send('Configuration administrative incomplète.');
        }

        const passwordIsValid = await brcypt.compare(password, adminPasswordHash);

        if (email !== adminEmail || !passwordIsValid) {
            return res.status(401).render('admin/login', {
                title: 'Connexion administrateur',
                error: 'Identifiants incorrects.'
            });
        }

        req.session.admin = true;

        req.session.save((err) => {
            if (err) {
                console.error('Erreur de sauvegarde de session :', err);
                return res.status(500).send('Erreur lors de la création de la session.');
            }

            return res.redirect('/admin/dashboard');
        });
    } catch (error) {
        console.error('Erreur lors de la connexion de l\'administrateur :', error);
        res.status(500).send('Erreur interne du serveur');
    }
};

const dashboardPage = async (req, res) => {
    try {
        const db = getDB();

        const sondages = await db.collection('sondages')
            .find()
            .sort({ createdAt: -1 })
            .toArray();

        const contacts = await db.collection('contacts')
            .find()
            .sort({ createdAt: -1 })
            .toArray();

        // Nombre total de participants
        const totalSondages = sondages.length;

        // Nombre total de contacts
        const totalContacts = contacts.length;

        // Calcul des statistiques par question
        const compterReponses = (champ) => {
            const resultats = {};

            sondages.forEach((sondage) => {
                const reponse = sondage[champ];

                if (reponse) {
                    resultats[reponse] = (resultats[reponse] || 0) + 1;
                }
            });

            return Object.entries(resultats).map(([reponse, nombre]) => ({
                reponse,
                nombre,
                pourcentage: totalSondages > 0
                    ? Math.round((nombre / totalSondages) * 100)
                    : 0
            }));
        };

        // Statistiques des cinq questions
        const statistiques = {
            typesPlats: compterReponses('typesPlats'),
            budget: compterReponses('budget'),
            modeService: compterReponses('modeService'),
            formuleDejeuner: compterReponses('formuleDejeuner'),
            petitDejeunerReservation: compterReponses('petitDejeunerReservation')
        };

        res.render('admin/dashboard', {
            title: 'Dashboard LOUBOMO',
            sondages,
            contacts,
            totalSondages,
            totalContacts,
            statistiques
        });

    } catch (error) {
        console.error('Erreur dashboard :', error);
        res.status(500).send('Erreur interne du serveur');
    }
};


// Deconnexion de l'administrateur

const logoutAdmin = (req, res) => {
    req.session.destroy((err) => {
        if (err) {
            return res.status(500).send('Erreur lors de la déconnexion.');
        }
        res.clearCookie('connect.sid');
        res.redirect('/admin/login');
    })
}


export { dashboardPage, logoutAdmin, loginPage, loginAdmin };