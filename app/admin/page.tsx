import Link from "next/link";
import { requireAdmin } from "@/lib/auth/requireAdmin";
import { getCollections } from "@/lib/db/collections";
import type { Metadata } from "next";
import "./admin.css";
export const dynamic = "force-dynamic";
export const runtime = "nodejs";
export const metadata: Metadata = { title: "MoonWave Control Centre", robots: { index: false, follow: false } };
export default async function AdminPage() {
  const admin = await requireAdmin();
  if (!admin) return <main className="mw-admin"><section className="mw-admin-denied"><p>MOONWAVE / PRIVATE</p><h1>Access restricted</h1><p>Sign in with an authorized administrator account.</p><Link href="/">Return to MoonWave</Link></section></main>;
  const db = await getCollections();
  const now = new Date();
  const week = new Date(now.getTime() - 7 * 86400000);
  const [total, active, recent, sessions, playlists, history, accounts] = await Promise.all([
    db.users.countDocuments(), db.users.countDocuments({status:"active"}), db.users.countDocuments({createdAt:{$gte:week}}), db.sessions.countDocuments({expiresAt:{$gt:now}}), db.playlists.countDocuments({source:"user"}),
    db.listeningHistory.aggregate<{records:number; seconds:number; completed:number}>([{$group:{_id:null,records:{$sum:1},seconds:{$sum:"$listenedSeconds"},completed:{$sum:{$cond:["$completed",1,0]}}}}]).toArray(),
    db.users.find({}, {projection:{_id:1,displayName:1,email:1,role:1,status:1,createdAt:1}}).sort({createdAt:-1}).limit(50).toArray()
  ]);
  const stats = [["Registered accounts",total],["Active accounts",active],["New accounts · 7 days",recent],["Unexpired sessions",sessions],["User playlists",playlists],["Listening records",history[0]?.records ?? 0],["Reported listening hours",((history[0]?.seconds ?? 0)/3600).toFixed(1)],["Completed records",history[0]?.completed ?? 0]];
  return <main className="mw-admin"><header><div><p>MOONWAVE / FOUNDER ACCESS</p><h1>Control Centre</h1><span>Welcome, {admin.displayName}</span></div><nav><a href="/admin">Refresh</a><Link href="/">Return to MoonWave</Link></nav></header><section className="mw-admin-grid" aria-label="Platform statistics">{stats.map(([label,value])=><article key={label}><p>{label}</p><strong>{value}</strong></article>)}</section><section className="mw-admin-table"><h2>Recent registrations</h2><p>Latest 50 accounts · Read-only · Database snapshot</p><div className="mw-admin-scroll"><table><thead><tr>{["Name","Email","Role","Status","Registered (UTC)"].map(x=><th key={x}>{x}</th>)}</tr></thead><tbody>{accounts.map(u=><tr key={String(u._id)}><td>{u.displayName}</td><td>{u.email}</td><td>{u.role}</td><td>{u.status}</td><td>{u.createdAt instanceof Date ? u.createdAt.toISOString().slice(0,10):"Unknown"}</td></tr>)}</tbody></table>{accounts.length===0&&<p>No accounts found.</p>}</div></section><footer>Database connected · Snapshot {now.toISOString()} · Listening records are not verified streams or live listeners.</footer></main>;
}
