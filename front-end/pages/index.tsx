import FadeInSection from "@/Components/FadeInSection";
import Footer from "@/Components/Footer";
import Header from "@/Components/Header";
import Countdown from "@/Components/homepage/Countdown";
import Link from "next/link";

const HomePage = () => {
  return <>
    <title>Introduction | Subvero</title>
    <Header/>
    <Countdown chapterNumber={1} date={new Date(2027, 6, 7, 0, 0, 0)}/>
    <main className="page">
      <FadeInSection>
        <p className="eyebrow">Subvero</p>
        <h1 className="page-title mt-3">Introduction</h1>
      </FadeInSection>
      <FadeInSection className="mt-8">
        <p className="prose-block">
          I originally started writing and drawing this comic as a way to procrastinate during exam season. 
          However, over time, it has grown into something I genuinely enjoy doing in my free time. Subvero is a story of tragedy, revenge, and hatred. 
          The protagonist, Yuta Tokito (originally referred to as Jotaro Kujo in the Draft Chapters), lost his family at a young age 
          to the powerful and dangerous Dio Brando. Ever since, he has dedicated his life to stopping Dio and his organization once 
          and for all. Along the way, Yuta encounters various allies who join him in his mission. 
          The story has undergone significant changes over the years in the Draft Chapters and is now in need of a rewrite. 
          The rewritten chapters will be available separately, as the draft version only represents about 40% of the full story.
        </p>
      </FadeInSection>
      <FadeInSection className="mt-16 border-t border-neutral-700 pt-12">
        <h2 className="section-title">Characters</h2>
      </FadeInSection>
      <FadeInSection className="mt-6">
        <p className="prose-block">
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