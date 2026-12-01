import SingleChapterOverview from "@/Components/draftChapters/SingleChapterOverview";
import Footer from "@/Components/Footer";
import Header from "@/Components/Header";
import { useRouter } from "next/router";

const draftChapterPage: React.FC = () => {
    const router = useRouter();
    const {Draft, draftChapter} = router.query
    

    return <>
        <title>Draft Chapters | Subvero</title>
        <Header/>
        <main className="page">
            <p className="mx-auto mb-10 w-full max-w-[700px] border border-neutral-500 bg-black px-4 py-3 text-center text-sm font-semibold uppercase tracking-[0.2em] text-white">
                The draft chapters are read from left to right
            </p>
            {Draft && draftChapter && <SingleChapterOverview chapterType={Draft as string} chapterNumber={parseInt(draftChapter as string)}/>}
        </main>
        <Footer/>
    </>
}

export default draftChapterPage;