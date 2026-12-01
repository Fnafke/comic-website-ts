import ChapterService from "@/services/ChapterService";
import Link from "next/link";
import useSWR from "swr";
import ChapterCard from "./ChapterCard";

const LatestChapters: React.FC = () => {
  // Same key as the chapter list, so both share one cached request
  const { data, isLoading, error } = useSWR(
    "chapters-Draft",
    () => ChapterService.getAllChapters("Draft"),
    { refreshInterval: 30000, dedupingInterval: 5000 }
  );

  const latest = Array.isArray(data)
    ? [...data].sort((a, b) => b.chapterNumber - a.chapterNumber).slice(0, 4)
    : [];

  return (
    <section aria-labelledby="latest-chapters">
      <div className="flex items-end justify-between gap-4">
        <h2 id="latest-chapters" className="section-bar">Latest chapters</h2>
        <Link href={"/draftChapters"} className="link text-sm">View all</Link>
      </div>

      <div className="mt-6 grid grid-cols-4 gap-4 max-lg:grid-cols-2">
        {latest.map((chapter, idx) => (
          <ChapterCard key={chapter.id ?? idx} chapter={chapter} />
        ))}
        {isLoading &&
          [0, 1, 2, 3].map((n) => (
            <div key={n} className="border border-neutral-800 bg-neutral-900">
              <div className="aspect-[9/5]" />
              <div className="h-16" />
            </div>
          ))}
      </div>

      {error && <p className="mt-4 text-red-400">Failed to load chapters</p>}
      {!isLoading && !error && latest.length === 0 && (
        <p className="mt-4 text-neutral-400">No chapters found.</p>
      )}
    </section>
  );
};

export default LatestChapters;