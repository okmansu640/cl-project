import { SectionHeader } from "@/components/SectionHeader";
import { InstagramPost } from "@/sections/InstagramSection/components/InstagramPost";
import { useCarousel } from "@/hooks/useCarousel";

const POSTS = [
  {
    id: "1",
    ariaLabel: "1 / 6",
    href: "https://www.instagram.com/p/DQskxA-Eux-/?img_index=1",
    primaryImageSrc:
      "https://c.animaapp.com/mq38aucc9K75Xv/assets/3c2dbd3bcdfc169ed7e116960b8e3db6.jpg",
    secondaryImageSrc:
      "https://c.animaapp.com/mq38aucc9K75Xv/assets/f0ba38c62bb0fe98b6d5ad966438a3de.jpg",
  },
  {
    id: "2",
    ariaLabel: "2 / 6",
    href: "https://www.instagram.com/p/DPpxe54kkFE/?img_index=1",
    primaryImageSrc:
      "https://c.animaapp.com/mq38aucc9K75Xv/assets/884dbda49d79ccb845ab287e92d6a43a.jpg",
    secondaryImageSrc:
      "https://c.animaapp.com/mq38aucc9K75Xv/assets/2752559feee33eb7a53010cecc623dca.jpg",
  },
  {
    id: "3",
    ariaLabel: "3 / 6",
    href: "",
    primaryImageSrc:
      "https://c.animaapp.com/mq38aucc9K75Xv/assets/7826753803b7fe1aafaacc1de844f99c.jpg",
    secondaryImageSrc:
      "https://c.animaapp.com/mq38aucc9K75Xv/assets/352c6d4ae9ceeb80793d286d2d4e65c9.jpg",
  },
  {
    id: "4",
    ariaLabel: "4 / 6",
    href: "",
    primaryImageSrc:
      "https://c.animaapp.com/mq38aucc9K75Xv/assets/d6b4646174854b356c4f321aebc9c9f0.jpg",
    secondaryImageSrc:
      "https://c.animaapp.com/mq38aucc9K75Xv/assets/6141494d8ac2a6f8d96d9ddaff6dbbae.jpg",
  },
  {
    id: "5",
    ariaLabel: "5 / 6",
    href: "",
    primaryImageSrc:
      "https://c.animaapp.com/mq38aucc9K75Xv/assets/1456d308008ed11fc3790781f588498c.jpg",
    secondaryImageSrc:
      "https://c.animaapp.com/mq38aucc9K75Xv/assets/d5ac6bbf2de44b613109eaa5e801d71e.jpg",
  },
  {
    id: "6",
    ariaLabel: "6 / 6",
    href: "https://www.instagram.com/p/DWAc77GD1dz/?img_index=1",
    primaryImageSrc:
      "https://c.animaapp.com/mq38aucc9K75Xv/assets/6c67c0ab506195bf5b997c0c7ede1a20.jpg",
    secondaryImageSrc:
      "https://c.animaapp.com/mq38aucc9K75Xv/assets/a145d3afa41d0e80c40e705590bc6969.jpg",
  },
];

const VISIBLE_DESKTOP = 4;
const VISIBLE_MOBILE = 2;

export const InstagramSection = () => {
  const total = POSTS.length;
  const { current, next, prev, go } = useCarousel({
    total: Math.max(1, total - VISIBLE_DESKTOP + 1),
    autoPlayInterval: 5000,
  });
  const mobile = useCarousel({
    total: Math.max(1, total - VISIBLE_MOBILE + 1),
    autoPlayInterval: 5000,
  });

  return (
    <section className="caret-transparent outline-[3px] no-underline mt-[100px] md:mt-[150px]">
      <div className="box-border caret-transparent max-w-full outline-[3px] no-underline w-[1600px] mx-auto px-[9.375px] md:px-8">
        <SectionHeader
          variant="instagram"
          title="엑슬리퍼 공식 Instagram"
          linkHref="https://www.instagram.com/xlipper.official/"
          linkText="@xlipper.official"
          subtitle=""
          imageSrc=""
          imageAlt=""
        />

        <div className="relative">
          {/* Desktop slider */}
          <div className="hidden md:block overflow-hidden mx-5">
            <div
              className="flex transition-transform duration-500 ease-in-out"
              style={{
                transform: `translateX(-${current * (100 / VISIBLE_DESKTOP)}%)`,
              }}
            >
              {POSTS.map((post) => (
                <div key={post.id} className="shrink-0 w-1/4 px-2">
                  <InstagramPost
                    ariaLabel={post.ariaLabel}
                    href={post.href}
                    primaryImageSrc={post.primaryImageSrc}
                    secondaryImageSrc={post.secondaryImageSrc}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Mobile slider */}
          <div className="block md:hidden overflow-hidden">
            <div
              className="flex transition-transform duration-500 ease-in-out"
              style={{
                transform: `translateX(-${mobile.current * (100 / VISIBLE_MOBILE)}%)`,
              }}
            >
              {POSTS.map((post) => (
                <div key={post.id} className="shrink-0 w-1/2 px-1.5">
                  <InstagramPost
                    ariaLabel={post.ariaLabel}
                    href={post.href}
                    primaryImageSrc={post.primaryImageSrc}
                    secondaryImageSrc={post.secondaryImageSrc}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Nav buttons */}
          <button
            onClick={() => {
              next();
              mobile.next();
            }}
            aria-label="Next slide"
            className="items-center flex h-9 w-9 justify-center absolute -translate-y-1/2 z-10 rounded-full border border-zinc-300 bg-white hover:bg-zinc-100 transition-colors shadow -right-1 top-1/2 md:right-0"
          >
            <img
              src="https://c.animaapp.com/mq38aucc9K75Xv/assets/icon-9.svg"
              alt="Next"
              className="h-4 w-4 object-contain"
            />
          </button>
          <button
            onClick={() => {
              prev();
              mobile.prev();
            }}
            aria-label="Previous slide"
            className="items-center flex h-9 w-9 justify-center absolute -translate-y-1/2 z-10 rounded-full border border-zinc-300 bg-white hover:bg-zinc-100 transition-colors shadow -left-1 top-1/2 md:left-0"
          >
            <img
              src="https://c.animaapp.com/mq38aucc9K75Xv/assets/icon-10.svg"
              alt="Prev"
              className="h-4 w-4 object-contain"
            />
          </button>

          {/* Dots */}
          <div className="flex justify-center gap-1.5 mt-5">
            {Array.from({
              length: Math.max(1, total - VISIBLE_DESKTOP + 1),
            }).map((_, i) => (
              <button
                key={i}
                onClick={() => {
                  go(i);
                  mobile.go(i);
                }}
                aria-label={`Go to slide ${i + 1}`}
                className={`h-1.5 rounded-full border border-zinc-900 transition-all duration-300 ${
                  i === current ? "bg-zinc-900 w-4" : "bg-white w-1.5"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
