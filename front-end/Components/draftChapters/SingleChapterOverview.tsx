import ChapterService from "@/services/ChapterService";
import { Chapter, ImgurImage, ImgurResponse } from "@/types";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import ChapterCommentSection from "./ChapterCommentSection";

type Props = {
    chapterType: string;
    chapterNumber: number;
}

const SingleChapterOverview: React.FC<Props> = ({chapterNumber, chapterType}: Props) => {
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

    return <>
        <header className="mx-auto w-full max-w-[700px] text-center">
            <p className="eyebrow">Chapter {chapter?.chapterNumber}</p>
            <h1 className="page-title mt-3 normal-case">{chapter?.chapterTitle}</h1>
            <p className="panel mt-8 p-5 text-left text-base leading-loose text-neutral-200 break-words">{chapter?.chapterDescription}</p>
        </header>
        <div className="mx-auto mt-10 flex w-full max-w-[700px] flex-col gap-4">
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