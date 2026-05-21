import { NextResponse } from 'next/server'

async function triggerDeploy(): Promise<{ ok: boolean; error?: string }> {
  const token = process.env.VERCEL_TOKEN
  const projectId = process.env.VERCEL_PROJECT_ID
  const teamId = process.env.VERCEL_TEAM_ID

  if (!token || !projectId || !teamId) {
    return { ok: false, error: 'Missing VERCEL_TOKEN / VERCEL_PROJECT_ID / VERCEL_TEAM_ID' }
  }

  try {
    const listRes = await fetch(
      `https://api.vercel.com/v6/deployments?projectId=${projectId}&teamId=${teamId}&limit=1`,
      { headers: { Authorization: `Bearer ${token}` } }
    )
    const listData = await listRes.json()
    const latestId = listData.deployments?.[0]?.uid
    if (!latestId) return { ok: false, error: 'No deployments found' }

    const res = await fetch(
      `https://api.vercel.com/v13/deployments?teamId=${teamId}&forceNew=1`,
      {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: 'ai-team-stats', deploymentId: latestId, target: 'production' }),
      }
    )
    if (!res.ok) return { ok: false, error: `Vercel API responded with ${res.status}` }
    return { ok: true }
  } catch (e) {
    return { ok: false, error: String(e) }
  }
}

export async function GET(req: Request) {
  const auth = req.headers.get('authorization')
  const secret = process.env.CRON_SECRET
  if (secret && auth !== `Bearer ${secret}`) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }
  return NextResponse.json(await triggerDeploy())
}

export async function POST() {
  return NextResponse.json(await triggerDeploy())
}
