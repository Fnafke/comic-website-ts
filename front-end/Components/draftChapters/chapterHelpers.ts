import useSWRImmutable from "swr/immutable";
import ChapterService from "@/services/ChapterService";
import { Chapter, ImgurResponse } from "@/types";

// Fetches the cover image of a chapter (same request ChapterRow used to do inline).
export const useChapterCover = (chapter: Chapter) => {
  const { data: image } = useSWRImmutable(
    chapter.chapterCoverHash ? `cover-${chapter.chapterCoverHash}` : null,
    async () => {
      const response: ImgurResponse = await ChapterService.fetchImages(
        chapter.chapterCoverHash
      );
      return response.data[0] ?? null;
    }
  );

  return image;
};

// A chapter counts as "new" for 14 days after its release date.
export const isNewChapter = (date: Date): boolean => {
  const days = (Date.now() - new Date(date).getTime()) / (1000 * 60 * 60 * 24);
  return days >= 0 && days <= 14;
};