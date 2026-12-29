Pour generatePassword.js pour cree le hast de passe word  : import brcypt from 'bcrypt';

const password = 'ton_mot_de_passe_admin'; // Remplacez par le mot de passe souhaité
const hash = await bcrypt.hash(password, 10);

console.log(hash); // Affiche le hash dans la console pour que vous puissiez le copier dans votre fichier .env



        <!-- Section des sondages -->
        <section class="sondage" id="sondages">
        
            <h2>Les Sondages</h2>
        
            <article class="boite">
        
                <div class="boite_img">
                    <img src="/images/resto.jpeg" alt="Restaurant">
                    <img src="/images/raviolis.jpeg" alt="plat de raviolis">
                    <img src="/images/boeuf.jpeg" alt="plat de boeuf">
                    <!-- <img src="/images/petitdejeuner.jpeg" alt="plat de petit déjeuner"> -->
                    <img src="/images/service.png" alt="service">
                    <img src="/images/boisson.jpeg" alt="boisson">


                </div>
        
                <div class="boite-contente">
        
                    <h3>Aidez-nous à créer votre futur restaurant !</h3>
        
                    <p class="description">
                        Nous préparons l'ouverture de LOUBOMO, un restaurant qui souhaite
                        proposer des repas accessibles, savoureux et adaptés à votre quotidien.
                        Prenez quelques instants pour répondre à ces quatre questions.
                        Vos réponses nous aideront à mieux vous servir.
                    </p>
        
                    <!-- Formulaire -->
                    <form action="/sondageQuestion" method="POST">
        
                        <div class="form-group">
                            <label>
                                1. Quels types de plats aimeriez-vous trouver chez LOUBOMO ?
                            </label>
                        
                            <div class="options-group">
                                <label><input type="checkbox" name="typesPlats[]" value="Plats congolais traditionnels"> Plats congolais
                                    traditionnels</label>
                                <label><input type="checkbox" name="typesPlats[]" value="Plats africains et internationaux"> Plats africains et
                                    internationaux</label>
                                <label><input type="checkbox" name="typesPlats[]" value="Plats européens et français"> Plats européens et
                                    français</label>
                                <label><input type="checkbox" name="typesPlats[]" value="Plats végétariens et repas équilibrés"> Plats
                                    végétariens et repas équilibrés</label>
                                <label><input type="checkbox" name="typesPlats[]" value="Un peu de tout"> Un peu de tout</label>
                            </div>
                        
                            <label class="sub-question">
                                Quel prix seriez-vous prêt(e) à payer pour un plat ?
                            </label>
                        
                            <div class="options-group">
                                <label><input type="radio" name="budget" value="Moins de 2 000 FCFA" required> Moins de 2 000 FCFA</label>
                                <label><input type="radio" name="budget" value="Entre 2 000 et 3 000 FCFA"> Entre 2 000 et 3 000 FCFA</label>
                                <label><input type="radio" name="budget" value="Entre 3 000 et 4 000 FCFA"> Entre 3 000 et 4 000 FCFA</label>
                                <label><input type="radio" name="budget" value="Plus de 4 000 FCFA"> Plus de 4 000 FCFA</label>
                            </div>
                        </div>
                        
                        <!-- QUESTION 2 : MODE DE SERVICE -->
                        <div class="form-group">
                            <label>
                                2. Quel mode de service préféreriez-vous pour vos repas ?
                            </label>
                        
                            <div class="options-group">
                                <label><input type="radio" name="modeService" value="Manger directement au restaurant" required> Manger
                                    directement au restaurant</label>
                                <label><input type="radio" name="modeService" value="Livraison sur mon lieu de travail"> Recevoir mon repas sur
                                    mon lieu de travail</label>
                                <label><input type="radio" name="modeService" value="Commander et récupérer mon repas"> Commander et venir
                                    récupérer mon repas</label>
                                <label><input type="radio" name="modeService" value="Restaurant et livraison au travail"> Les deux : restaurant
                                    et livraison au travail</label>
                            </div>
                        </div>
                        
                        <!-- QUESTION 3 : FORMULE DEJEUNER -->
                        <div class="form-group">
                            <label>
                                3. Seriez-vous intéressé(e) par une formule déjeuner à 2 000 FCFA,
                                servie sur place, avec une boisson chaude ou froide offerte ?
                            </label>
                        
                            <div class="options-group">
                                <label><input type="radio" name="formuleDejeuner" value="Oui, très intéressé(e)" required> Oui, très
                                    intéressé(e)</label>
                                <label><input type="radio" name="formuleDejeuner" value="Oui, si le repas est suffisamment copieux"> Oui, si le
                                    repas est suffisamment copieux</label>
                                <label><input type="radio" name="formuleDejeuner" value="Peut-être, selon le menu proposé"> Peut-être, selon le
                                    menu proposé</label>
                                <label><input type="radio" name="formuleDejeuner" value="Non, cela ne m'intéresse pas"> Non, cela ne m'intéresse
                                    pas</label>
                            </div>
                        </div>
                        
                        <!-- QUESTION 4 : PETIT-DEJEUNER ET RESERVATION -->
                        <div class="form-group">
                            <label>
                                4. Seriez-vous intéressé(e) par un petit-déjeuner équilibré chez LOUBOMO,
                                servi entre 8 h et 11 h, à 1 500 FCFA, comprenant un petit-déjeuner
                                accompagné d'un dessert à base de fruits de saison ?
                                Et aimeriez-vous également pouvoir réserver une table à l'avance
                                pour votre heure d'arrivée ?
                            </label>
                        
                            <div class="options-group">
                                <label><input type="radio" name="petitDejeunerReservation" value="Formule et réservation" required> Oui,
                                    j'aimerais profiter de cette formule et pouvoir réserver.</label>
                                <label><input type="radio" name="petitDejeunerReservation" value="Formule sans réservation"> Oui, mais sans
                                    réservation.</label>
                                <label><input type="radio" name="petitDejeunerReservation" value="Réservation uniquement"> Je serais
                                    intéressé(e) par la réservation, mais pas forcément par cette formule.</label>
                                <label><input type="radio" name="petitDejeunerReservation" value="Aucun intérêt"> Non, cela ne m'intéresse
                                    pas.</label>
                            </div>
                        </div>
                        
                        <button type="submit" class="btn-sondages">
                            Envoyer mes réponses
                        </button>
                        
                    </form>
        </section>