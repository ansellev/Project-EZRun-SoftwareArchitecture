import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FaCheckCircle } from "react-icons/fa";

import Layout from "../components/Layout";
import PageHeader from "../components/ui/PageHeader";
import Button from "../components/ui/Button";
import Loading from "../components/ui/Loading";

import Stepper from "../components/submit/Stepper";
import GameSelector from "../components/submit/GameSelector";
import CategorySelector from "../components/submit/CategorySelector";
import TimePicker from "../components/submit/TimePicker";
import PlatformSelector from "../components/submit/PlatformSelector";
import VideoPreview from "../components/submit/VideoPreview";
import ReviewCard from "../components/submit/ReviewCard";

import { getGames } from "../services/games";
import { getCategoriesByGame } from "../services/categories";
import { submitRun } from "../services/runs";

export default function SubmitRun() {
    const [loading, setLoading] = useState(false);
    const [submitted, setSubmitted] = useState(false);
    const [error, setError] = useState("");
    const [step, setStep] = useState(1);

    const [games, setGames] = useState([]);
    const [categories, setCategories] = useState([]);
    const [selectedGame, setSelectedGame] = useState(null);
    const [selectedCategory, setSelectedCategory] = useState(null);
    const [platform, setPlatform] = useState("PC");
    const [video, setVideo] = useState("");
    const [time, setTime] = useState({
        hours: "",
        minutes: "",
        seconds: "",
    });

    useEffect(() => {
        let active = true;

        async function fetchGames() {
            try {
                const response = await getGames();
                if (active) {
                    setGames(response.data);
                }
            } catch (err) {
                console.error(err);
            }
        }

        fetchGames();
        return () => {
            active = false;
        };
    }, []);

    async function chooseGame(game) {
        setError("");
        setSelectedGame(game);
        setSelectedCategory(null);
        try {
            const response = await getCategoriesByGame(game.game_id);
            setCategories(response.data);
        } catch (err) {
            console.error(err);
            setCategories([]);
        }
    }

    function chooseCategory(category) {
        setError("");
        setSelectedCategory(category);
    }

    const totalSeconds =
        Number(time.hours || 0) * 3600 +
        Number(time.minutes || 0) * 60 +
        Number(time.seconds || 0);

    function canGoNext() {
        switch (step) {
            case 1:
                return selectedGame !== null;
            case 2:
                return selectedCategory !== null;
            case 3:
                return (
                    platform !== "" &&
                    video.trim() !== "" &&
                    totalSeconds > 0
                );
            default:
                return true;
        }
    }

    function nextStep() {
        setError("");

        if (step === 3) {
            const m = Number(time.minutes || 0);
            const s = Number(time.seconds || 0);

            if (m > 59) {
                setError("Minutes must be between 0 and 59.");
                return;
            }

            if (s > 59) {
                setError("Seconds must be between 0 and 59.");
                return;
            }

            if (totalSeconds <= 0) {
                setError("Run time must be greater than 0 seconds.");
                return;
            }
        }

        setStep((prev) => prev + 1);
    }

    function previousStep() {
        setError("");
        setStep((prev) => prev - 1);
    }

    async function finishSubmit() {
        setError("");
        try {
            setLoading(true);

            await submitRun({
                game_id: selectedGame.game_id,
                category_id: selectedCategory.category_id,
                video_url: video.trim(),
                time_seconds: totalSeconds,
            });

            setSubmitted(true);
        } catch (err) {
            const msg = err.response?.data?.message;
            setError(
                Array.isArray(msg) ? msg.join(", ") : msg || "Failed to submit run."
            );
        } finally {
            setLoading(false);
        }
    }

    function resetForm() {
        setSubmitted(false);
        setStep(1);
        setSelectedGame(null);
        setSelectedCategory(null);
        setCategories([]);
        setPlatform("PC");
        setVideo("");
        setTime({ hours: "", minutes: "", seconds: "" });
        setError("");
    }

    const pad = (v) => String(v || "0").padStart(2, "0");
    const formattedSummaryTime = `${pad(time.hours)}:${pad(time.minutes)}:${pad(time.seconds)}`;

    return (
        <Layout>
            <PageHeader
                title="Submit Speedrun"
                subtitle="Follow the steps below to send your run for moderator verification."
            />

            {loading ? (
                <div className="surface-panel p-10 text-center">
                    <Loading label="Submitting your speedrun..." />
                </div>
            ) : submitted ? (
                <div className="surface-panel p-8 sm:p-10 text-center max-w-2xl mx-auto">
                    <div className="w-12 h-12 rounded-full bg-[#33BFFF]/15 border border-[#33BFFF]/40 text-[#33BFFF] flex items-center justify-center text-xl mx-auto">
                        <FaCheckCircle />
                    </div>
                    <h2 className="mt-4 text-[24px] font-bold text-[#FFFFFF]">
                        Run Submitted Successfully
                    </h2>
                    <p className="mt-2 text-[14px] text-[#A1A1AA]">
                        Your attempt for <strong className="text-[#FFFFFF]">{selectedGame?.title}</strong> ({selectedCategory?.name}) is now pending moderator approval.
                    </p>
                    <div className="mt-6 flex flex-wrap justify-center gap-3">
                        <Link
                            to="/profile"
                            className="inline-flex items-center justify-center h-[40px] px-4 rounded-[8px] bg-[#FFFFFF] hover:bg-[#E4E4E7] text-[#000000] text-[14px] font-medium transition-colors"
                        >
                            View My Profile
                        </Link>
                        <Button variant="secondary" onClick={resetForm}>
                            Submit Another Run
                        </Button>
                    </div>
                </div>
            ) : (
                <>
                    <Stepper currentStep={step} />

                    <div className="w-full h-1 bg-[#1A1A20] rounded-full overflow-hidden mb-6 border border-[#374151]">
                        <div
                            className="h-full bg-[#33BFFF] transition-all duration-300"
                            style={{ width: `${step * 25}%` }}
                        />
                    </div>

                    {error && (
                        <div className="mb-6 rounded-[8px] border border-[#FF5A5F]/60 bg-[#FF5A5F]/15 px-4 py-3 text-[14px] text-[#FFFFFF]">
                            {error}
                        </div>
                    )}

                    <div className="grid lg:grid-cols-3 gap-6">
                        {/* MAIN STEP CONTENT */}
                        <div className="lg:col-span-2">
                            {step === 1 && (
                                <GameSelector
                                    games={games}
                                    selected={selectedGame}
                                    onSelect={chooseGame}
                                />
                            )}

                            {step === 2 && (
                                <CategorySelector
                                    categories={categories}
                                    selected={selectedCategory}
                                    onSelect={chooseCategory}
                                />
                            )}

                            {step === 3 && (
                                <>
                                    <TimePicker time={time} setTime={setTime} />
                                    <PlatformSelector
                                        platform={platform}
                                        setPlatform={setPlatform}
                                    />
                                    <VideoPreview url={video} setUrl={setVideo} />
                                </>
                            )}

                            {step === 4 && (
                                <ReviewCard
                                    game={selectedGame}
                                    category={selectedCategory}
                                    platform={platform}
                                    time={time}
                                    video={video}
                                />
                            )}
                        </div>

                        {/* SUMMARY SIDEBAR */}
                        <div>
                            <div className="surface-panel p-5 sticky top-20">
                                <h2 className="text-[18px] font-semibold text-[#FFFFFF] pb-3 border-b border-[#374151]">
                                    Run Summary
                                </h2>

                                <div className="mt-4 space-y-3.5">
                                    <div>
                                        <p className="text-[12px] text-[#A1A1AA]">
                                            Game
                                        </p>
                                        <p className="text-[14px] font-medium text-[#FFFFFF] mt-0.5">
                                            {selectedGame ? selectedGame.title : "-"}
                                        </p>
                                    </div>

                                    <div>
                                        <p className="text-[12px] text-[#A1A1AA]">
                                            Category
                                        </p>
                                        <p className="text-[14px] font-medium text-[#FFFFFF] mt-0.5">
                                            {selectedCategory ? selectedCategory.name : "-"}
                                        </p>
                                    </div>

                                    <div>
                                        <p className="text-[12px] text-[#A1A1AA]">
                                            Platform
                                        </p>
                                        <p className="text-[14px] font-medium text-[#FFFFFF] mt-0.5">
                                            {platform || "-"}
                                        </p>
                                    </div>

                                    <div>
                                        <p className="text-[12px] text-[#A1A1AA]">
                                            Time
                                        </p>
                                        <p className="font-mono text-[18px] font-bold text-[#33BFFF] mt-0.5">
                                            {formattedSummaryTime}
                                        </p>
                                    </div>

                                    <div>
                                        <p className="text-[12px] text-[#A1A1AA]">
                                            Video Proof
                                        </p>
                                        <p className="break-all text-[12px] text-[#A1A1AA] mt-0.5">
                                            {video || "-"}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* NAVIGATION */}
                    <div className="flex justify-between items-center mt-8 pt-6 border-t border-[#374151]">
                        <Button
                            variant="secondary"
                            disabled={step === 1}
                            onClick={previousStep}
                        >
                            ← Back
                        </Button>

                        {step < 4 ? (
                            <Button
                                variant="primary"
                                onClick={nextStep}
                                disabled={!canGoNext()}
                            >
                                Next Step →
                            </Button>
                        ) : (
                            <Button
                                variant="accent"
                                onClick={finishSubmit}
                            >
                                Submit Run
                            </Button>
                        )}
                    </div>
                </>
            )}
        </Layout>
    );
}
