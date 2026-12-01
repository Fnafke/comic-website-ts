import ChapterService from "@/services/ChapterService";
import { useRouter } from "next/router";
import { useState } from "react";
import useSWR from "swr";
import { ChapterRow } from "./ChapterRow";

type Props = {
  chapterType: string;
};

const ChaptersOverview: React.FC<Props> = ({ chapterType }: Props) => {
  const router = useRouter();
  const [newestFirst, setNewestFirst] = useState<boolean>(true);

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

  const chapters = Array.isArray(dataChapters)
    ? [...dataChapters].sort((a, b) =>
        newestFirst ? b.chapterNumber - a.chapterNumber : a.chapterNumber - b.chapterNumber
      )
    : [];

  return (
    <section className="panel mt-8 w-full">
      <div className="flex items-center justify-between gap-4 border-b border-neutral-700 px-5 py-3 max-lg:px-3">
        <h2 className="eyebrow">
          Chapter list{chapters.length > 0 && <span className="text-neutral-500"> · {chapters.length}</span>}
        </h2>
        <button
          type="button"
          className="text-xs font-semibold uppercase tracking-widest text-neutral-300 transition-colors hover:text-white"
          onClick={() => setNewestFirst((current) => !current)}
        >
          {newestFirst ? "Newest first ↓" : "Oldest first ↑"}
        </button>
      </div>
      {errorChapters && (
        <p className="p-6 text-center text-red-400">Failed to load chapters</p>
      )}
      {isLoadingChapters && (
        <p className="p-6 text-center text-neutral-400">Loading...</p>
      )}
      {dataChapters && (
        <div>
          {chapters.length > 0 ? (
            chapters.map((chapter, idx) => (
              <ChapterRow
                key={chapter.id ?? idx}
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