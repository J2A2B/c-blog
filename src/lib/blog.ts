import { getCollection } from 'astro:content';

export const POSTS_PER_PAGE = 12;

export async function getPublishedPosts() {
	return (await getCollection('blog', ({ data }) => !data.draft)).sort(
		(a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf(),
	);
}

export function getBlogPagePath(page: number) {
	return page === 1 ? '/blog/' : `/blog/page/${page}/`;
}
