import Footer from "@/Components/Footer";
import Header from "@/Components/Header";
import Countdown from "@/Components/homepage/Countdown";
import Link from "next/link";

const charactersPage: React.FC = () => {

    return <>
        <title>Characters | Subvero</title>
        <Header/>
        <Countdown chapterNumber={1} date={new Date(2027, 6, 7, 0, 0, 0)}/>
        <main className="page">
            <h1 className="page-title text-center">Characters</h1>
            <div className="panel mx-auto mt-10 w-full max-w-2xl p-8 text-center max-lg:p-6">
                <p className="eyebrow">Coming soon</p>
                <p className="mt-4 text-lg text-neutral-200 max-lg:text-base">
                    This page will feature all the characters in the story. In the meantime, you can explore the{" "}
                    <Link href={'/draftChapters'} className="link">Draft Chapters</Link>{" "}
                    page for the draft version of the story.
                </p>
            </div>
        </main>
        <Footer/>
    </>
}

export default charactersPage;