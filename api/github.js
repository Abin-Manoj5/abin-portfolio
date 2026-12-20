import dotenv from "dotenv";

dotenv.config({ path: ".vercel/.env.development.local" });

export default async function handler(req, res) {
  if (req.method !== "GET") {
    return res.status(405).json({
      error: "Method not allowed",
    });
  }

  const token = process.env.GITHUB_TOKEN;

  if (!token) {
    return res.status(500).json({
      error: "GitHub token is missing.",
    });
  }

  try {
    const headers = {
      Accept: "application/vnd.github+json",
      Authorization: `Bearer ${token}`,
      "X-GitHub-Api-Version": "2022-11-28",
    };

    const [profileResponse, reposResponse] = await Promise.all([
      fetch("https://api.github.com/users/Abin-Manoj5", {
        headers,
      }),

      fetch(
        "https://api.github.com/users/Abin-Manoj5/repos?sort=updated&per_page=4",
        { headers }
      ),
    ]);

    if (!profileResponse.ok || !reposResponse.ok) {
      throw new Error("GitHub API request failed.");
    }

    const profile = await profileResponse.json();
    const repositories = await reposResponse.json();

    res.setHeader("Cache-Control", "s-maxage=300, stale-while-revalidate=600");

    return res.status(200).json({
      profile,
      repositories,
    });

  } catch (error) {
    console.error("GitHub API Error:", error);

    return res.status(500).json({
      error: "Unable to fetch GitHub data.",
    });
  }
}