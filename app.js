// Project #1 — the display: it reads and writes the page. Checked in the browser, not by the tests.
// The two import lines are already written: they bring the data and the functions of logic.js
// (modules are explained in week 10). Open the page with Live Preview, never with a double click.
// import { MUSEUMS } from './data/musees-bretagne.js';
// api.js construit l'adresse de la requête
import { buildMuseumsUrl } from './api.js';
// loading.js demande les musées à cette adresse
import { loadMuseums } from './loading.js';
import { searchMuseums, filterByDepartment, museumLabel } from './logic.js';




// favorites.js relit les favoris enregistrés (US-7)
import { FAVORITES_KEY, readFavorites } from './favorites.js';






// Le tableau des musées : vide avant la réponse
let museums = [];


// US-7 : au chargement, les favoris enregistrés
let favorites = readFavorites(localStorage.getItem(FAVORITES_KEY));




// On récupère les éléments HTML qui afficheront les résultats et les informations.
const summary = document.querySelector('#resume');
const list = document.querySelector('#liste');
const searchForm = document.querySelector('#recherche');
const searchInput = document.querySelector('#champ-recherche');
const searchMessage = document.querySelector('#erreur-recherche');
const clearSearchButton = document.querySelector('#effacer-recherche');
const departmentSelect = document.querySelector('#departement');
const imageDialog = document.querySelector('#image-dialog');
const museumName = document.querySelector('#museum-name');
const museumCity = document.querySelector('#museum-city');
const museumDepartment = document.querySelector('#museum-department');
// Le paragraphe qui dit où en est le chargement
const stateBox = document.querySelector('#etat');
const favoritesText = document.querySelector('#favoris');




function renderFavoritesCount() {
  const numberOfFavorites = favorites.length;
  const favoritesWord = numberOfFavorites > 1 ? 'favoris' : 'favori';
  favoritesText.textContent = `${numberOfFavorites} ${favoritesWord}`;
}


// Cette fonction affiche dans la page la liste des musées reçue.
function renderMuseums(found) {
  // On vide la liste avant d'afficher les nouveaux résultats.
  list.textContent = '';




  // On compte le nombre de musées à afficher.
  const numberOfMuseums = found.length;
  let museumWord = 'musée';




  // On utilise le pluriel si plusieurs musées sont affichés.
  if (numberOfMuseums > 1) {
    museumWord = 'musées';
  }




  // On écrit le résumé dans l'élément prévu à cet effet.
  summary.textContent = `${numberOfMuseums} ${museumWord} sur ${museums.length}`;
  renderFavoritesCount();




  // On affiche un message si aucun musée ne correspond.
  if (numberOfMuseums === 0) {
    searchMessage.textContent = 'Aucun musée ne correspond à votre recherche.';
  } else {
    // Sinon, on retire tout ancien message d'erreur.
    searchMessage.textContent = '';
  }




  // On parcourt chaque musée pour créer un élément dans la liste HTML.
  for (const museum of found) {
    // On crée une ligne de liste pour le musée.
    const item = document.createElement('li');




    // Le nom du musée ouvre sa fenêtre de détails.
    const museumLink = document.createElement('a');
    museumLink.href = '#';
    museumLink.textContent = museumLabel(museum);




    museumLink.addEventListener('click', (event) => {
      event.preventDefault();




      // On remplace les textes de la fenêtre par les informations du musée.
      museumName.textContent = museum.Nom_officiel;
      museumCity.textContent = museum.Ville;
      museumDepartment.textContent = museum.Departement;




      imageDialog.showModal();
    });




      // On crée un élément pour permettre d'ajouter le musée aux favoris.
    const favoris = document.createElement('button');
      favoris.type = 'button';
      favoris.classList.add('favoris');
   // on vérifie si ce musée est déjà dans favorites
    if (favorites.includes(museum.Identifiant)) {
      item.classList.add('favoris-actifs');
      favoris.textContent = 'Retirer des favoris';
      favoris.setAttribute('aria-pressed', 'true');
    } else {
      favoris.textContent = 'Ajouter aux favoris';
      favoris.setAttribute('aria-pressed', 'false');
    }
    favoris.addEventListener('click', () => {
      if (item.classList.contains('favoris-actifs')) {
      // on enlève l'identifiant du tableau favorites
        favorites = favorites.filter((id) => id !== museum.Identifiant);
        item.classList.remove('favoris-actifs');
        favoris.textContent = 'Ajouter aux favoris';
        favoris.setAttribute('aria-pressed', 'false');
      } else {
      // on ajoute l'identifiant au tableau favorites
        favorites = [...favorites, museum.Identifiant];
        item.classList.add('favoris-actifs');
        favoris.textContent = 'Retirer des favoris';
        favoris.setAttribute('aria-pressed', 'true');
      }
      // US-7 : le tableau en JSON, rangé sous la clé du projet
      localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
      renderFavoritesCount();
    });


    // Le nom est cliquable, la ville reste affichée à côté.
    item.append(museumLink);
    item.append(favoris);
    list.append(item);
  }
}




// Cette fonction met à jour les résultats après une recherche.
function updateSearch() {
  // On récupère le texte écrit dans le champ de recherche.
  const searchText = searchInput.value;




  // On conserve d'abord les musées du département sélectionné.
  const departmentMuseums = filterByDepartment(museums, departmentSelect.value);




  // Puis on cherche le texte uniquement dans cette liste.
  const matchingMuseums = searchMuseums(departmentMuseums, searchText);




  // On affiche les musées trouvés.
  renderMuseums(matchingMuseums);
}




// Cette fonction réagit au changement de département.
function handleDepartmentChange() {
  // On vide la recherche précédente.
  searchInput.value = '';




  // On lance une nouvelle mise à jour des résultats.
  updateSearch();
}




// Cette fonction réagit à l'envoi du formulaire de recherche.
function handleSearchSubmit(event) {
  // On empêche le formulaire de recharger la page.
  event.preventDefault();




  // On lance la recherche avec les valeurs actuelles.
  updateSearch();
}




// Cette fonction efface la recherche et réaffiche tous les musées.
function handleClearSearch() {
  searchInput.value = '';
  departmentSelect.value = '';
  updateSearch();
  searchInput.focus();
}




// Lors de l'envoi du formulaire, on appelle la fonction de recherche.
searchForm.addEventListener('submit', handleSearchSubmit);




// Lors du clic sur Effacer, on réinitialise la recherche.
clearSearchButton.addEventListener('click', handleClearSearch);




// Lors du changement de département, on appelle la fonction correspondante.
departmentSelect.addEventListener('change', handleDepartmentChange);




// Au chargement du script, on affiche tous les musées.
// renderMuseums(museums);




// US-4 — async : cette fonction attend la réponse de l'API
async function start() {
  // L'état chargement : le visiteur sait que ça arrive
  stateBox.textContent = `Chargement des musées...`;
  // try : si la requête échoue, on saute au catch
  try {
    // await : on attend les musées, sans bloquer la page
    const received = await loadMuseums(buildMuseumsUrl());
    // null : le serveur a répondu par une erreur
    if (received === null) {
      // Un message clair pour le visiteur
      stateBox.textContent = 'Serveur en panne. Réessayez plus tard.';
      // return : on s'arrête ici
      return;
    }
    // On garde les musées reçus
    museums = received;
    // L'état succès : le message disparaît
    stateBox.hidden = true;
    // La liste, avec les musées reçus
    renderMuseums(museums);
  } catch (error) {
    // Pour le développeur : la cause, dans la console
    console.error(error);
    // Pas de réponse : un message clair
    stateBox.textContent = 'Pas de connexion. Rechargez la page.'
  }
}




// US-4 — Au chargement de la page : on lance la demande
start();