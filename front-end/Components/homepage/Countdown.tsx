import { useEffect, useState } from "react";
import useInterval from "use-interval";

type Props = {
    date: Date,
    chapterNumber: number;
}


const Countdown: React.FC<Props> = ({date, chapterNumber}: Props) => {
    const [currenttime, setCurrentTime] = useState<Date>(new Date());
    const [countdown, setCountdown] = useState<{days: string | number, hours: string | number, minutes: string | number, seconds: string | number}>({days: 0, hours: 0, minutes: 0, seconds: 0});
    const [statusMessage, setStatusMessage] = useState<string>('');
    
    const calculateCountdown = () => {
        const calculated_time = date.getTime() - currenttime.getTime();
        
        const days = Math.floor(calculated_time / (1000 * 60 * 60 * 24));
        const hours = Math.floor((calculated_time % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((calculated_time % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((calculated_time % (1000 * 60)) / 1000);

        if (days <= 0 && hours <= 0 && minutes <= 0 && seconds <= 0) {
            setStatusMessage("New Chapter has been released!")
            return;
        }

        const formatNumber = (num: number) => num < 10 ? `0${num}` : num;

        setCountdown({
            days: formatNumber(days),
            hours: formatNumber(hours),
            minutes: formatNumber(minutes),
            seconds: formatNumber(seconds)
        });
    }

    useInterval(() => {
        setCurrentTime(new Date());
    }, 1000)

    useEffect(() => {
        calculateCountdown();
    }, [currenttime]);

    const units = [
        { label: "Days", value: countdown.days },
        { label: "Hours", value: countdown.hours },
        { label: "Minutes", value: countdown.minutes },
        { label: "Seconds", value: countdown.seconds },
    ];

    return <section className="mx-auto w-full max-w-3xl px-6 pt-10 text-center max-lg:px-4 max-lg:pt-8" aria-label={`Chapter ${chapterNumber} countdown`}>
        <p className="eyebrow">Chapter {chapterNumber} releases in</p>
        {statusMessage ? (
            <p className="mt-4 text-3xl font-black uppercase tracking-wide text-white max-lg:text-2xl">{statusMessage}</p>
        ) : (
            <div className="mt-4 grid grid-cols-4 border border-neutral-700 bg-black">
                {units.map((unit, idx) => (
                    <div key={unit.label} className={`px-2 py-4 max-lg:py-3 ${idx > 0 ? "border-l border-neutral-700" : ""}`}>
                        <p className="text-5xl font-black tabular-nums leading-none text-white max-lg:text-3xl">{unit.value}</p>
                        <p className="mt-2 text-xs uppercase tracking-[0.2em] text-neutral-400">{unit.label}</p>
                    </div>
                ))}
            </div>
        )}
    </section>
}

export default Countdown;