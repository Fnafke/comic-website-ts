import useSWRImmutable from "swr/immutable";
import DateConverter from "./DateConverter";
import { Chapter, ImgurImage, ImgurResponse } from "@/types";
import ChapterService from "@/services/ChapterService";

export const ChapterRow = ({chapter, onClick,}: {chapter: Chapter; onClick: () => void;}) => {
  const { data: image } = useSWRImmutable(
    chapter.chapterCoverHash ? `cover-${chapter.chapterCoverHash}` : null,
    async () => {
      const response: ImgurResponse = await ChapterService.fetchImages(
        chapter.chapterCoverHash
      );
      return response.data[0] ?? null;
    }
  );

  return (
    <div
      className="group flex cursor-pointer items-center gap-5 border-b border-l-2 border-neutral-800 border-l-transparent p-4 transition-colors last:border-b-0 hover:border-l-white hover:bg-neutral-900 max-lg:gap-3 max-lg:p-3"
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
      <div className="w-[180px] shrink-0 max-lg:w-28">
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
      </div>
      <div className="min-w-0">
        <p className="eyebrow">Chapter {chapter.chapterNumber}</p>
        <p className="mt-1 text-xl font-bold leading-snug text-white max-lg:text-base">
          {chapter.chapterTitle}
        </p>
        <p className="mt-1 text-sm text-neutral-400">
          <DateConverter date={chapter.chapterReleaseDate} />
        </p>
      </div>
    </div>
  );
};