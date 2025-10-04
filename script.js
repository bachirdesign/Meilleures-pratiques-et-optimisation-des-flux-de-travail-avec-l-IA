// Initialisation des cartes de prix
document.addEventListener('DOMContentLoaded', () => {
  const data = [
    { title: 'Forfait de base', price: '9,99 $/mois', features: ['1 Go de stockage', 'Assistance de base', 'Toutes les fonctionnalités principales'] },
    { title: 'Pro', price: '19,99 $/mois', features: ['10 Go de stockage', 'Assistance prioritaire', 'Intégrations'] },
    { title: 'Entreprise', price: 'Sur demande', features: ['Stockage illimité', 'Gestion dédiée', 'SLA 99.9%'] }
  ];

  if (typeof mountCards === 'function') {
    mountCards('#cards', data);
  } else {
    console.warn('mountCards non disponible');
  }
});