import ChapterService from "@/services/ChapterService";
import { Chapter, ImgurImage, ImgurResponse } from "@/types";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import ChapterCommentSection from "./ChapterCommentSection";
import Link from "next/link";
import Seo from "@/Components/Seo";

type Props = {
    chapterType: string;
    chapterNumber: number;
    title: string;
    description: string | null;
    cover: string | null;
}

const SingleChapterOverview: React.FC<Props> = ({chapterNumber, chapterType, title, cover, description}: Props) => {
    const router = useRouter();

    const [chapter, setChapter] = useState<Chapter>();
    const [images, setImages] = useState<ImgurImage[]>([]);
    const [isLatest, setIsLatest] = useState<boolean>(false);
    
    const getChapter = async(chapterNumber: number, chapterType: string): Promise<Chapter> => {
        const chapter = await ChapterService.getChapter(chapterType, chapterNumber);
        setChapter(chapter);
        getChapterImages(chapter);
        return chapter;
    }

    const getChapterImages = async(chapter: Chapter | undefined): Promise<ImgurImage[]> => {
        if (chapter) {
            const response: ImgurResponse = await ChapterService.fetchImages(chapter.chapterImagesHash);
            setImages(response.data ?? []);
            return response.data ?? [];
        }
        return Promise.resolve([])
    }

    const checkIsLatest = async() => {
        const chapters = await ChapterService.getAllChapters(chapterType);
        if (chapterNumber == chapters.length) {
            setIsLatest(true);
        }

    }
    
    useEffect(() => {
        getChapter(chapterNumber, chapterType);
        checkIsLatest()
    },[])

    const sendPrevious = () => {
        const path = router.asPath.substring(0, router.asPath.lastIndexOf('/') + 1);
        const chap: number = chapterNumber - 1;
        router.push(`${path}${chap}`).then(() => {
            router.reload();
        });
    }

    const sendNext = () => {
        const path = router.asPath.substring(0, router.asPath.lastIndexOf('/') + 1);
        const chap: number = chapterNumber + 1;
        router.push(`${path}${chap}`).then(() => {
            router.reload();
        });
    }

    const listPath = chapterType === 'Draft' ? '/draftChapters' : '/finalChapters';

    return <>
        <Seo title={title} image={cover ?? undefined} description={description ?? undefined} />
        <nav aria-label="Breadcrumb" className="mx-auto w-full max-w-[700px] text-xs font-semibold uppercase tracking-[0.2em] text-neutral-400">
            <Link href={listPath} className="transition-colors hover:text-white">{chapterType} chapters</Link>
            <span aria-hidden className="px-2">/</span>
            <span className="text-white">Chapter {chapterNumber}</span>
        </nav>
        <header className="mx-auto mt-6 w-full max-w-[700px]">
            <p className="eyebrow">Chapter {chapter?.chapterNumber}</p>
            <h1 className="page-title mt-3 normal-case">{chapter?.chapterTitle}</h1>
            <p className="panel mt-6 p-5 text-base leading-loose text-neutral-200 break-words">{chapter?.chapterDescription}</p>
        </header>

        {/* Reader bar: stays on screen while scrolling through the pages */}
        <div className="sticky top-0 z-30 mx-auto mt-10 flex w-full max-w-[700px] items-center justify-between gap-3 border border-neutral-700 bg-black px-3 py-2">
            <button className="btn-outline !px-3 !py-1 !text-xs" onClick={sendPrevious} disabled={chapterNumber == 1}>
                ← Prev
            </button>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white">Chapter {chapterNumber}</p>
            <button className="btn-outline !px-3 !py-1 !text-xs" onClick={sendNext} disabled={isLatest}>
                Next →
            </button>
        </div>

        <div className="mx-auto mt-4 flex w-full max-w-[700px] flex-col gap-3">
            {images.length > 0 ? images.map((image, idx) => (
                <img key={idx} src={image.link} width={700} alt="" loading="lazy" className="h-auto w-full max-w-full" />
            )) : (
                <p className="py-10 text-center text-neutral-400">
                    Images are temporarily unavailable.
                </p>
            )}
        </div>
        <div className="mx-auto mt-10 flex w-full max-w-[700px] items-center justify-between gap-4">
            {chapterNumber != 1 && <button className="btn-outline"
            onClick={sendPrevious}
            >
                Previous Chapter
            </button>}
            {!isLatest && <button className="btn-outline ml-auto"
            onClick={sendNext}
            >
                Next Chapter
            </button>}
        </div>
        <div className="mt-12 border-t border-neutral-700 pt-10">
            {chapter ? <ChapterCommentSection chapter={chapter}/> : <p className="text-center text-red-400">Could not load comment section due to an error...</p>}
        </div>
    </>
}

export default SingleChapterOverview;