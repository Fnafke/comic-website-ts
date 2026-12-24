import FadeInSection from "@/Components/FadeInSection";
import Footer from "@/Components/Footer";
import Header from "@/Components/Header";
import Countdown from "@/Components/homepage/Countdown";
import LatestChapters from "@/Components/draftChapters/LatestChapters";
import Link from "next/link";
import { NEXT_CHAPTER_RELEASE } from "@/config/release";
import Seo from "@/Components/SEO";

const HomePage = () => {
  return <>
    <Seo title="Introduction | Subvero" description="Subvero is a comic about tragedy, revenge and hatred." />
    <Header/>
    <Countdown chapterNumber={NEXT_CHAPTER_RELEASE.chapterNumber} date={NEXT_CHAPTER_RELEASE.date}/>
    <main className="page">
      <FadeInSection>
        <section className="max-w-3xl">
          <p className="eyebrow">Introduction</p>
          <h1 className="mt-3 text-6xl font-black uppercase tracking-wide text-white max-lg:text-4xl">Subvero</h1>
          <ul className="mt-5 flex flex-wrap gap-2" aria-label="Themes">
            <li className="chip">Tragedy</li>
            <li className="chip">Revenge</li>
            <li className="chip">Hatred</li>
          </ul>
          <p className="prose-block mt-6">
            I originally started writing and drawing this comic as a way to procrastinate during exam season. 
            However, over time, it has grown into something I genuinely enjoy doing in my free time. Subvero is a story of tragedy, revenge, and hatred. 
            The protagonist, Yuta Tokito (originally referred to as Jotaro Kujo in the Draft Chapters), lost his family at a young age 
            to the powerful and dangerous Dio Brando. Ever since, he has dedicated his life to stopping Dio and his organization once 
            and for all. Along the way, Yuta encounters various allies who join him in his mission. 
            The story has undergone significant changes over the years in the Draft Chapters and is now in need of a rewrite. 
            The rewritten chapters will be available separately, as the draft version only represents about 40% of the full story.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href={'/draftChapters/Draft/1'} className="btn-primary">Start reading</Link>
            <Link href={'/draftChapters'} className="btn-outline">All chapters</Link>
          </div>
        </section>
      </FadeInSection>

      <FadeInSection className="mt-16">
        <LatestChapters/>
      </FadeInSection>

      <FadeInSection className="mt-16 border-t border-neutral-700 pt-12">
        <h2 className="section-bar">Characters</h2>
        <p className="prose-block mt-6">
          As the story progresses, the character page will be regularly updated with the latest information on each character. 
          These updates can range from small additions, such as new abilities, to major revelations like full backstories. 
          Something to look forward to!
        </p>
        <Link href={'/characters'} className="btn-outline mt-8">Characters</Link>
      </FadeInSection>
    </main>
    <Footer/>
  </>
}

export default HomePage;