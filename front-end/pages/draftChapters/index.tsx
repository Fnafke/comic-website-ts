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
        <h1 className="page-title text-center">Draft Chapters</h1>
        <ChaptersOverview chapterType={'Draft'}/>
    </main>
    <Footer/>
  </>
}

export default draftChaptersPage;