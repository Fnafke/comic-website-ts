import Link from "next/link";
import DateConverter from "./DateConverter";
import { Chapter } from "@/types";
import { isNewChapter, useChapterCover } from "./chapterHelpers";

const ChapterCard: React.FC<{ chapter: Chapter }> = ({ chapter }) => {
  const image = useChapterCover(chapter);

  return (
    <Link
      href={`/draftChapters/${chapter.chapterType}/${chapter.chapterNumber}`}
      className="group block border border-neutral-700 bg-black transition-colors hover:border-white"
    >
      <div className="relative">
        {image ? (
          <img
            src={image.link}
            width={180}
            height={100}
            alt={chapter.chapterTitle}
            loading="lazy"
            className="aspect-[9/5] w-full object-cover"
          />
        ) : (
          <div className="flex aspect-[9/5] w-full items-center justify-center bg-neutral-900 text-xs text-neutral-400">
            No cover image
          </div>
        )}
        <span className="tag-angled absolute bottom-0 left-0 bg-white py-1 pl-3 pr-6 text-xs font-bold text-black">
          Ch. {chapter.chapterNumber}
        </span>
        {isNewChapter(chapter.chapterReleaseDate) && (
          <span className="badge-new absolute right-2 top-2">New</span>
        )}
      </div>
      <div className="border-t border-neutral-700 p-3">
        <p className="line-clamp-2 font-bold leading-snug text-white">{chapter.chapterTitle}</p>
        <p className="mt-1 text-xs text-neutral-400">
          <DateConverter date={chapter.chapterReleaseDate} />
        </p>
      </div>
    </Link>
  );
};

export default ChapterCard;