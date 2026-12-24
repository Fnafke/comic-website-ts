import Footer from "@/Components/Footer";
import Header from "@/Components/Header";
import Countdown from "@/Components/homepage/Countdown";
import Seo from "@/Components/SEO";
import { NEXT_CHAPTER_RELEASE } from "@/config/release";
import Link from "next/link";

const charactersPage: React.FC = () => {

    return <>
        <Seo title="Characters | Subvero" description="The characters of Subvero." />
        <Header/>
        <Countdown chapterNumber={NEXT_CHAPTER_RELEASE.chapterNumber} date={NEXT_CHAPTER_RELEASE.date}/>
        <main className="page">
            <div className="mx-auto w-full max-w-4xl">
                <p className="eyebrow">Subvero</p>
                <h1 className="page-title mt-3">Characters</h1>
                <div className="panel mt-8 p-6">
                    <p className="eyebrow">Coming soon</p>
                    <p className="mt-3 text-lg text-neutral-200 max-lg:text-base">
                        This page will feature all the characters in the story. In the meantime, you can explore the{" "}
                        <Link href={'/draftChapters'} className="link">Draft Chapters</Link>{" "}
                        page for the draft version of the story.
                    </p>
                </div>
            </div>
        </main>
        <Footer/>
    </>
}

export default charactersPage;