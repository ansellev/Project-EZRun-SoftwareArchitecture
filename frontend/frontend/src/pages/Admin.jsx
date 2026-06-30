import { useEffect, useState } from "react";

import Layout from "../components/Layout";

import {
    getAdminRuns,
    approveRun,
    rejectRun,
} from "../services/runs";

import { getGames } from "../services/games";

import { getCategoriesByGame } from "../services/categories";

import { Link } from "react-router-dom";

export default function Admin() {

    const [runs, setRuns] = useState([]);

    const [games, setGames] = useState([]);

    const [categories, setCategories] = useState([]);

    const [status, setStatus] = useState("PENDING");

    const [gameId, setGameId] = useState("");

    const [categoryId, setCategoryId] = useState("");

    const [loading, setLoading] = useState(true);

    useEffect(() => {

        loadGames();

    }, []);

    useEffect(() => {

        loadRuns();

    }, [status, gameId, categoryId]);

    async function loadGames() {

        try {

            const response = await getGames();

            setGames(response.data);

        }

        catch(err){

            console.log(err);

        }

    }

    async function loadCategories(id){

        try{

            if(!id){

                setCategories([]);

                return;

            }

            const response = await getCategoriesByGame(id);

            setCategories(response.data);

        }

        catch(err){

            console.log(err);

        }

    }

    async function loadRuns(){

        try{

            setLoading(true);

            const response = await getAdminRuns(

                status,

                gameId,

                categoryId,

            );

            setRuns(response.data);

        }

        catch(err){

            console.log(err);

        }

        finally{

            setLoading(false);

        }

    }

    async function approve(id){

        try{

            await approveRun(id);

            loadRuns();

        }

        catch(err){

            console.log(err);

            alert("Unable to approve run.");

        }

    }

    async function reject(id){

        try{

            await rejectRun(id);

            loadRuns();

        }

        catch(err){

            console.log(err);

            alert("Unable to reject run.");

        }

    }

    function changeGame(id){

        setGameId(id);

        setCategoryId("");

        loadCategories(id);

    }

    return(

        <Layout>

            <div className="flex justify-between items-center">

                <h1 className="text-5xl font-bold text-cyan-400">

                    Admin Panel

                </h1>

            </div>

            <div className="glass p-6 rounded-xl mt-10">

                <div className="grid grid-cols-3 gap-5">

                    <select

                        className="input"

                        value={status}

                        onChange={(e)=>

                            setStatus(e.target.value)

                        }

                    >

                        <option value="PENDING">

                            Pending

                        </option>

                        <option value="APPROVED">

                            Approved

                        </option>

                        <option value="REJECTED">

                            Rejected

                        </option>

                    </select>

                    <select

                        className="input"

                        value={gameId}

                        onChange={(e)=>

                            changeGame(

                                e.target.value

                            )

                        }

                    >

                        <option value="">

                            All Games

                        </option>

                        {

                            games.map(game=>(

                                <option

                                    key={game.game_id}

                                    value={game.game_id}

                                >

                                    {game.title}

                                </option>

                            ))

                        }

                    </select>

                    <select

                        className="input"

                        value={categoryId}

                        onChange={(e)=>

                            setCategoryId(

                                e.target.value

                            )

                        }

                    >

                        <option value="">

                            All Categories

                        </option>

                        {

                            categories.map(category=>(

                                <option

                                    key={category.category_id}

                                    value={category.category_id}

                                >

                                    {category.name}

                                </option>

                            ))

                        }

                    </select>

                </div>

            </div>

            {

                loading ?

                (

                    <div className="glass p-10 mt-8 text-center">

                        Loading...

                    </div>

                )

                :
                (

                    <div className="overflow-x-auto mt-10">

                        <table className="w-full">

                            <thead>

                                <tr className="border-b border-cyan-500">

                                    <th className="py-4">Player</th>

                                    <th>Game</th>

                                    <th>Category</th>

                                    <th>Time</th>

                                    <th>Status</th>

                                    <th>Video</th>

                                    <th>Actions</th>

                                </tr>

                            </thead>

                            <tbody>

                                {

                                    runs.length === 0 ?

                                    (

                                        <tr>

                                            <td

                                                colSpan="7"

                                                className="py-10 text-center text-gray-400"

                                            >

                                                No runs found.

                                            </td>

                                        </tr>

                                    )

                                    :

                                    (

                                        runs.map(run=>(

                                            <tr

                                                key={run.run_id}

                                                className="border-b border-gray-700"

                                            >

                                                <td className="py-4">

                                                    {

                                                        run.user?.username ||

                                                        run.user?.email

                                                    }

                                                </td>

                                                <td>

                                                    {

                                                        run.game?.title

                                                    }

                                                </td>

                                                <td>

                                                    {

                                                        run.category?.name

                                                    }

                                                </td>

                                                <td>

                                                    {

                                                        run.time_seconds

                                                    } sec

                                                </td>

                                                <td>

                                                    <span

                                                        className={`px-3 py-1 rounded-lg font-bold

                                                        ${

                                                            run.status==="APPROVED"

                                                            ?

                                                            "bg-green-600"

                                                            :

                                                            run.status==="REJECTED"

                                                            ?

                                                            "bg-red-600"

                                                            :

                                                            "bg-yellow-500 text-black"

                                                        }

                                                        `}

                                                    >

                                                        {

                                                            run.status

                                                        }

                                                    </span>

                                                </td>

                                                <td>

                                                    <a

                                                        href={run.video_url}

                                                        target="_blank"

                                                        rel="noreferrer"

                                                        className="text-cyan-400 hover:underline"

                                                    >

                                                        Watch

                                                    </a>

                                                </td>

                                                <td>

                                                    <div className="flex gap-2 flex-wrap">

                                                        <Link

                                                            to={`/runs/${run.run_id}`}

                                                            className="bg-blue-600 hover:bg-blue-500 px-3 py-2 rounded"

                                                        >

                                                            Detail

                                                        </Link>

                                                        {

                                                            run.status==="PENDING" &&

                                                            <>

                                                                <button

                                                                    className="bg-green-600 hover:bg-green-500 px-3 py-2 rounded"

                                                                    onClick={()=>approve(run.run_id)}

                                                                >

                                                                    Approve

                                                                </button>

                                                                <button

                                                                    className="bg-red-600 hover:bg-red-500 px-3 py-2 rounded"

                                                                    onClick={()=>reject(run.run_id)}

                                                                >

                                                                    Reject

                                                                </button>

                                                            </>

                                                        }

                                                    </div>

                                                </td>

                                            </tr>

                                        ))

                                    )

                                }

                            </tbody>

                        </table>

                    </div>

                )

            }

        </Layout>

    );

}