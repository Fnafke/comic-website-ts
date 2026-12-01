import ChaptersOverview from "@/Components/draftChapters/ChaptersOverview";
import Footer from "@/Components/Footer";
import Header from "@/Components/Header";
import Countdown from "@/Components/homepage/Countdown";
import Link from "next/link";

const finalChaptersPage: React.FC = () => {

    return <>
        <title>Final Chapters | Subvero</title>
        <Header/>
        <Countdown chapterNumber={1} date={new Date(2027, 6, 7, 0, 0, 0)}/>
        <main className="page">
            <div className="mx-auto w-full max-w-4xl">
                <p className="eyebrow">Subvero</p>
                <h1 className="page-title mt-3">Final Chapters</h1>
                <div className="panel mt-8 p-6">
                    <p className="eyebrow">Coming soon</p>
                    <p className="mt-3 text-lg text-neutral-200 max-lg:text-base">
                        Visit the{" "}
                        <Link href={'/draftChapters'} className="link">Draft Chapters</Link>{" "}
                        page for the draft version of the story.
                    </p>
                </div>
                <ChaptersOverview chapterType={'Final'}/>
            </div>
        </main>
        <Footer/>
    </>
}

export default finalChaptersPage;