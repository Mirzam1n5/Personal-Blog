export function seriesSlug(name: string): string {
  return name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9а-яё]+/gi, '-')
    .replace(/^-+|-+$/g, '');
}

export function sortSeriesPosts(posts: any[]): any[] {
  return [...posts].sort((a, b) => {
    const ao = a.data.seriesOrder;
    const bo = b.data.seriesOrder;
    if (ao != null && bo != null) return ao - bo;
    if (ao != null) return -1;
    if (bo != null) return 1;
    return new Date(a.data.date).getTime() - new Date(b.data.date).getTime();
  });
}

export function groupBySeries(allPosts: any[]) {
  const map = new Map<string, any[]>();
  for (const post of allPosts) {
    const name = post.data.series;
    if (!name) continue;
    if (!map.has(name)) map.set(name, []);
    map.get(name)!.push(post);
  }

  const groups = Array.from(map.entries()).map(([name, posts]) => ({
    name,
    slug: seriesSlug(name),
    posts: sortSeriesPosts(posts),
  }));

  groups.sort((a, b) => {
    const aLatest = Math.max(...a.posts.map(p => new Date(p.data.date).getTime()));
    const bLatest = Math.max(...b.posts.map(p => new Date(p.data.date).getTime()));
    return bLatest - aLatest;
  });

  return groups;
}
