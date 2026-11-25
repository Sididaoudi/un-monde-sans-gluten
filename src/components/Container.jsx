/* Ce composant prends n'importe quel contenu

    et l'empêche de s'étirer trop sur les grands écrans

    C'est ici que je vais mettre le max width en écran 

    large moyen et petit écran

    J'écris children en props 

    Puis entre la div ouverte et fermée

    je lui demande d'afficher les children 

    et c'est dans Accueil.jsx

    que je lui dit qui sont les children, dont les 

    élements à afficher


    Son rôle : 
    
    largeur maximale, centrage et 
    
    marges intérieures horizontales 
    
    pour éviter que le contenu touche les bords


    A retenir : Container : largeur maximale, 
    
    centrage et marges intérieures horizontales.

    Section : espaces verticaux et arrière-plan

    Grid : organisation des éléments et espace entre eux -> organisation et espacement des blocs à l'intérieur du Bento.


   
  max-w-7xl	 :Limite la largeur maximale à 1280 px avec l'échelle Tailwind par défaut.

  mx-auto : Centre horizontalement le conteneur.

  px-8 : Ajoute 32 px de padding à gauche et à droite.
*/


function Container({ children }) {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8  ">
      {children}
    </div>
  );
}

export default Container;
