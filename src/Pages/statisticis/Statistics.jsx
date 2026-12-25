import React, { useEffect, useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Cell,
  PieChart,
  Pie,
} from "recharts";
import Loading from "../../Context/Auth/Loader/Loading";
import { FaUsers, FaCheckCircle, FaClock, FaVoteYea } from "react-icons/fa";

const Statistics = () => {
  const [users, setUsers] = useState([]);
  const [totalVote, setTotalVote] = useState([]);
  const [pending, setPending] = useState([]);
  const [accepted, setAccepted] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      fetch("https://launchlyserverside.vercel.app/mangeUser").then((res) =>
        res.json(),
      ),
      fetch("https://launchlyserverside.vercel.app/totalVotesProducts").then(
        (res) => res.json(),
      ),
      fetch("https://launchlyserverside.vercel.app/all_pending_products").then(
        (res) => res.json(),
      ),
      fetch("https://launchlyserverside.vercel.app/all_Accepted_products").then(
        (res) => res.json(),
      ),
    ])
      .then(([usersData, votesData, pendingData, acceptedData]) => {
        setUsers(usersData);
        setTotalVote(votesData);
        setPending(pendingData);
        setAccepted(acceptedData);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error loading data:", err);
        setLoading(false);
      });
  }, []);

  const totalUsers = users.length;
  const acceptedCount = accepted.length;
  const pendingCount = pending.length;
  const votesCount = totalVote.reduce((a, b) => a + (b.votes || 0), 0);

  const chartData = [
    { name: "Total Users", value: totalUsers },
    { name: "Accepted Products", value: acceptedCount },
    { name: "Pending Products", value: pendingCount },
    { name: "Total Votes", value: votesCount },
  ];

  const COLORS = ["#0891b2", "#0d9488", "#d97706", "#e05266"];

  const stats = [
    {
      title: "Total Users",
      value: totalUsers,
      icon: <FaUsers />,
      bgColor: "bg-blue-50 dark:bg-blue-900/20",
      iconColor: "text-[#21BEDA] dark:text-blue-400",
    },
    {
      title: "Accepted Products",
      value: acceptedCount,
      icon: <FaCheckCircle />,
      bgColor: "bg-green-50 dark:bg-green-900/20",
      iconColor: "text-green-500 dark:text-green-400",
    },
    {
      title: "Pending Products",
      value: pendingCount,
      icon: <FaClock />,
      bgColor: "bg-yellow-50 dark:bg-yellow-900/20",
      iconColor: "text-yellow-500 dark:text-yellow-400",
    },
    {
      title: "Total Votes",
      value: votesCount,
      icon: <FaVoteYea />,
      bgColor: "bg-red-50 dark:bg-red-900/20",
      iconColor: "text-red-500 dark:text-red-400",
    },
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen w-full">
        <Loading />
      </div>
    );
  }

  return (
    <section>
      <h1>Platform statistics</h1>
      <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
        {stats.map(stat => (
          <div key={stat.title} className="panel flex items-center gap-4">
            <span className={`rounded-xl p-3 text-xl ${stat.bgColor} ${stat.iconColor}`}>{stat.icon}</span>
            <div>
              <p className="text-sm opacity-75">{stat.title}</p>
              <p className="text-3xl font-semibold tabular-nums">{stat.value.toLocaleString()}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="grid xl:grid-cols-[3fr_2fr] gap-5">
        <div className="panel min-w-0">
          <h2 className="font-semibold mb-5">Platform totals</h2>
          <ResponsiveContainer width="100%" height={270}>
            <BarChart layout="vertical" data={chartData}>
              <CartesianGrid horizontal={false} stroke="var(--line)" />
              <XAxis type="number" allowDecimals={false} tickLine={false} axisLine={false} fontSize={12} stroke="var(--muted)" />
              <YAxis type="category" dataKey="name" width={76} tickFormatter={name => name.replace(" Products", "").replace("Total ", "")} fontSize={12} stroke="var(--muted)" axisLine={false} tickLine={false} />
              <Tooltip cursor={{fill:"var(--wash)"}} contentStyle={{background:"var(--surface)",borderRadius:12, border:"1px solid var(--line)", color:"var(--ink)"}} />
              <Bar name="Total" dataKey="value" barSize={18} radius={[0,6,6,0]}>
                {chartData.map((item,i) => <Cell key={item.name} fill={COLORS[i]} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="panel min-w-0">
          <h2 className="font-semibold mb-5">Product status</h2>
          {acceptedCount + pendingCount ? (
            <ResponsiveContainer width="100%" height={270}>
              <PieChart>
                <Pie data={chartData.slice(1,3)} innerRadius="57%" outerRadius="83%" dataKey="value" stroke="var(--surface)" strokeWidth={3}>
                  <Cell fill={COLORS[1]} />
                  <Cell fill={COLORS[2]} />
                </Pie>
                <Tooltip contentStyle={{background:"var(--surface)",borderRadius:12, border:"1px solid var(--line)", color:"var(--ink)"}} itemStyle={{color:"inherit"}} />
                <Legend iconType="circle" iconSize={9} wrapperStyle={{fontSize:12}} />
              </PieChart>
            </ResponsiveContainer>
          ) : <p>No accepted or pending products yet.</p>}
        </div>
      </div>

      <div className="mt-5 rounded-2xl bg-[#101960] text-white p-5">
        <h2 className="font-semibold mb-4">Performance summary</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm">
            <p className="text-sm opacity-90 mb-1">Product Approval Rate</p>
            <p className="text-3xl font-bold">
              {pendingCount + acceptedCount > 0
                ? Math.round(
                    (acceptedCount / (pendingCount + acceptedCount)) * 100,
                  )
                : 0}
              %
            </p>
          </div>
          <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm">
            <p className="text-sm opacity-90 mb-1">Average Votes per Product</p>
            <p className="text-3xl font-bold">
              {acceptedCount > 0 ? Math.round(votesCount / acceptedCount) : 0}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Statistics;
