import ChaptersOverview from "@/Components/draftChapters/ChaptersOverview";
import Footer from "@/Components/Footer";
import Header from "@/Components/Header";
import Countdown from "@/Components/homepage/Countdown";

const draftChaptersPage: React.FC = () => {

    return <>
    <title>Draft Chapters | Subvero</title>
    <Header/>
    <Countdown chapterNumber={1} date={new Date(2027, 6, 7, 0, 0, 0)}/>
    <main className="page">
        <div className="mx-auto w-full max-w-4xl">
            <p className="eyebrow">Subvero</p>
            <h1 className="page-title mt-3">Draft Chapters</h1>
            <p className="mt-3 max-w-2xl text-neutral-300">
                The notebook version of the story. It covers about 40% of the full story.
            </p>
            <ChaptersOverview chapterType={'Draft'}/>
        </div>
    </main>
    <Footer/>
  </>
}

export default draftChaptersPage;