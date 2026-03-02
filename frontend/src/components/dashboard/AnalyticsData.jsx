import { BarChart, Bar, LineChart, Line, FunnelChart, Funnel, LabelList, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const CHART_COLORS = ['#a855f7', '#06b6d4', '#f59e0b', '#10b981'];

const darkTooltipStyle = {
    contentStyle: {
        background: 'rgba(15, 23, 42, 0.9)',
        border: '1px solid rgba(255,255,255,0.1)',
        borderRadius: '8px',
        color: '#fff',
    },
    labelStyle: { color: '#a855f7' },
};

const AnalyticsData = ({ data }) => {
    if (!data) {
        return (
            <div className="glass rounded-xl p-8 text-center text-gray-400">
                Loading analytics...
            </div>
        );
    }

    const { totalStudents, placedStudents, totalJobs, activeJobs, applicationsByStatus, monthlyApplications, topCompanies } = data;

    const placementData = [
        { name: 'Total Students', value: totalStudents || 0 },
        { name: 'Placed', value: placedStudents || 0 },
    ];

    const jobData = [
        { name: 'Total Jobs', value: totalJobs || 0 },
        { name: 'Active Jobs', value: activeJobs || 0 },
    ];

    const statusData = applicationsByStatus
        ? Object.entries(applicationsByStatus).map(([name, value]) => ({ name, value }))
        : [];

    const monthlyData = monthlyApplications
        ? Object.entries(monthlyApplications).map(([name, value]) => ({ name, value }))
        : [];

    const funnelData = topCompanies
        ? topCompanies.map(c => ({ name: c.name, value: c.jobCount, fill: '#f59e0b' }))
        : [];

    const { placementRate, averageCTC, topRoles } = data;

    return (
        <div className="space-y-6">
            {/* Advanced Metrics Row */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="glass rounded-xl p-6 text-center">
                    <p className="text-gray-400 text-sm mb-1">Placement Rate</p>
                    <h3 className="text-3xl font-bold text-primary-400">{placementRate?.toFixed(1) || 0}%</h3>
                </div>
                <div className="glass rounded-xl p-6 text-center">
                    <p className="text-gray-400 text-sm mb-1">Average CTC</p>
                    <h3 className="text-3xl font-bold text-secondary-400">₹{(averageCTC / 100000)?.toFixed(1) || 0} LPA</h3>
                </div>
                <div className="glass rounded-xl p-6 text-center">
                    <p className="text-gray-400 text-sm mb-1">Top Sector/Role</p>
                    <h3 className="text-3xl font-bold text-amber-400 truncate px-2">{topRoles?.[0]?.name || 'N/A'}</h3>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Placement Overview */}
                <div className="glass rounded-xl p-6">
                    <h3 className="text-base font-semibold text-white mb-4">Placement Overview</h3>
                    <ResponsiveContainer width="100%" height={260}>
                        <BarChart data={placementData} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
                            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                            <XAxis dataKey="name" tick={{ fill: '#9ca3af', fontSize: 12 }} />
                            <YAxis tick={{ fill: '#9ca3af', fontSize: 12 }} />
                            <Tooltip {...darkTooltipStyle} />
                            <Bar dataKey="value" fill="#a855f7" radius={[4, 4, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>

                {/* Job Statistics */}
                <div className="glass rounded-xl p-6">
                    <h3 className="text-base font-semibold text-white mb-4">Job Statistics</h3>
                    <ResponsiveContainer width="100%" height={260}>
                        <BarChart data={jobData} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
                            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                            <XAxis dataKey="name" tick={{ fill: '#9ca3af', fontSize: 12 }} />
                            <YAxis tick={{ fill: '#9ca3af', fontSize: 12 }} />
                            <Tooltip {...darkTooltipStyle} />
                            <Bar dataKey="value" fill="#06b6d4" radius={[4, 4, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>

                {/* Applications by Status */}
                <div className="glass rounded-xl p-6 md:col-span-2">
                    <h3 className="text-base font-semibold text-white mb-4">Applications by Status</h3>
                    {statusData.length === 0 ? (
                        <p className="text-gray-400 text-center py-8">No application data yet.</p>
                    ) : (
                        <ResponsiveContainer width="100%" height={300}>
                            <PieChart>
                                <Pie
                                    data={statusData}
                                    cx="50%"
                                    cy="50%"
                                    labelLine={false}
                                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                                    outerRadius={110}
                                    dataKey="value"
                                >
                                    {statusData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={CHART_COLORS[index % CHART_COLORS.length]} />
                                    ))}
                                </Pie>
                                <Tooltip {...darkTooltipStyle} />
                                <Legend
                                    wrapperStyle={{ color: '#9ca3af', fontSize: 12 }}
                                />
                            </PieChart>
                        </ResponsiveContainer>
                    )}
                </div>

                {/* Monthly Applications Line Chart */}
                <div className="glass rounded-xl p-6 md:col-span-2">
                    <h3 className="text-base font-semibold text-white mb-4">Monthly Applications</h3>
                    {monthlyData.length === 0 ? (
                        <p className="text-gray-400 text-center py-8">No data available.</p>
                    ) : (
                        <ResponsiveContainer width="100%" height={300}>
                            <LineChart data={monthlyData} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                                <XAxis dataKey="name" tick={{ fill: '#9ca3af', fontSize: 12 }} />
                                <YAxis tick={{ fill: '#9ca3af', fontSize: 12 }} />
                                <Tooltip {...darkTooltipStyle} />
                                <Line type="monotone" dataKey="value" stroke="#3b82f6" strokeWidth={3} dot={{ r: 4, fill: '#3b82f6' }} activeDot={{ r: 6 }} />
                            </LineChart>
                        </ResponsiveContainer>
                    )}
                </div>

                {/* Top Companies Funnel Chart */}
                <div className="glass rounded-xl p-6 md:col-span-2">
                    <h3 className="text-base font-semibold text-white mb-4">Top Companies (by jobs)</h3>
                    {funnelData.length === 0 ? (
                        <p className="text-gray-400 text-center py-8">No data available.</p>
                    ) : (
                        <ResponsiveContainer width="100%" height={300}>
                            <FunnelChart>
                                <Tooltip {...darkTooltipStyle} />
                                <Funnel dataKey="value" data={funnelData} isAnimationActive>
                                    <LabelList position="right" fill="#fff" stroke="none" dataKey="name" />
                                </Funnel>
                            </FunnelChart>
                        </ResponsiveContainer>
                    )}
                </div>
            </div>
        </div>
    );
};

export default AnalyticsData;
