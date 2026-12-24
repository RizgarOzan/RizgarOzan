import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const CONFIG_PATH = path.join(__dirname, 'config.json');
const OUT_DIR = path.join(__dirname, 'data');
const OUT_FILE = path.join(OUT_DIR, 'github.json');

const USER_QUERY = `
query($login: String!, $after: String) {
  user(login: $login) {
    followers {
      totalCount
    }
    pullRequests(states: [OPEN, CLOSED, MERGED]) {
      totalCount
    }
    mergedPullRequests: pullRequests(states: [MERGED]) {
      totalCount
    }
    issues {
      totalCount
    }
    contributionsCollection {
      totalCommitContributions
      restrictedContributionsCount
      totalPullRequestContributions
      totalIssueContributions
      totalPullRequestReviewContributions
      contributionCalendar {
        totalContributions
        weeks {
          contributionDays {
            contributionCount
            date
            weekday
          }
        }
      }
    }
    repositories(
      first: 100
      after: $after
      ownerAffiliations: OWNER
      isFork: false
      privacy: PUBLIC
      orderBy: { field: STARGAZERS, direction: DESC }
    ) {
      totalCount
      pageInfo {
        hasNextPage
        endCursor
      }
      nodes {
        name
        stargazerCount
        languages(first: 10, orderBy: { field: SIZE, direction: DESC }) {
          edges {
            size
            node {
              name
              color
            }
          }
        }
      }
    }
  }
}
`;

const EXT_PR_QUERY = `
query($q: String!, $after: String) {
  search(type: ISSUE, first: 100, after: $after, query: $q) {
    issueCount
    pageInfo {
      hasNextPage
      endCursor
    }
    nodes {
      ... on PullRequest {
        repository {
          nameWithOwner
        }
      }
    }
  }
}
`;

async function graphql(token, query, variables) {
  const res = await fetch('https://api.github.com/graphql', {
    method: 'POST',
    headers: {
      Authorization: `bearer ${token}`,
      'Content-Type': 'application/json',
      'User-Agent': 'RizgarOzan-profile-cards'
    },
    body: JSON.stringify({ query, variables })
  });
  if (!res.ok) {
    throw new Error(`GitHub GraphQL HTTP ${res.status}: ${await res.text()}`);
  }
  const json = await res.json();
  if (json.errors?.length) {
    throw new Error(`GitHub GraphQL errors: ${JSON.stringify(json.errors)}`);
  }
  return json.data;
}

function computeStreaks(weeks) {
  const days = weeks
    .flatMap((w) => w.contributionDays)
    .sort((a, b) => a.date.localeCompare(b.date));

  let longest = { count: 0, start: null, end: null };
  let run = { count: 0, start: null, end: null };

  for (const d of days) {
    if (d.contributionCount > 0) {
      if (run.count === 0) run.start = d.date;
      run.count += 1;
      run.end = d.date;
      if (run.count >= longest.count) {
        longest = { ...run };
      }
    } else {
      run = { count: 0, start: null, end: null };
    }
  }

  let current = { count: 0, start: null, end: null };
  let idx = days.length - 1;
  if (idx >= 0 && days[idx].contributionCount === 0) {
    idx -= 1;
  }
  while (idx >= 0 && days[idx].contributionCount > 0) {
    if (current.end === null) current.end = days[idx].date;
    current.start = days[idx].date;
    current.count += 1;
    idx -= 1;
  }

  return { longest, current, days };
}

async function main() {
  const token = process.env.GITHUB_TOKEN || process.env.GH_TOKEN;
  if (!token) {
    console.log('No GITHUB_TOKEN set — skipping live GitHub fetch (render.mjs will fall back if needed).');
    process.exit(0);
  }

  const config = JSON.parse(await fs.readFile(CONFIG_PATH, 'utf8'));
  const login = config.username;

  const firstPage = await graphql(token, USER_QUERY, { login, after: null });
  const user = firstPage.user;
  const repoNodes = [...user.repositories.nodes];
  let pageInfo = user.repositories.pageInfo;

  while (pageInfo.hasNextPage) {
    const next = await graphql(token, USER_QUERY, { login, after: pageInfo.endCursor });
    repoNodes.push(...next.user.repositories.nodes);
    pageInfo = next.user.repositories.pageInfo;
  }

  const prQuery = `author:${login} type:pr -user:${login} is:merged -repo:Parithosh-Varma/snapclaim -repo:muhammad-hassaan-y2/Twin-`;
  const extFirst = await graphql(token, EXT_PR_QUERY, { q: prQuery, after: null });
  const extNodes = [...extFirst.search.nodes];
  let extPage = extFirst.search.pageInfo;
  while (extPage.hasNextPage) {
    const next = await graphql(token, EXT_PR_QUERY, { q: prQuery, after: extPage.endCursor });
    extNodes.push(...next.search.nodes);
    extPage = next.search.pageInfo;
  }

  const extRepos = new Set(
    extNodes.map((n) => n?.repository?.nameWithOwner).filter(Boolean)
  );

  const totalStars = repoNodes.reduce((sum, r) => sum + (r.stargazerCount || 0), 0);

  const IGNORED_LANGS = new Set(['HTML', 'CSS', 'ShaderLab', 'HLSL', 'GLSL', 'Batchfile', 'PowerShell', 'Shell', 'Makefile', 'Dockerfile', 'Bicep']);
  const langMap = new Map();
  for (const repo of repoNodes) {
    if (repo.name.toLowerCase() === login.toLowerCase()) continue;
    for (const edge of repo.languages?.edges || []) {
      const name = edge.node.name;
      if (IGNORED_LANGS.has(name)) continue;
      const prev = langMap.get(name) || { name, size: 0, color: edge.node.color };
      prev.size += edge.size;
      langMap.set(name, prev);
    }
  }

  const languages = [...langMap.values()].sort((a, b) => b.size - a.size);
  const cc = user.contributionsCollection;
  const calendar = cc.contributionCalendar;
  const streaks = computeStreaks(calendar.weeks);

  const payload = {
    fetchedAt: new Date().toISOString(),
    sample: false,
    username: login,
    stats: {
      commits: cc.totalCommitContributions || 0,
      prs: user.mergedPullRequests.totalCount,
      externalMergedPrs: extFirst.search.issueCount,
      externalRepos: extRepos.size,
      issues: user.issues.totalCount,
      stars: totalStars,
      repos: user.repositories.totalCount,
      followers: user.followers.totalCount
    },
    languages,
    calendar: {
      totalContributions: calendar.totalContributions,
      weeks: calendar.weeks,
      longestStreak: streaks.longest,
      currentStreak: streaks.current
    }
  };

  await fs.mkdir(OUT_DIR, { recursive: true });
  await fs.writeFile(OUT_FILE, JSON.stringify(payload, null, 2) + '\n', 'utf8');
  console.log(
    `Fetched GitHub data for ${login}: ${payload.stats.commits} commits, ${payload.stats.prs} merged PRs (${payload.stats.externalMergedPrs} external across ${payload.stats.externalRepos} repos), ${payload.stats.repos} repos, ${payload.stats.stars} stars.`
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
