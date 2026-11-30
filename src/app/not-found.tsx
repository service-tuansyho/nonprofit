import SeoMeta from "@/partials/SeoMeta";
import Link from "next/link";

const NotFound = async () => {
  return (
    <>
      <SeoMeta
        title="Page Not Found | Knowledge Around Us"
        description="We couldn't find the page you're looking for. Explore articles about history, culture, science, and health at Knowledge Around Us."
      />
      <section className="section-sm text-center">
        <div className="container">
          <div className="row justify-center">
            <div className="sm:col-10 md:col-8 lg:col-6">
              <span className="text-[8rem] block font-bold text-text-dark dark:text-darkmode-text-dark">
                404
              </span>
              <h1 className="h2 mb-4">We couldn&apos;t find that page</h1>
              <div className="content">
                <p>
                  It may have moved or no longer exist. Browse our articles to
                  discover stories across history, culture, science, and
                  health.
                </p>
              </div>
              <Link href="/categories" className="btn btn-primary mt-8">
                Browse topics
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default NotFound;
