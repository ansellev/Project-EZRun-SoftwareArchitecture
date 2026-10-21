import { useEffect, useState } from "react";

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

    const [step, setStep] = useState(1);

    const [games, setGames] = useState([]);

    const [categories, setCategories] = useState([]);

    const [selectedGame, setSelectedGame] = useState(null);

    const [selectedCategory, setSelectedCategory] = useState(null);

    const [platform, setPlatform] = useState("");

    const [video, setVideo] = useState("");

    const [time, setTime] = useState({

        hours: "",

        minutes: "",

        seconds: "",

        milliseconds: "",

    });

    useEffect(() => {

        loadGames();

    }, []);

    async function loadGames() {

        try {

            const response = await getGames();

            setGames(response.data);

        }

        catch (err) {

            console.log(err);

        }

    }

    async function chooseGame(game) {

        setSelectedGame(game);

        setSelectedCategory(null);

        const response = await getCategoriesByGame(

            game.game_id

        );

        setCategories(response.data);

    }

    function chooseCategory(category) {

        setSelectedCategory(category);

    }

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

                    time.seconds !== ""

                );

            default:

                return true;

        }

    }

    function nextStep() {

        if (step === 3) {

            const h = Number(time.hours || 0);

            const m = Number(time.minutes || 0);

            const s = Number(time.seconds || 0);

            const ms = Number(time.milliseconds || 0);

            if (m > 59) {

                alert("Minutes must be between 0 and 59");

                return;

            }

            if (s > 59) {

                alert("Seconds must be between 0 and 59");

                return;

            }

            if (ms > 999) {

                alert("Milliseconds must be between 0 and 999");

                return;

            }

        }

        setStep(step + 1);

    }

    function previousStep() {

        setStep(step - 1);

    }

    async function finishSubmit() {

        try {

            setLoading(true);

            const totalSeconds =

                Number(time.hours || 0) * 3600 +

                Number(time.minutes || 0) * 60 +

                Number(time.seconds || 0);

            await submitRun({

                game_id: selectedGame.game_id,

                category_id: selectedCategory.category_id,

                platform,

                video_url: video,

                time_seconds: totalSeconds,

            });

            alert("Run submitted successfully!");

            window.location.reload();

        }

        catch (err) {

            console.log(err);

            alert(

                err.response?.data?.message ||

                "Failed to submit run."

            );

        }

        finally {

            setLoading(false);

        }

    }
        return (

        <Layout>

            <div className="max-w-7xl mx-auto">

                <PageHeader

                    title="Submit Speedrun"

                    subtitle="Share your best run with the EZRUN community."

                />

                {
                    loading
                        ?

                        (

                            <div className="glass rounded-3xl p-20 text-center">

                                <Loading />

                                <h2 className="text-2xl font-bold mt-8">

                                    Uploading Speedrun...

                                </h2>

                                <p className="text-slate-400 mt-3">

                                    Please wait while your submission is being processed.

                                </p>

                            </div>

                        )

                        :

                        (

                            <>

                                {/* Progress */}

                                <Stepper currentStep={step} />

                                <div className="w-full h-2 bg-[#2B2D31] rounded-full overflow-hidden mb-12">

                                    <div

                                        className="h-full bg-[#5865F2] transition-all duration-500"

                                        style={{

                                            width: `${step * 25}%`

                                        }}

                                    />

                                </div>

                                <div className="grid lg:grid-cols-3 gap-8">

                                    {/* LEFT */}

                                    <div className="lg:col-span-2">

                                        {

                                            step === 1 &&

                                            (

                                                <GameSelector

                                                    games={games}

                                                    selected={selectedGame}

                                                    onSelect={chooseGame}

                                                />

                                            )

                                        }

                                        {

                                            step === 2 &&

                                            (

                                                <CategorySelector

                                                    categories={categories}

                                                    selected={selectedCategory}

                                                    onSelect={chooseCategory}

                                                />

                                            )

                                        }

                                        {

                                            step === 3 &&

                                            (

                                                <>

                                                    <TimePicker

                                                        time={time}

                                                        setTime={setTime}

                                                    />

                                                    <PlatformSelector

                                                        platform={platform}

                                                        setPlatform={setPlatform}

                                                    />

                                                    <VideoPreview

                                                        url={video}

                                                        setUrl={setVideo}

                                                    />

                                                </>

                                            )

                                        }

                                        {

                                            step === 4 &&

                                            (

                                                <ReviewCard

                                                    game={selectedGame}

                                                    category={selectedCategory}

                                                    platform={platform}

                                                    time={time}

                                                    video={video}

                                                />

                                            )

                                        }

                                    </div>

                                    {/* RIGHT */}

                                    <div>

                                        <div className="glass rounded-3xl p-8 sticky top-28">

                                            <h2 className="text-2xl font-bold mb-6">

                                                Run Summary

                                            </h2>

                                            <div className="space-y-5">

                                                <div>

                                                    <p className="text-slate-500 text-sm">

                                                        Game

                                                    </p>

                                                    <h3 className="font-semibold mt-1">

                                                        {

                                                            selectedGame

                                                                ?

                                                                selectedGame.title

                                                                :

                                                                "-"

                                                        }

                                                    </h3>

                                                </div>

                                                <div>

                                                    <p className="text-slate-500 text-sm">

                                                        Category

                                                    </p>

                                                    <h3 className="font-semibold mt-1">

                                                        {

                                                            selectedCategory

                                                                ?

                                                                selectedCategory.name

                                                                :

                                                                "-"

                                                        }

                                                    </h3>

                                                </div>

                                                <div>

                                                    <p className="text-slate-500 text-sm">

                                                        Platform

                                                    </p>

                                                    <h3 className="font-semibold mt-1">

                                                        {

                                                            platform ||

                                                            "-"

                                                        }

                                                    </h3>

                                                </div>

                                                <div>

                                                    <p className="text-slate-500 text-sm">

                                                        Time

                                                    </p>

                                                    <h3 className="font-mono text-xl mt-1">

                                                        {

                                                            `${time.hours || "00"}:${time.minutes || "00"}:${time.seconds || "00"}.${time.milliseconds || "000"}`

                                                        }

                                                    </h3>

                                                </div>

                                                <div>

                                                    <p className="text-slate-500 text-sm">

                                                        Video

                                                    </p>

                                                    <p className="break-all text-sm mt-1">

                                                        {

                                                            video ||

                                                            "-"

                                                        }

                                                    </p>

                                                </div>

                                            </div>

                                        </div>

                                    </div>

                                </div>

                                {/* Navigation */}

                                <div className="flex justify-between items-center mt-12">

                                    <Button

                                        variant="secondary"

                                        disabled={step === 1}

                                        onClick={previousStep}

                                    >

                                        ← Back

                                    </Button>

                                    {

                                        step < 4

                                            ?

                                            (

                                                <Button

                                                    onClick={nextStep}

                                                    disabled={!canGoNext()}

                                                >

                                                    Next →

                                                </Button>

                                            )

                                            :

                                            (

                                                <Button

                                                    onClick={finishSubmit}

                                                >

                                                    Submit Run

                                                </Button>

                                            )

                                    }

                                </div>

                            </>

                        )

                }

            </div>

        </Layout>

    );

}