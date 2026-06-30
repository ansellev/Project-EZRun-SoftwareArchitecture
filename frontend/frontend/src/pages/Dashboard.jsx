import { useEffect, useState } from "react";

import Layout from "../components/Layout";
import StatCard from "../components/StatCard";

import { getDashboardStats }
from "../services/runs";

export default function Dashboard(){

    const [stats,setStats]=useState({

        totalGames:0,

        totalRuns:0,

        approvedRuns:0,

        pendingRuns:0,

        totalUsers:0,

    });

    useEffect(()=>{

        loadStats();

    },[]);

    async function loadStats(){

        try{

            const response=

            await getDashboardStats();

            setStats(response.data);

        }

        catch(error){

            console.log(error);

        }

    }

    return(

        <Layout>

            <h1 className="text-5xl font-bold text-cyan-400 mb-8">

                Dashboard

            </h1>

            <div className="grid lg:grid-cols-5 md:grid-cols-2 grid-cols-1 gap-6">

                <StatCard

                    title="Games"

                    value={stats.totalGames}

                    color="text-cyan-400"

                />

                <StatCard

                    title="Runs"

                    value={stats.totalRuns}

                    color="text-pink-400"

                />

                <StatCard

                    title="Approved"

                    value={stats.approvedRuns}

                    color="text-green-400"

                />

                <StatCard

                    title="Pending"

                    value={stats.pendingRuns}

                    color="text-yellow-400"

                />

                <StatCard

                    title="Players"

                    value={stats.totalUsers}

                    color="text-purple-400"

                />

            </div>

        </Layout>

    );

}