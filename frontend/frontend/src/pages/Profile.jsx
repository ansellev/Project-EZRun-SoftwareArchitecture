import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import Layout from "../components/Layout";

import { getProfile } from "../services/users";

export default function Profile() {

    const [profile, setProfile] = useState(null);

    const [loading, setLoading] = useState(true);

    useEffect(() => {

        loadProfile();

    }, []);

    async function loadProfile() {

        try {

            const response = await getProfile(

                localStorage.getItem("userId")

            );

            setProfile(response.data);

        }

        catch(err){

            console.log(err);

        }

        finally{

            setLoading(false);

        }

    }

    if(loading){

        return(

            <Layout>

                <div className="glass p-10 rounded-xl">

                    Loading...

                </div>

            </Layout>

        );

    }

    if(!profile){

        return(

            <Layout>

                <div className="glass p-10 rounded-xl">

                    Unable to load profile.

                </div>

            </Layout>

        );

    }

    const user = profile.user;

    const stats = profile.statistics;

    return(

        <Layout>

            <div className="max-w-7xl mx-auto">

                <h1 className="text-5xl font-bold text-cyan-400">

                    My Profile

                </h1>

                <div className="glass p-8 rounded-xl mt-10">

                    <div className="grid grid-cols-2 gap-8">

                        <div>

                            <h2 className="text-cyan-400">

                                Username

                            </h2>

                            <p className="text-2xl">

                                {user.username}

                            </p>

                        </div>

                        <div>

                            <h2 className="text-cyan-400">

                                Email

                            </h2>

                            <p className="text-2xl">

                                {user.email}

                            </p>

                        </div>

                        <div>

                            <h2 className="text-cyan-400">

                                Country

                            </h2>

                            <p className="text-2xl">

                                {user.country}

                            </p>

                        </div>

                        <div>

                            <h2 className="text-cyan-400">

                                Role

                            </h2>

                            <p className="text-2xl">

                                {user.role}

                            </p>

                        </div>

                        <div>

                            <h2 className="text-cyan-400">

                                Joined

                            </h2>

                            <p className="text-2xl">

                                {

                                    new Date(

                                        user.created_at

                                    ).toLocaleDateString()

                                }

                            </p>

                        </div>

                    </div>

                </div>

                <div className="grid grid-cols-3 gap-6 mt-10">

                    <div className="glass p-6 rounded-xl">

                        <h2 className="text-cyan-400">

                            Total Runs

                        </h2>

                        <p className="text-5xl font-bold mt-3">

                            {stats.totalRuns}

                        </p>

                    </div>

                    <div className="glass p-6 rounded-xl">

                        <h2 className="text-green-400">

                            Approved

                        </h2>

                        <p className="text-5xl font-bold mt-3">

                            {stats.approvedRuns}

                        </p>

                    </div>

                    <div className="glass p-6 rounded-xl">

                        <h2 className="text-yellow-400">

                            Pending

                        </h2>

                        <p className="text-5xl font-bold mt-3">

                            {stats.pendingRuns}

                        </p>

                    </div>

                    <div className="glass p-6 rounded-xl">

                        <h2 className="text-red-400">

                            Rejected

                        </h2>

                        <p className="text-5xl font-bold mt-3">

                            {stats.rejectedRuns}

                        </p>

                    </div>

                    <div className="glass p-6 rounded-xl">

                        <h2 className="text-cyan-400">

                            Comments

                        </h2>

                        <p className="text-5xl font-bold mt-3">

                            {stats.totalComments}

                        </p>

                    </div>

                    <div className="glass p-6 rounded-xl">

                        <h2 className="text-cyan-400">

                            Best Run

                        </h2>

                        {

                            stats.bestRun ?

                            (

                                <div>

                                    <p className="mt-3">

                                        {

                                            stats.bestRun.game.title

                                        }

                                    </p>

                                    <p>

                                        {

                                            stats.bestRun.category.name

                                        }

                                    </p>

                                    <p className="text-3xl font-bold mt-3">

                                        {

                                            stats.bestRun.time_seconds

                                        } s

                                    </p>

                                </div>

                            )

                            :

                            (

                                <p className="mt-3">

                                    No approved run.

                                </p>

                            )

                        }

                    </div>

                </div>

                                <div className="glass p-8 rounded-xl mt-10">

                    <h2 className="text-3xl font-bold text-cyan-400 mb-8">

                        Run History

                    </h2>

                    <div className="overflow-x-auto">

                        <table className="w-full">

                            <thead>

                                <tr className="border-b border-cyan-500">

                                    <th className="py-4">

                                        Game

                                    </th>

                                    <th>

                                        Category

                                    </th>

                                    <th>

                                        Time

                                    </th>

                                    <th>

                                        Status

                                    </th>

                                    <th>

                                        Submitted

                                    </th>

                                    <th>

                                        Action

                                    </th>

                                </tr>

                            </thead>

                            <tbody>

                                {

                                    profile.history.length === 0 ?

                                    (

                                        <tr>

                                            <td

                                                colSpan="6"

                                                className="py-10 text-center text-gray-400"

                                            >

                                                No runs submitted.

                                            </td>

                                        </tr>

                                    )

                                    :

                                    (

                                        profile.history.map(run=>(

                                            <tr

                                                key={run.run_id}

                                                className="border-b border-gray-700"

                                            >

                                                <td className="py-4">

                                                    {run.game.title}

                                                </td>

                                                <td>

                                                    {run.category.name}

                                                </td>

                                                <td>

                                                    {run.time_seconds} sec

                                                </td>

                                                <td>

                                                    <span

                                                        className={`px-3 py-1 rounded-lg font-bold

                                                        ${

                                                            run.status==="APPROVED"

                                                            ?

                                                            "bg-green-600"

                                                            :

                                                            run.status==="PENDING"

                                                            ?

                                                            "bg-yellow-500 text-black"

                                                            :

                                                            "bg-red-600"

                                                        }

                                                        `}

                                                    >

                                                        {run.status}

                                                    </span>

                                                </td>

                                                <td>

                                                    {

                                                        new Date(

                                                            run.created_at

                                                        ).toLocaleDateString()

                                                    }

                                                </td>

                                                <td>

                                                    <Link

                                                        to={`/runs/${run.run_id}`}

                                                        className="bg-cyan-500 hover:bg-cyan-400 px-4 py-2 rounded-lg text-black font-semibold"

                                                    >

                                                        View Detail

                                                    </Link>

                                                </td>

                                            </tr>

                                        ))

                                    )

                                }

                            </tbody>

                        </table>

                    </div>

                </div>

            </div>

        </Layout>

    );

}