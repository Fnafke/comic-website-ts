import SingleChapterOverview from "@/Components/draftChapters/SingleChapterOverview";
import Footer from "@/Components/Footer";
import Header from "@/Components/Header";
import ChapterService from "@/services/ChapterService";
import { Chapter } from "@/types";
import { GetStaticPaths, GetStaticProps } from "next";

type Props = {
    chapterType: string;
    chapterNumber: number;
    title: string;
    description: string | null;
    cover: string | null;
};

const DraftChapterPage = ({ chapterType, chapterNumber, title, description, cover }: Props) => (
    <>
        <Header />
        <main className="page">
            <p className="mx-auto mb-10 w-full max-w-[700px] border border-neutral-500 bg-black px-4 py-3 text-center text-sm font-semibold uppercase tracking-[0.2em] text-white">
                The draft chapters are read from left to right
            </p>
            <SingleChapterOverview
                chapterType={chapterType}
                chapterNumber={chapterNumber}
                title={title}
                description={description}
                cover={cover}
            />
        </main>
        <Footer />
    </>
);

// Build no chapter pages up front; each one is generated on its first visit
export const getStaticPaths: GetStaticPaths = async () => ({
    paths: [],
    fallback: "blocking",
});

export const getStaticProps: GetStaticProps<Props> = async ({ params }) => {
    const chapterType = params?.Draft as string;
    const chapterNumber = Number(params?.draftChapter);

    if (!["Draft", "Final"].includes(chapterType) || !Number.isInteger(chapterNumber)) {
        return { notFound: true };
    }

    const props: Props = {
        chapterType,
        chapterNumber,
        title: `Chapter ${chapterNumber} | Subvero`,
        description: null,
        cover: null,
    };

    try {
        // On an error, the backend sends { errorMessage } instead of a chapter
        const chapter: Chapter & { errorMessage?: string } =
            await ChapterService.getChapter(chapterType, chapterNumber);

        if (chapter.errorMessage === "This chapter does not exist!") {
            return { notFound: true, revalidate: 60 };
        }

        if (chapter.chapterTitle) {
            props.title = `Chapter ${chapterNumber}: ${chapter.chapterTitle} | Subvero`;
            props.description = chapter.chapterDescription;

            const images = await ChapterService.fetchImages(chapter.chapterCoverHash);
            props.cover = images.data?.[0]?.link ?? null;
        }
    } catch (error) {
        console.error("Could not load chapter metadata:", error);
    }

    return { props, revalidate: props.cover ? 300 : 10 };
};

export default DraftChapterPage;