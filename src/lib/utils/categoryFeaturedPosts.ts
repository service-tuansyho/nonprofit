import type { Post } from "@/types";
import { slugify } from "@/lib/utils/textConverter";

const getUniqueCategoryFeaturedPosts = (posts: Post[], categories: string[]) => {
  const candidatesByCategory = new Map<string, Post[]>();

  categories.forEach((category) => {
    const categorySlug = slugify(category);
    const seenImages = new Set<string>();
    const candidates: Post[] = [];

    posts.forEach((post) => {
      const image = post.frontmatter.image;
      const belongsToCategory = post.frontmatter.categories.some(
        (postCategory) => slugify(postCategory) === categorySlug,
      );

      if (!image || !belongsToCategory || seenImages.has(image)) {
        return;
      }

      seenImages.add(image);
      candidates.push(post);
    });

    candidates.sort(
      (a, b) =>
        a.frontmatter.categories.length - b.frontmatter.categories.length,
    );

    candidatesByCategory.set(categorySlug, candidates);
  });

  const categoryOrder = [...candidatesByCategory.entries()]
    .sort(
      ([a, aCandidates], [b, bCandidates]) =>
        aCandidates.length - bCandidates.length || a.localeCompare(b),
    )
    .map(([category]) => category);
  const imageOwners = new Map<string, string>();
  const featuredPosts = new Map<string, Post>();

  const assignImage = (
    category: string,
    visitedImages: Set<string>,
  ): boolean => {
    for (const post of candidatesByCategory.get(category) || []) {
      const image = post.frontmatter.image;
      if (!image || visitedImages.has(image)) {
        continue;
      }

      visitedImages.add(image);
      const currentOwner = imageOwners.get(image);
      if (!currentOwner || assignImage(currentOwner, visitedImages)) {
        imageOwners.set(image, category);
        featuredPosts.set(category, post);
        return true;
      }
    }

    return false;
  };

  categoryOrder.forEach((category) => {
    assignImage(category, new Set());
  });

  return featuredPosts;
};

export default getUniqueCategoryFeaturedPosts;
