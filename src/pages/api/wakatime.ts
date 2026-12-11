import type { NextApiRequest, NextApiResponse } from "next";

type WakaTimeResponse = {
  grand_total?: { total_seconds?: number };
  data?: Array<{
    grand_total?: { total_seconds?: number };
    languages?: Array<{ name?: string; total_seconds?: number; percent?: number }>;
    projects?: Array<{ name?: string; total_seconds?: number }>;
  }>;
};

const formatDate = (date: Date) => date.toISOString().slice(0, 10);

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).json({ error: "Method not allowed" });
  }

  const apiKey = process.env.WAKATIME_API_KEY;
  if (!apiKey) {
    return res.status(503).json({ error: "WakaTime API key is not configured" });
  }

  const end = new Date();
  const start = new Date(end);
  start.setUTCDate(start.getUTCDate() - 6);

  try {
    const response = await fetch(
      `https://wakatime.com/api/v1/users/current/summaries?start=${formatDate(start)}&end=${formatDate(end)}`,
      {
        headers: {
          Accept: "application/json",
          Authorization: `Basic ${Buffer.from(`${apiKey}:`).toString("base64")}`,
        },
      },
    );

    if (!response.ok) {
      return res.status(response.status).json({ error: "WakaTime API request failed" });
    }

    const payload = (await response.json()) as WakaTimeResponse;
    const days = payload.data ?? [];
    const totalSeconds = days.reduce(
      (total, day) => total + (day.grand_total?.total_seconds ?? 0),
      0,
    );
    const languageTotals = new Map<string, number>();
    const projectTotals = new Map<string, number>();

    days.forEach((day) => {
      day.languages?.forEach((language) => {
        if (language.name) {
          languageTotals.set(language.name, (languageTotals.get(language.name) ?? 0) + (language.total_seconds ?? 0));
        }
      });
      day.projects?.forEach((project) => {
        if (project.name) {
          projectTotals.set(project.name, (projectTotals.get(project.name) ?? 0) + (project.total_seconds ?? 0));
        }
      });
    });

    const languages = [...languageTotals.entries()]
      .sort((a, b) => b[1] - a[1])
      .slice(0, 3)
      .map(([name, seconds]) => ({
        name,
        percent: totalSeconds > 0 ? Math.round((seconds / totalSeconds) * 100) : 0,
      }));
    const mostActiveProject = [...projectTotals.entries()].sort((a, b) => b[1] - a[1])[0]?.[0] ?? "—";

    return res.status(200).json({
      totalSeconds,
      languages,
      mostActiveProject,
      updatedAt: new Date().toISOString(),
    });
  } catch {
    return res.status(502).json({ error: "Unable to reach WakaTime" });
  }
}
