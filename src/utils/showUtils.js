export function sortByRating(shows) {
  return [...shows].sort(
    (a, b) => (b.rating.average ?? 0) - (a.rating.average ?? 0)
  );
}

export function groupByGenre(shows) {
  const groups = shows.reduce((groups, show) => {
    const primaryGenre = show.genres[0];
    if (!primaryGenre) {
      return groups;
    }
    if (!groups[primaryGenre]) {
      groups[primaryGenre] = [];
    }

    groups[primaryGenre].push(show);

    return groups;
  }, {});

  return Object.fromEntries(
    Object.entries(groups).sort(([, a], [, b]) => b.length - a.length)
  );
}
