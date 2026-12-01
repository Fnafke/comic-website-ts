import DateConverter from "./DateConverter";
import { Chapter } from "@/types";
import { isNewChapter, useChapterCover } from "./chapterHelpers";

export const ChapterRow = ({chapter, onClick,}: {chapter: Chapter; onClick: () => void;}) => {
  const image = useChapterCover(chapter);

  return (
    <div
      className="group flex cursor-pointer items-center gap-4 border-b border-l-2 border-neutral-800 border-l-transparent px-4 py-3 transition-colors last:border-b-0 hover:border-l-white hover:bg-neutral-900 max-lg:gap-3 max-lg:px-3"
      onClick={onClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onClick();
        }
      }}
    >
      <div className="relative w-36 shrink-0 max-lg:w-24">
        {image ? (
          <img
            src={image.link}
            width={180}
            height={100}
            alt={chapter.chapterTitle}
            loading="lazy"
            className="aspect-[9/5] w-full border border-neutral-700 object-cover"
          />
        ) : (
          <div className="flex aspect-[9/5] w-full items-center justify-center border border-neutral-700 bg-neutral-900 text-xs text-neutral-400">
            No cover image
          </div>
        )}
        <span className="tag-angled absolute bottom-0 left-0 bg-white py-0.5 pl-2 pr-4 text-xs font-bold text-black">
          Ch. {chapter.chapterNumber}
        </span>
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <p className="line-clamp-2 text-lg font-bold leading-snug text-white max-lg:text-base">
            {chapter.chapterTitle}
          </p>
          {isNewChapter(chapter.chapterReleaseDate) && <span className="badge-new shrink-0">New</span>}
        </div>
        <p className="mt-1 text-sm text-neutral-400">
          <DateConverter date={chapter.chapterReleaseDate} />
        </p>
      </div>
      <span aria-hidden className="text-2xl text-neutral-500 transition-colors group-hover:text-white">›</span>
    </div>
  );
};