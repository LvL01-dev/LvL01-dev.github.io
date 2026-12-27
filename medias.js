  // Tant qu'un fichier manque dans Media/, on affiche son nom à la place d'un cadre noir.
  document.querySelectorAll('video, img').forEach(el => {
    const manque = () => {
    // Vidéo pas encore là mais miniature disponible : on montre la miniature.
    if (el.poster) {
      const image = document.createElement('img');
      image.src = el.poster;
      image.alt = '';
      el.replaceWith(image);
      return;
    }
      const bloc = document.createElement('div');
      bloc.className = 'vide';
      bloc.textContent = 'À venir : ' + el.getAttribute('src');
      el.replaceWith(bloc);
    };
    el.addEventListener('error', manque);
    if (el.error || (el.complete && el.naturalWidth === 0)) manque();
  });
