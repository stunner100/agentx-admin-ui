import { fetchApi } from '@/lib/api';

export const dynamic = 'force-dynamic';

interface PostMetrics {
  total: number;
  successful: number;
  failed: number;
  blocked: number;
}

interface RecentPost {
  id: string;
  status: string;
  createdAt: string;
  video: { title: string };
  variant: { text: string };
}

export default async function DashboardHome() {
  const metrics = await fetchApi<PostMetrics>('/stats/posts/metrics', { next: { revalidate: 10 } }).catch(() => ({
    total: 0, successful: 0, failed: 0, blocked: 0
  }));

  const recentPosts = await fetchApi<RecentPost[]>('/stats/posts/recent', { next: { revalidate: 10 } }).catch(() => []);

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-foreground">Dashboard</h1>
        <p className="text-muted-foreground mt-2">Overview of your X Traffic Agent publishing performance.</p>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Posts Processed', value: metrics.total, color: 'text-blue-400' },
          { label: 'Successfully Posted', value: metrics.successful, color: 'text-emerald-400' },
          { label: 'Failed (Retryable/Perm)', value: metrics.failed, color: 'text-rose-400' },
          { label: 'Blocked (Guard/Policy)', value: metrics.blocked, color: 'text-amber-400' },
        ].map((stat, i) => (
          <div key={i} className="glass p-6 rounded-xl relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            <p className="text-sm font-medium text-muted-foreground">{stat.label}</p>
            <p className={`text-4xl font-bold mt-2 ${stat.color}`}>{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Recent Activity Table Placeholder */}
      <div className="glass rounded-xl overflow-hidden border border-white/5">
        <div className="p-6 border-b border-white/5">
          <h2 className="text-lg font-semibold text-foreground">Recent Activity</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-muted-foreground bg-black/20 uppercase">
              <tr>
                <th className="px-6 py-4 font-medium">Status</th>
                <th className="px-6 py-4 font-medium">Video / Campaign</th>
                <th className="px-6 py-4 font-medium">Variant Copy</th>
                <th className="px-6 py-4 font-medium text-right">Time</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {recentPosts.length === 0 ? (
                <tr>
                  <td colSpan={4} className="px-6 py-8 text-center text-muted-foreground">
                    No recent activity found.
                  </td>
                </tr>
              ) : (
                recentPosts.map((post) => (
                  <tr key={post.id} className="hover:bg-white/[0.02] transition-colors">
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium border
                        ${post.status === 'POSTED' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' :
                          post.status === 'FAILED' ? 'bg-rose-500/10 text-rose-400 border-rose-500/20' :
                            'bg-amber-500/10 text-amber-400 border-amber-500/20'}
                      `}>
                        {post.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-foreground">{post.video?.title || 'Unknown Video'}</td>
                    <td className="px-6 py-4 text-muted-foreground max-w-sm truncate">
                      {post.variant?.text || 'No copy generated.'}
                    </td>
                    <td className="px-6 py-4 text-right text-muted-foreground">
                      {new Date(post.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
