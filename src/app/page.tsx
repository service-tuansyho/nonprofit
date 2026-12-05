import config from "@/config/config.json";
import ImageFallback from "@/helpers/ImageFallback";
import { getListPage, getSinglePage } from "@/lib/contentParser";
import { getTaxonomy } from "@/lib/taxonomyParser";
import dateFormat from "@/lib/utils/dateFormat";
import getUniqueCategoryFeaturedPosts from "@/lib/utils/categoryFeaturedPosts";
import { sortByDate } from "@/lib/utils/sortFunctions";
import {
  humanize,
  markdownify,
  plainify,
  slugify,
} from "@/lib/utils/textConverter";
import SeoMeta from "@/partials/SeoMeta";
import { Post } from "@/types";
import Link from "next/link";
import { FaArrowRight, FaBookOpen, FaRegClock } from "react-icons/fa";

const Home = () => {
  const homepage = getListPage("homepage/_index.md");
  const { frontmatter } = homepage;
  const posts: Post[] = sortByDate(getSinglePage(config.settings.blog_folder));
  const latestPosts = posts.slice(0, 3);
  const categoryFeaturedPosts = getUniqueCategoryFeaturedPosts(
    posts,
    getTaxonomy(config.settings.blog_folder, "categories"),
  );
  const fallbackImage = "/images/image-placeholder.png";
  const heroPost = latestPosts.find((post) => post.frontmatter.image);
  const heroImage = heroPost?.frontmatter.image || fallbackImage;

  const topics = [
    {
      name: "History",
      description: "Discover how people lived and how the past shaped us",
    },
    {
      name: "Culture",
      description: "Explore the traditions, creativity, and stories we share",
    },
    {
      name: "Science",
      description: "Understand the ideas and discoveries behind everyday life",
    },
    {
      name: "Health",
      description: "Learn about wellbeing, habits, and how our bodies work",
    },
  ].map((topic) => {
    const post = categoryFeaturedPosts.get(slugify(topic.name));

    return {
      ...topic,
      image: post?.frontmatter.image || fallbackImage,
      imageAlt: post?.frontmatter.title || topic.name,
    };
  });

  return (
    <>
      <SeoMeta
        title={frontmatter.banner.title}
        meta_title={frontmatter.banner.meta_title}
        description={frontmatter.banner.content}
      />

      <section className="overflow-hidden border-b border-border dark:border-darkmode-border">
        <div className="container py-16 md:py-24 xl:py-28">
          <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
            <div>
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-light px-4 py-2 text-sm font-semibold text-text-dark dark:border-darkmode-border dark:bg-darkmode-light dark:text-white">
                <FaBookOpen className="text-primary dark:text-darkmode-primary" />
                A small library for curious minds
              </div>
              <h1
                className="max-w-4xl text-[3.25rem] leading-[1.02] md:text-[4.5rem] xl:text-[5.5rem]"
                dangerouslySetInnerHTML={markdownify(
                  frontmatter.banner.title,
                )}
              />
              <p
                className="mt-7 max-w-2xl text-lg text-text md:text-xl"
                dangerouslySetInnerHTML={markdownify(
                  frontmatter.banner.content,
                )}
              />
              <div className="mt-9 flex flex-wrap gap-4">
                <Link className="btn btn-primary" href="/blog">
                  Explore knowledge
                  <FaArrowRight className="ml-2 inline-block" />
                </Link>
                <Link className="btn btn-outline-primary" href="/categories">
                  Browse topics
                </Link>
              </div>
            </div>

            <div className="relative">
              <div className="absolute -left-8 -top-8 h-28 w-28 rounded-full bg-primary/10 dark:bg-white/5" />
              <div className="relative ml-auto max-w-md rotate-2 rounded-[2rem] border border-border bg-light p-5 shadow-[0_24px_80px_rgba(0,0,0,0.10)] dark:border-darkmode-border dark:bg-darkmode-light">
                <div className="overflow-hidden rounded-[1.35rem] bg-body dark:bg-darkmode-body">
                  <ImageFallback
                    src={heroImage}
                    fallback={fallbackImage}
                    width={520}
                    height={360}
                    className="h-72 w-full object-cover"
                    alt={heroPost?.frontmatter.title || "Knowledge around us"}
                    priority
                  />
                </div>
                <div className="-mb-12 ml-auto mr-2 w-[78%] -translate-y-16 rounded-2xl border border-border bg-body p-5 shadow-lg dark:border-darkmode-border dark:bg-darkmode-body">
                  <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-text-light dark:text-darkmode-text-light">
                    Today&apos;s idea
                  </p>
                  <p className="font-secondary text-xl font-bold leading-snug text-text-dark dark:text-white">
                    Curiosity turns ordinary moments into discoveries.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-sm">
        <div className="container">
          <div className="mb-10 flex items-end justify-between gap-6">
            <div>
              <p className="mb-2 text-sm font-bold uppercase tracking-[0.18em] text-text-light dark:text-darkmode-text-light">
                Explore by theme
              </p>
              <h2>What are you curious about?</h2>
            </div>
            <Link
              className="hidden items-center gap-2 font-semibold text-text-dark hover:text-primary dark:text-white dark:hover:text-darkmode-primary md:flex"
              href="/categories"
            >
              All topics <FaArrowRight />
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {topics.map((topic) => {
              return (
                <Link
                  key={topic.name}
                  href={`/categories/${slugify(topic.name)}`}
                  className="group rounded-2xl border border-border p-6 transition duration-300 hover:-translate-y-1 hover:border-primary hover:shadow-lg dark:border-darkmode-border dark:hover:border-darkmode-primary"
                >
                  <div className="mb-5 overflow-hidden rounded-xl bg-light dark:bg-darkmode-light">
                    <ImageFallback
                      src={topic.image}
                      fallback={fallbackImage}
                      width={600}
                      height={360}
                      className="h-36 w-full object-cover transition duration-500 group-hover:scale-105"
                      alt={topic.imageAlt}
                    />
                  </div>
                  <h3 className="mb-2 text-xl">{topic.name}</h3>
                  <p className="mb-5 text-sm text-text dark:text-darkmode-text">
                    {topic.description}
                  </p>
                  <span className="inline-flex items-center gap-2 text-sm font-bold">
                    Explore <FaArrowRight className="transition group-hover:translate-x-1" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-sm bg-light dark:bg-darkmode-light">
        <div className="container">
          <div className="mb-10 text-center">
            <p className="mb-2 text-sm font-bold uppercase tracking-[0.18em] text-text-light dark:text-darkmode-text-light">
              Fresh perspectives
            </p>
            <h2>Latest knowledge</h2>
          </div>

          {latestPosts.length > 0 ? (
            <div className="grid gap-6 lg:grid-cols-3">
              {latestPosts.map((post, index) => (
                <article
                  key={post.slug}
                  className={`group overflow-hidden rounded-2xl border border-border bg-body dark:border-darkmode-border dark:bg-darkmode-body ${
                    index === 0 ? "lg:col-span-1" : ""
                  }`}
                >
                  {post.frontmatter.image && (
                    <Link
                      href={`/blog/${post.slug}`}
                      className="block overflow-hidden"
                    >
                      <ImageFallback
                        src={post.frontmatter.image}
                        width={600}
                        height={360}
                        className="h-56 w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                        alt={post.frontmatter.title}
                      />
                    </Link>
                  )}
                  <div className="p-6">
                    {post.frontmatter.categories?.[0] && (
                      <Link
                        href={`/categories/${slugify(post.frontmatter.categories[0])}`}
                        className="mb-3 inline-block text-xs font-bold uppercase tracking-[0.14em] text-primary dark:text-darkmode-primary"
                      >
                        {humanize(post.frontmatter.categories[0])}
                      </Link>
                    )}
                    <h3 className="mb-3 text-2xl leading-tight">
                      <Link href={`/blog/${post.slug}`}>
                        {post.frontmatter.title}
                      </Link>
                    </h3>
                    <p className="mb-5 line-clamp-3 text-sm text-text dark:text-darkmode-text">
                      {plainify(
                        post.frontmatter.description ||
                          post.content?.slice(0, 180) ||
                          "",
                      )}
                    </p>
                    <div className="flex items-center justify-between border-t border-border pt-4 text-sm text-text-light dark:border-darkmode-border dark:text-darkmode-text-light">
                      {post.frontmatter.date ? (
                        <span>{dateFormat(post.frontmatter.date)}</span>
                      ) : (
                        <span>Knowledge</span>
                      )}
                      <FaRegClock aria-hidden="true" />
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <p className="text-center text-text-light">No articles yet.</p>
          )}

          <div className="mt-10 text-center">
            <Link className="btn btn-outline-primary" href="/blog">
              View all articles
              <FaArrowRight className="ml-2 inline-block" />
            </Link>
          </div>
        </div>
      </section>

      <section className="section-sm">
        <div className="container">
          <div className="rounded-[2rem] bg-primary px-6 py-12 text-center text-white dark:bg-darkmode-primary dark:text-text-dark md:px-12 md:py-16">
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.18em] opacity-70">
              Explore more
            </p>
            <h2 className="mx-auto mb-5 max-w-2xl text-white dark:text-text-dark">
              Curious about the world? Explore stories across history, culture,
              science, and health.
            </h2>
            <Link className="btn btn-light" href="/categories">
              Browse all topics
              <FaArrowRight className="ml-2 inline-block" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;
