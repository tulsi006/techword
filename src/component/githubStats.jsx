import React, { useEffect, useState } from 'react';

const GithubStats = ({ username }) => {
  const [stats, setStats] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Prevent fetching if the username is still the placeholder
    if (!username || username === "YOUR_ACTUAL_GITHUB_USERNAME") {
      setLoading(false);
      return;
    }

    const fetchGithubData = async () => {
      try {
        const response = await fetch(`https://api.github.com/users/${username}`);
        
        if (response.status === 403) {
          throw new Error("Rate limit exceeded. Wait a few minutes.");
        }
        if (!response.ok) {
          throw new Error("User not found");
        }
        
        const data = await response.json();
        setStats(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchGithubData();
  }, [username]);

  if (loading) return <div className="text-gray-400 italic">Updating stats...</div>;
  if (error) return <div className="text-red-400 text-sm font-mono">Status: {error}</div>;

  return (
    <div className="p-5 bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 text-white shadow-xl">
      <div className="flex items-center gap-4">
        <img src={stats?.avatar_url} alt="Profile" className="w-12 h-12 rounded-full ring-2 ring-blue-500" />
        <div>
          <h4 className="font-bold text-lg leading-none">{stats?.name || stats?.login}</h4>
          <p className="text-blue-400 text-sm">Public Repos: {stats?.public_repos}</p>
        </div>
      </div>
    </div>
  );
};

export default GithubStats;