import config from "@/config/config.json";
import { getSinglePage } from "@/lib/contentParser";
import { getTaxonomy } from "@/lib/taxonomyParser";
import { sortByDate } from "@/lib/utils/sortFunctions";
import getUniqueCategoryFeaturedPosts from "@/lib/utils/categoryFeaturedPosts";
import { humanize } from "@/lib/utils/textConverter";
import taxonomyFilter from "@/lib/utils/taxonomyFilter";
import ImageFallback from "@/helpers/ImageFallback";
import PageHeader from "@/partials/PageHeader";
import SeoMeta from "@/partials/SeoMeta";
import Link from "next/link";
import { FaArrowRight } from "react-icons/fa";
import { Post } from "@/types";

const Categories = () => {
  const { blog_folder } = config.settings;
  const categories = getTaxonomy(blog_folder, "categories").sort((a, b) =>
    humanize(a).localeCompare(humanize(b)),
  );
  const posts: Post[] = sortByDate(getSinglePage(blog_folder));
  const categoryFeaturedPosts = getUniqueCategoryFeaturedPosts(
    posts,
    categories,
  );
  const fallbackImage = "/images/image-placeholder.png";
  const descriptions: Record<string, string> = {
    agriculture:
      "Explore the crops, animals, and farming systems that have shaped how societies eat and grow.",
    biology:
      "Uncover the living systems, evolutionary forces, and adaptations that shape life.",
    culture:
      "Explore the traditions, ideas, and shared stories that connect communities across time.",
    food: "Discover how ingredients, cooking, and changing tastes tell the story of human life.",
    health:
      "Understand the body, wellbeing, and the habits that support healthier lives.",
    history:
      "Trace the people, events, and everyday choices that shaped the world we live in.",
    science:
      "Make sense of the discoveries and natural forces behind the world around us.",
  };

  return (
    <>
      <SeoMeta
        title="Explore Topics | Knowledge Around Us"
        description="Browse Knowledge Around Us articles by topic, from history and culture to science, health, food, and agriculture."
      />
      <PageHeader title="Explore Topics" />
      <section className="section">
        <div className="container">
          <div className="mb-10 max-w-2xl">
            <p className="mb-2 text-sm font-bold uppercase tracking-[0.18em] text-text-light dark:text-darkmode-text-light">
              Browse the library
            </p>
            <h2 className="mb-4">Find your next curiosity</h2>
            <p className="text-lg text-text dark:text-darkmode-text">
              Explore thoughtful stories and fresh perspectives across the
              subjects that shape our world.
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((category) => {
              const categoryPosts = taxonomyFilter(
                posts,
                "categories",
                category,
              );
              const featuredPost = categoryFeaturedPosts.get(category);
              const name = humanize(category);

              return (
                <Link
                  key={category}
                  href={`/categories/${category}`}
                  className="group overflow-hidden rounded-2xl border border-border bg-body transition duration-300 hover:-translate-y-1 hover:border-primary hover:shadow-lg dark:border-darkmode-border dark:bg-darkmode-body dark:hover:border-darkmode-primary"
                >
                  <div className="overflow-hidden bg-light dark:bg-darkmode-light">
                    <ImageFallback
                      src={featuredPost?.frontmatter.image || fallbackImage}
                      fallback={fallbackImage}
                      width={600}
                      height={360}
                      className="h-56 w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                      alt={featuredPost?.frontmatter.title || `${name} topic`}
                    />
                  </div>
                  <div className="p-6">
                    <div className="mb-3 flex items-start justify-between gap-4">
                      <h3 className="text-2xl">{name}</h3>
                      <span className="shrink-0 rounded-full bg-light px-3 py-1 text-xs font-semibold text-text-light dark:bg-darkmode-light dark:text-darkmode-text-light">
                        {categoryPosts.length}{" "}
                        {categoryPosts.length === 1 ? "article" : "articles"}
                      </span>
                    </div>
                    <p className="mb-5 text-text dark:text-darkmode-text">
                      {descriptions[category] ||
                        `Explore fascinating ideas and stories related to ${name.toLowerCase()}.`}
                    </p>
                    <span className="inline-flex items-center gap-2 text-sm font-bold text-text-dark dark:text-darkmode-text-dark">
                      Explore topic
                      <FaArrowRight className="transition group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
};

export default Categories;
