import { useState } from "react";

import Layout from "../components/Layout";
import RunForm from "../components/RunForm";

import { submitRun } from "../services/runs";

export default function SubmitRun() {

    const [loading, setLoading] = useState(false);

    async function saveRun(data) {

        try {

            setLoading(true);

            await submitRun({

                game_id: data.game_id,

                category_id: data.category_id,

                time_seconds: Number(data.time_seconds),

                video_url: data.video_url,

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

            <div className="max-w-3xl mx-auto">

                <h1 className="text-5xl font-bold text-cyan-400 mb-8">

                    Submit Run

                </h1>

                {

                    loading ?

                    (

                        <div className="glass p-10 text-center">

                            <h2 className="text-2xl">

                                Submitting...

                            </h2>

                        </div>

                    )

                    :

                    (

                        <RunForm

                            onSubmit={saveRun}

                        />

                    )

                }

            </div>

        </Layout>

    );

}