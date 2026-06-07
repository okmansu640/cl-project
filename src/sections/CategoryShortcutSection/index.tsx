import { CategoryShortcutItem } from "@/sections/CategoryShortcutSection/components/CategoryShortcutItem";

export const CategoryShortcutSection = () => {
  return (
    <section className="caret-transparent outline-[3px] no-underline mt-[60px] md:mt-[100px]">
      <div className="box-border caret-transparent max-w-full outline-[3px] no-underline w-[1200px] mx-auto px-[9.375px] md:px-8">
        <ul className="flex items-center justify-center gap-4 pl-0 md:gap-10">
          <CategoryShortcutItem
            ariaLabel="1 / 4"
            href="/product/list"
            primaryImageSrc="https://c.animaapp.com/mq38aucc9K75Xv/assets/916211f02f539d220f8783bad5565e70.svg"
            secondaryImageSrc="https://c.animaapp.com/mq38aucc9K75Xv/assets/a4c06cfa9ded60bc4e0ceb5fe7e7dca0.svg"
            label="베스트"
            className=""
          />
          <CategoryShortcutItem
            ariaLabel="2 / 4"
            href="/product/list"
            primaryImageSrc="https://c.animaapp.com/mq38aucc9K75Xv/assets/e312c324aac17d97c8b9e670b9b58b37.svg"
            secondaryImageSrc="https://c.animaapp.com/mq38aucc9K75Xv/assets/a788b184adb612edf661c136c33acfe3.svg"
            label="모든제품"
            className=""
          />
          <CategoryShortcutItem
            ariaLabel="3 / 4"
            href="#review"
            primaryImageSrc="https://c.animaapp.com/mq38aucc9K75Xv/assets/b3b052c0bd4778b04f38430900785e3c.svg"
            secondaryImageSrc="https://c.animaapp.com/mq38aucc9K75Xv/assets/31253de15d2222cfc3f44e0d15cd6b17.svg"
            label="베스트 리뷰"
            className=""
          />
          <CategoryShortcutItem
            ariaLabel="4 / 4"
            href="https://pf.kakao.com/_zbUxfn"
            primaryImageSrc="https://c.animaapp.com/mq38aucc9K75Xv/assets/7f8869c2d4f8fc3621af98148d73b39c.svg"
            secondaryImageSrc="https://c.animaapp.com/mq38aucc9K75Xv/assets/4ec0f5394af5d3233df0109c63c822c9.svg"
            label="고객센터"
            className=""
          />
        </ul>
      </div>
    </section>
  );
};
