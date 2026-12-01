import ChapterService from "@/services/ChapterService";
import { Chapter, ImgurImage, ImgurResponse } from "@/types";
import { useRouter } from "next/router";
import useSWR from "swr";
import useSWRImmutable from "swr/immutable";
import DateConverter from "./DateConverter";
import { ChapterRow } from "./ChapterRow";

type Props = {
  chapterType: string;
};

const ChaptersOverview: React.FC<Props> = ({ chapterType }: Props) => {
  const router = useRouter();

  const getChapters = () => ChapterService.getAllChapters(chapterType);

  const sendToChapter = (chapterNumber: number, chapterType: string) => {
    const path = router.asPath;
    router.push(`${path}/${chapterType}/${chapterNumber}`);
  };

  const {
    data: dataChapters,
    isLoading: isLoadingChapters,
    error: errorChapters,
  } = useSWR(`chapters-${chapterType}`, getChapters, {
    refreshInterval: 30000, // adjust to how often chapters actually change
    dedupingInterval: 5000,
  });

  return (
    <section className="panel mx-auto mt-10 w-full max-w-4xl">
      <h2 className="eyebrow border-b border-neutral-700 px-5 py-4">Chapter list</h2>
      {errorChapters && (
        <p className="p-6 text-center text-red-400">Failed to load chapters</p>
      )}
      {isLoadingChapters && (
        <p className="p-6 text-center text-neutral-400">Loading...</p>
      )}
      {dataChapters && (
        <div>
          {Array.isArray(dataChapters) && dataChapters.length > 0 ? (
            dataChapters
              .slice()
              .reverse()
              .map((chapter, idx) => (
                <ChapterRow
                  key={idx}
                  chapter={chapter}
                  onClick={() => sendToChapter(chapter.chapterNumber, chapter.chapterType)}
                />
              ))
          ) : (
            <p className="p-6 text-center text-neutral-400">No chapters found.</p>
          )}
        </div>
      )}
    </section>
  );
};

export default ChaptersOverview;