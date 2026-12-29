
import { getDB } from '../../config/database.js';



const indexPage = async (req, res) => {
    const title = 'Accueil';

    res.render('index', {
        title,
        surveySuccess: req.query.sondage === 'success',
        surveyError: null
    });
};

// Formulaire de contact
const contactPost = async (req, res) => {
    try {
        const { nom, email, message } = req.body;

        if (!nom?.trim() || !email?.trim() || !message?.trim()) {
            return res.status(400).send('Tous les champs sont obligatoires.');
        }

        const db = getDB();

        await db.collection('contacts').insertOne({
            nom: nom.trim(),
            email: email.trim(),
            message: message.trim(),
            createdAt: new Date()
        });

        res.status(200).send('Message envoyé avec succès.');

    } catch (error) {
        console.error('Erreur contact :', error);
        res.status(500).send('Erreur lors de l’envoi du message.');
    }
};

// Formulaire de sondage
const sondagePost = async (req, res) => {
    console.log('🚀 NOUVELLE ROUTE SONDAGE EXÉCUTÉE');

    try {
        console.log('DONNÉES :', req.body);
        const {
            typesPlats,
            budget,
            modeService,
            formuleDejeuner,
            petitDejeunerReservation
        } = req.body;

        const answers = {
            typesPlats,
            budget,
            modeService,
            formuleDejeuner,
            petitDejeunerReservation
        };

        const missing = Object.entries(answers)
            .filter(([, value]) => typeof value !== 'string' || !value.trim())
            .map(([key]) => key);

        if (missing.length > 0) {
            console.log('CHAMPS MANQUANTS :', missing);

            return res.status(400).send(
                `Réponses manquantes : ${missing.join(', ')}`
            );
        }

        const db = getDB();

        await db.collection('sondages').insertOne({
            ...answers,
            createdAt: new Date()
        });

        console.log('Sondage enregistré avec succès !');

        res.redirect('/?sondage=success#sondages');

    } catch (error) {
        console.error('Erreur sondage :', error);
        res.status(500).send('Erreur lors de l’enregistrement.');
    }
};

export { indexPage, contactPost, sondagePost };
