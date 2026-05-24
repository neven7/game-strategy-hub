import { useState, useEffect } from 'react';
import { topGames, strategyGuides, gameMaps, getWalkthroughSteps, Game, StrategyGuide, GameMap } from './data/games';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

// 游戏难度颜色映射
const difficultyColors: Record<string, string> = {
  '入门': 'bg-green-100 text-green-800 border-green-200',
  '中等': 'bg-yellow-100 text-yellow-800 border-yellow-200',
  '困难': 'bg-orange-100 text-orange-800 border-orange-200',
  '专家': 'bg-red-100 text-red-800 border-red-200',
};

// 分类颜色映射
const categoryColors: Record<string, string> = {
  '新手入门': 'bg-blue-500',
  '进阶技巧': 'bg-purple-500',
  'Boss攻略': 'bg-red-500',
  '装备指南': 'bg-amber-500',
  '隐藏要素': 'bg-emerald-500',
  '速通攻略': 'bg-cyan-500',
};

// 地图点类型图标
const mapPointIcons: Record<string, string> = {
  '宝箱': '🎁',
  'Boss': '💀',
  'NPC': '👤',
  '传送点': '🌀',
  '商店': '🏪',
  '存档点': '💾',
  '隐藏区域': '🔮',
  '资源点': '⛏️',
  '任务区域': '📍',
};

// 首页组件
function HomePage({ onSelectGame }: { onSelectGame: (game: Game) => void }) {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredGames = topGames.filter(game =>
    game.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    game.titleEn.toLowerCase().includes(searchTerm.toLowerCase()) ||
    game.genre.toLowerCase().includes(searchTerm.toLowerCase()) ||
    game.tags.some(tag => tag.includes(searchTerm))
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-slate-900">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=1920')] bg-cover bg-center opacity-20" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-950/50 to-slate-950" />

        <div className="relative max-w-7xl mx-auto px-4 py-20 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-500/20 border border-purple-400/30 mb-6">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            <span className="text-purple-200 text-sm">2026年最新攻略</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight">
            <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-amber-400 bg-clip-text text-transparent">
              游戏攻略中心
            </span>
          </h1>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Top10 热门游戏全攻略 · 详细通关技巧 · 精美地图标注 · 助你成为游戏大师
          </p>

          {/* 搜索框 */}
          <div className="max-w-xl mx-auto relative mb-12">
            <input
              type="text"
              placeholder="搜索游戏名称、类型或标签..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-6 py-4 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent text-lg"
            />
            <svg className="absolute right-5 top-1/2 -translate-y-1/2 w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>

          {/* 统计信息 */}
          <div className="flex flex-wrap justify-center gap-8 text-center">
            {[
              { label: "热门游戏", value: "10", icon: "🎮" },
              { label: "详细攻略", value: "40+", icon: "📖" },
              { label: "地图标注", value: "80+", icon: "🗺️" },
              { label: "通关技巧", value: "100+", icon: "✨" },
            ].map((stat) => (
              <div key={stat.label} className="group">
                <div className="text-3xl mb-1 group-hover:scale-110 transition-transform">{stat.icon}</div>
                <div className="text-2xl font-bold text-white">{stat.value}</div>
                <div className="text-sm text-gray-400">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 游戏卡片列表 */}
      <div className="max-w-7xl mx-auto px-4 pb-20">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-bold text-white flex items-center gap-3">
            <span className="w-1.5 h-8 bg-gradient-to-b from-purple-500 to-pink-500 rounded-full" />
            热门游戏 TOP 10
          </h2>
          <Badge variant="outline" className="border-purple-400/50 text-purple-300 px-3 py-1">
            共 {filteredGames.length} 款游戏
          </Badge>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredGames.map((game, index) => (
            <Card
              key={game.id}
              onClick={() => onSelectGame(game)}
              className="group cursor-pointer overflow-hidden border-white/10 bg-white/5 backdrop-blur-sm hover:border-purple-500/50 hover:bg-white/10 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-purple-500/10"
            >
              {/* 排名徽章 */}
              <div className="absolute top-3 left-3 z-10 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold
                {index < 3 ? 'bg-gradient-to-br from-amber-400 to-orange-500 text-black' : 'bg-gray-700 text-gray-300'}"
                style={{ position: 'absolute', zIndex: 10 }}>
                #{index + 1}
              </div>

              {/* 封面图 */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={game.coverImage}
                  alt={game.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = `https://placehold.co/400x600/1a1a2e/e040fb?text=${encodeURIComponent(game.titleEn.slice(0, 3))}`;
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

                {/* 评分 */}
                <div className="absolute bottom-3 right-3 flex items-center gap-1 px-2 py-1 rounded-lg bg-black/60 backdrop-blur-sm">
                  <span className="text-amber-400">★</span>
                  <span className="text-white font-bold text-sm">{game.rating}</span>
                </div>

                {/* 难度标签 */}
                <Badge className={`absolute bottom-3 left-3 ${difficultyColors[game.difficulty]} border text-xs`}>
                  {game.difficulty}
                </Badge>
              </div>

              <CardContent className="p-5">
                <h3 className="text-lg font-bold text-white mb-1 group-hover:text-purple-300 transition-colors truncate">
                  {game.title}
                </h3>
                <p className="text-xs text-gray-400 mb-3">{game.titleEn}</p>
                <p className="text-sm text-gray-300 line-clamp-2 mb-4">{game.description}</p>

                {/* 平台标签 */}
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {game.platform.map(p => (
                    <Badge key={p} variant="outline" className="border-gray-600 text-gray-400 text-xs py-0">
                      {p}
                    </Badge>
                  ))}
                </div>

                {/* 标签 */}
                <div className="flex flex-wrap gap-1">
                  {game.tags.map(tag => (
                    <span key={tag} className="px-2 py-0.5 text-xs rounded-full bg-purple-500/20 text-purple-300">
                      {tag}
                    </span>
                  ))}
                </div>

                {/* 元信息 */}
                <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-xs text-gray-500">
                  <span>{game.playTime}</span>
                  <span>{game.developer}</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}

// 地图组件
function GameMapViewer({ maps }: { maps: GameMap[] }) {
  const [selectedMap, setSelectedMap] = useState<GameMap>(maps[0]);
  const [selectedPoint, setSelectedPoint] = useState<typeof maps[0].pointsOfInterest[0] | null>(null);

  if (!maps || maps.length === 0) {
    return (
      <div className="text-center py-16 text-gray-400">
        <div className="text-6xl mb-4">🗺️</div>
        <p>暂无地图数据</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* 地图选择器 */}
      <div className="flex flex-wrap gap-2">
        {maps.map(map => (
          <button
            key={map.id}
            onClick={() => { setSelectedMap(map); setSelectedPoint(null); }}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              selectedMap.id === map.id
                ? 'bg-purple-600 text-white shadow-lg shadow-purple-500/25'
                : 'bg-white/10 text-gray-300 hover:bg-white/15'
            }`}
          >
            📍 {map.name}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* 地图画布 */}
        <div className="lg:col-span-2 relative">
          <Card className="overflow-hidden border-white/10 bg-gradient-to-br from-slate-800 to-slate-900 p-1">
            <div className="relative w-full aspect-[4/3] rounded-lg overflow-hidden bg-slate-950">
              {/* SVG 地图背景 */}
              <svg viewBox="0 0 100 75" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
                {/* 地图网格背景 */}
                <defs>
                  <pattern id={`grid-${selectedMap.id}`} width="5" height="5" patternUnits="userSpaceOnUse">
                    <path d="M 5 0 L 0 0 0 5" fill="none" stroke="rgba(139,92,246,0.1)" strokeWidth="0.2"/>
                  </pattern>
                  <radialGradient id={`glow-${selectedMap.id}`}>
                    <stop offset="0%" stopColor="rgba(139,92,246,0.3)" />
                    <stop offset="100%" stopColor="transparent" />
                  </radialGradient>
                </defs>
                <rect width="100" height="75" fill={`url(#grid-${selectedMap.id})`} />

                {/* 区域形状 */}
                {selectedMap.type === '世界地图' && (
                  <>
                    <ellipse cx="30" cy="55" rx="18" ry="12" fill="rgba(34,197,94,0.1)" stroke="rgba(34,197,94,0.3)" strokeWidth="0.3"/>
                    <ellipse cx="25" cy="35" rx="12" ry="10" fill="rgba(59,130,246,0.1)" stroke="rgba(59,130,246,0.3)" strokeWidth="0.3"/>
                    <ellipse cx="52" cy="48" rx="14" ry="11" fill="rgba(234,179,8,0.1)" stroke="rgba(234,179,8,0.3)" strokeWidth="0.3"/>
                    <ellipse cx="58" cy="65" rx="13" ry="9" fill="rgba(239,68,68,0.1)" stroke="rgba(239,68,68,0.3)" strokeWidth="0.3"/>
                    <ellipse cx="72" y="35" rx="11" ry="10" fill="rgba(168,85,247,0.1)" stroke="rgba(168,85,247,0.3)" strokeWidth="0.3"/>
                    <ellipse cx="42" cy="22" rx="10" ry="8" fill="rgba(148,163,253,0.15)" stroke="rgba(148,163,253,0.3)" strokeWidth="0.3"/>
                    <ellipse cx="74" cy="22" rx="10" ry="8" fill="rgba(244,114,182,0.1)" stroke="rgba(244,114,182,0.3)" strokeWidth="0.3"/>
                  </>
                )}

                {/* 连接线 */}
                {selectedMap.pointsOfInterest.map((point, i) =>
                  selectedMap.pointsOfInterest[i + 1] ? (
                    <line
                      key={`line-${i}`}
                      x1={point.x} y1={point.y}
                      x2={selectedMap.pointsOfInterest[i + 1].x}
                      y2={selectedMap.pointsOfInterest[i + 1].y}
                      stroke="rgba(168,85,247,0.2)"
                      strokeWidth="0.2"
                      strokeDasharray="1,1"
                    />
                  ) : null
                )}

                {/* 兴趣点 */}
                {selectedMap.pointsOfInterest.map(point => (
                  <g key={point.id} onClick={() => setSelectedPoint(point)} style={{ cursor: 'pointer' }}>
                    {/* 光晕效果 */}
                    <circle
                      cx={point.x}
                      cy={point.y}
                      r={selectedPoint?.id === point.id ? 4 : 2.5}
                      fill={selectedPoint?.id === point.id ? 'rgba(168,85,246,0.4)' : 'rgba(168,85,246,0.15)'}
                      className="animate-pulse"
                    />
                    {/* 点位圆圈 */}
                    <circle
                      cx={point.x}
                      cy={point.y}
                      r={selectedPoint?.id === point.id ? 2 : 1.5}
                      fill={
                        point.type === 'Boss' ? '#ef4444' :
                        point.type === 'NPC' ? '#3b82f6' :
                        point.type === '宝箱' ? '#f59e0b' :
                        point.type === '传送点' ? '#a855f7' :
                        point.type === '隐藏区域' ? '#ec4899' :
                        '#10b981'
                      }
                      stroke="white"
                      strokeWidth="0.3"
                      className="transition-all duration-200"
                    />
                    {/* 名称文字 */}
                    <text
                      x={point.x}
                      y={point.y - (selectedPoint?.id === point.id ? 4 : 3)}
                      textAnchor="middle"
                      fontSize={selectedPoint?.id === point.id ? 2.2 : 1.8}
                      fill={selectedPoint?.id === point.id ? 'white' : 'rgba(255,255,255,0.7)'}
                      fontWeight="bold"
                      pointerEvents="none"
                    >
                      {mapPointIcons[point.type] || '📍'} {point.name}
                    </text>
                  </g>
                ))}
              </svg>

              {/* 地图类型标签 */}
              <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-black/50 backdrop-blur-sm text-xs text-gray-300">
                {selectedMap.type}
              </div>
            </div>
          </Card>
        </div>

        {/* 信息面板 */}
        <div className="space-y-4">
          {/* 地图描述 */}
          <Card className="border-white/10 bg-white/5 backdrop-blur-sm">
            <CardHeader className="pb-3">
              <CardTitle className="text-white text-base flex items-center gap-2">
                🗺️ {selectedMap.name}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-300">{selectedMap.description}</p>
            </CardContent>
          </Card>

          {/* 图例 */}
          <Card className="border-white/10 bg-white/5 backdrop-blur-sm">
            <CardHeader className="pb-3">
              <CardTitle className="text-white text-base">图例说明</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {Object.entries(mapPointIcons).map(([type, icon]) => (
                  <div key={type} className="flex items-center gap-2 text-sm">
                    <span className="text-base">{icon}</span>
                    <span className="text-gray-300">{type}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* 选中点详情 */}
          {selectedPoint && (
            <Card className="border-purple-500/30 bg-purple-500/10 backdrop-blur-sm">
              <CardHeader className="pb-3">
                <CardTitle className="text-white text-base flex items-center gap-2">
                  {mapPointIcons[selectedPoint.type]} {selectedPoint.name}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Badge className={`${categoryColors[selectedPoint.type] || 'bg-gray-500'} text-white text-xs`}>
                      {selectedPoint.type}
                    </Badge>
                  </div>
                  <p className="text-sm text-gray-300">{selectedPoint.description}</p>
                </div>
              </CardContent>
            </Card>
          )}

          {/* POI列表 */}
          <Card className="border-white/10 bg-white/5 backdrop-blur-sm max-h-[280px] overflow-auto">
            <CardHeader className="pb-3 sticky top-0 bg-slate-800/90 z-10">
              <CardTitle className="text-white text-base">
                标注点 ({selectedMap.pointsOfInterest.length})
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-0 space-y-2">
              {selectedMap.pointsOfInterest.map(point => (
                <button
                  key={point.id}
                  onClick={() => setSelectedPoint(point)}
                  className={`w-full text-left p-2 rounded-lg transition-all flex items-center gap-2 text-sm ${
                    selectedPoint?.id === point.id
                      ? 'bg-purple-500/20 border border-purple-500/30'
                      : 'hover:bg-white/5'
                  }`}
                >
                  <span>{mapPointIcons[point.type]}</span>
                  <span className="text-gray-200 flex-1">{point.name}</span>
                  <span className="text-xs text-gray-500">{point.type}</span>
                </button>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

// 攻略详情页
function StrategyGuideList({ guides, gameId }: { guides: StrategyGuide[]; gameId: number }) {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [expandedGuide, setExpandedGuide] = useState<number | null>(guides[0]?.id);

  const categories = ['all', ...new Set(guides.map(g => g.category))];
  const filteredGuides = activeCategory === 'all' ? guides : guides.filter(g => g.category === activeCategory);

  return (
    <div className="space-y-6">
      {/* 分类筛选 */}
      <div className="flex flex-wrap gap-2">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              activeCategory === cat
                ? 'bg-purple-600 text-white shadow-lg shadow-purple-500/25'
                : 'bg-white/10 text-gray-300 hover:bg-white/15'
            }`}
          >
            {cat === 'all' ? '全部攻略' : cat}
          </button>
        ))}
      </div>

      {/* 攻略列表 */}
      <div className="space-y-4">
        {filteredGuides.sort((a, b) => a.order - b.order).map(guide => (
          <Card
            key={guide.id}
            className={`border overflow-hidden transition-all duration-300 cursor-pointer ${
              expandedGuide === guide.id
                ? 'border-purple-500/50 bg-purple-500/5'
                : 'border-white/10 bg-white/5 hover:border-white/20'
            }`}
            onClick={() => setExpandedGuide(expandedGuide === guide.id ? null : guide.id)}
          >
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <Badge className={`${categoryColors[guide.category] || 'bg-gray-500'} text-white text-xs`}>
                      {guide.category}
                    </Badge>
                    <span className="text-xs text-gray-500">第{guide.order}篇</span>
                  </div>
                  <CardTitle className="text-lg text-white hover:text-purple-300 transition-colors">
                    {guide.title}
                  </CardTitle>
                </div>
                <svg
                  className={`w-5 h-5 text-gray-400 transition-transform flex-shrink-0 mt-1 ${expandedGuide === guide.id ? 'rotate-180' : ''}`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </CardHeader>

            {expandedGuide === guide.id && (
              <CardContent className="pt-0 border-t border-white/10">
                {/* 攻略正文 - Markdown格式渲染 */}
                <div className="prose prose-invert prose-sm max-w-none mb-6">
                  {guide.content.split('\n').map((line, i) => {
                    // 处理Markdown格式
                    if (line.startsWith('# ')) return <h1 key={i} className="text-xl font-bold text-white my-4">{line.slice(2)}</h1>;
                    if (line.startsWith('## ')) return <h2 key={i} className="text-lg font-semibold text-purple-300 my-3">{line.slice(3)}</h2>;
                    if (line.startsWith('**') && line.endsWith('**')) return <p key={i} className="font-semibold text-amber-300 my-2">{line.replace(/\*\*/g, '')}</p>;
                    if (line.startsWith('- ') || line.match(/^\d+\./)) return <li key={i} className="text-gray-300 ml-4 list-disc">{line.replace(/^[-\d.)\s]+/, '')}</li>;
                    if (line.startsWith('|')) return null; // 表格行单独处理
                    if (line.trim() === '') return <br key={i} />;
                    if (line.match(/^\d+\./)) return <li key={i} className="text-gray-300 ml-4 list-decimal">{line}</li>;
                    return <p key={i} className="text-gray-300 leading-relaxed">{line}</p>;
                  })}
                </div>

                {/* 小技巧提示 */}
                {guide.tips.length > 0 && (
                  <div className="bg-amber-500/10 border border-amber-500/30 rounded-xl p-4">
                    <h4 className="font-bold text-amber-300 mb-3 flex items-center gap-2">
                      💡 小技巧
                    </h4>
                    <ul className="space-y-2">
                      {guide.tips.map((tip, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-gray-300">
                          <span className="text-amber-400 mt-0.5 flex-shrink-0">▸</span>
                          {tip}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </CardContent>
            )}
          </Card>
        ))}
      </div>
    </div>
  );
}

// 通关流程组件
function WalkthroughFlow({ gameId }: { gameId: number }) {
  const steps = getWalkthroughSteps(gameId);

  if (!steps || steps.length === 0) {
    return (
      <div className="text-center py-16 text-gray-400">
        <div className="text-6xl mb-4">📋</div>
        <p>暂无通关流程数据</p>
      </div>
    );
  }

  return (
    <div className="relative">
      {/* 时间线连接线 */}
      <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-purple-500 via-pink-500 to-amber-500 hidden md:block" />

      <div className="space-y-8">
        {steps.map((step, index) => (
          <div key={step.chapter} className="relative flex gap-6 md:gap-8">
            {/* 时间线节点 */}
            <div className="hidden md:flex flex-col items-center flex-shrink-0">
              <div className={`w-12 h-12 rounded-full flex items-center justify-center text-lg font-bold border-4 border-slate-900 shadow-lg ${
                index === steps.length - 1
                  ? 'bg-gradient-to-br from-amber-400 to-orange-500 text-black'
                  : 'bg-gradient-to-br from-purple-500 to-pink-500 text-white'
              }`}>
                {index + 1}
              </div>
            </div>

            {/* 内容卡 */}
            <Card className={`flex-1 border overflow-hidden transition-all hover:-translate-y-1 hover:shadow-xl duration-300 ${
              index === steps.length - 1
                ? 'border-amber-500/30 bg-gradient-to-r from-amber-500/5 to-orange-500/5'
                : 'border-white/10 bg-white/5 hover:border-purple-500/30'
            }`}>
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <div>
                    <Badge className={`mb-2 ${
                      index === steps.length - 1
                        ? 'bg-amber-500/20 text-amber-300 border-amber-500/30'
                        : 'bg-purple-500/20 text-purple-300 border-purple-500/30'
                    }`}>
                      {step.chapter}
                    </Badge>
                    <CardTitle className="text-lg text-white">{step.title}</CardTitle>
                  </div>
                  {index === steps.length - 1 && (
                    <span className="text-2xl">🏆</span>
                  )}
                </div>
              </CardHeader>
              <CardContent>
                {/* 目标列表 */}
                <div className="mb-4">
                  <h4 className="text-sm font-semibold text-gray-400 mb-2">主要目标</h4>
                  <ul className="space-y-1.5">
                    {step.objectives.map((obj, i) => (
                      <li key={i} className="flex items-center gap-2 text-sm text-gray-300">
                        <span className="w-5 h-5 rounded-full bg-purple-500/20 text-purple-300 flex items-center justify-center text-xs flex-shrink-0">
                          {i + 1}
                        </span>
                        {obj}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* 技巧提示 */}
                <div className="mb-4">
                  <h4 className="text-sm font-semibold text-gray-400 mb-2">💡 关键技巧</h4>
                  <div className="flex flex-wrap gap-2">
                    {step.tips.map((tip, i) => (
                      <span key={i} className="px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-300 text-xs border border-cyan-500/20">
                        {tip}
                      </span>
                    ))}
                  </div>
                </div>

                {/* 奖励 */}
                <div className="pt-3 border-t border-white/10">
                  <h4 className="text-sm font-semibold text-gray-400 mb-2">🎁 奖励与成就</h4>
                  <div className="flex flex-wrap gap-2">
                    {step.rewards.map((reward, i) => (
                      <span key={i} className="px-3 py-1 rounded-full bg-amber-500/10 text-amber-300 text-xs border border-amber-500/20">
                        ✨ {reward}
                      </span>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        ))}
      </div>
    </div>
  );
}

// 游戏详情页
function GameDetailPage({ game, onBack }: { game: Game; onBack: () => void }) {
  const guides = strategyGuides[game.id] || [];
  const maps = gameMaps[game.id] || [];
  const [activeTab, setActiveTab] = useState('overview');

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-slate-900">
      {/* Banner */}
      <div className="relative h-[320px] md:h-[420px] overflow-hidden">
        <img
          src={game.bannerImage}
          alt={game.title}
          className="w-full h-full object-cover"
          onError={(e) => {
            (e.target as HTMLImageElement).src = `https://placehold.co/1200x400/1a1a2e/a855f7?text=${encodeURIComponent(game.titleEn)}`;
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/70 to-transparent" />

        {/* 返回按钮 */}
        <button
          onClick={onBack}
          className="absolute top-6 left-6 z-20 flex items-center gap-2 px-4 py-2 rounded-full bg-black/50 backdrop-blur-sm text-white hover:bg-black/70 transition-colors border border-white/10"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          返回首页
        </button>

        {/* 游戏信息覆盖层 */}
        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-end gap-6">
              {/* 封面缩略图 */}
              <div className="hidden md:block w-32 h-44 rounded-xl overflow-hidden shadow-2xl ring-2 ring-purple-500/50 flex-shrink-0">
                <img src={game.coverImage} alt="" className="w-full h-full object-cover" />
              </div>

              <div className="flex-1">
                <div className="flex items-center gap-3 mb-3">
                  <Badge className={`${difficultyColors[game.difficulty]} border text-sm px-3 py-1`}>
                    {game.difficulty}
                  </Badge>
                  <div className="flex items-center gap-1 text-amber-400">
                    <span className="text-xl">★</span>
                    <span className="text-xl font-bold">{game.rating}</span>
                    <span className="text-gray-400 text-sm ml-1">/ 10</span>
                  </div>
                </div>
                <h1 className="text-3xl md:text-5xl font-bold text-white mb-2">{game.title}</h1>
                <p className="text-lg text-purple-300 mb-3">{game.titleEn}</p>
                <p className="text-gray-300 text-sm md:text-base max-w-2xl mb-4">{game.description}</p>

                <div className="flex flex-wrap items-center gap-3 text-sm text-gray-400">
                  <span className="flex items-center gap-1">🎮 {game.genre}</span>
                  <span className="text-gray-600">|</span>
                  <span className="flex items-center gap-1">⏱️ {game.playTime}</span>
                  <span className="text-gray-600">|</span>
                  <span className="flex items-center gap-1">📅 {game.releaseDate}</span>
                  <span className="text-gray-600">|</span>
                  <span className="flex items-center gap-1">🏢 {game.developer}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tab 导航 + 内容 */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="bg-white/5 border border-white/10 p-1 h-auto flex-wrap mb-8">
            {[
              { id: 'overview', label: '📋 游戏概览', count: '' },
              { id: 'strategies', label: '📖 详细攻略', count: `${guides.length}` },
              { id: 'walkthrough', label: '🎯 通关流程', count: '' },
              { id: 'maps', label: '🗺️ 地图探索', count: `${maps.reduce((acc, m) => acc + m.pointsOfInterest.length, 0)}点` },
            ].map(tab => (
              <TabsTrigger
                key={tab.id}
                value={tab.id}
                className="data-[state=active]:bg-purple-600 data-[state=active]:text-white text-gray-400 px-4 py-2.5 text-sm"
              >
                {tab.label}
                {tab.count && <span className="ml-1.5 text-xs opacity-70">({tab.count})</span>}
              </TabsTrigger>
            ))}
          </TabsList>

          {/* 游戏概览 Tab */}
          <TabsContent value="overview">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* 基本信息卡 */}
              <Card className="border-white/10 bg-white/5 backdrop-blur-sm col-span-1 md:col-span-2 lg:col-span-3">
                <CardHeader>
                  <CardTitle className="text-white text-lg">基本信息</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    {[
                      { label: '类型', value: game.genre, icon: '🎯' },
                      { label: '平台', value: game.platform.join(', '), icon: '🕹️' },
                      { label: '时长', value: game.playTime, icon: '⏱️' },
                      { label: '开发商', value: game.developer, icon: '🏢' },
                      { label: '发售日', value: game.releaseDate, icon: '📅' },
                      { label: '难度', value: game.difficulty, icon: '⭐' },
                      { label: '评分', value: `${game.rating}/10`, icon: '🌟' },
                      { label: '攻略数', value: `${guides.length}篇`, icon: '📝' },
                    ].map(item => (
                      <div key={item.label} className="text-center p-4 rounded-xl bg-white/5">
                        <div className="text-2xl mb-2">{item.icon}</div>
                        <div className="text-xs text-gray-400 mb-1">{item.label}</div>
                        <div className="text-sm font-medium text-white">{item.value}</div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* 标签云 */}
              <Card className="border-white/10 bg-white/5 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-white text-lg">游戏特色标签</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {game.tags.concat(game.platform).map(tag => (
                      <Badge key={tag} variant="outline" className="border-purple-400/30 text-purple-300 px-3 py-1.5 text-sm">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* 攻略预览 */}
              <Card className="border-white/10 bg-white/5 backdrop-blur-sm md:col-span-2">
                <CardHeader>
                  <CardTitle className="text-white text-lg flex items-center gap-2">
                    📖 最新攻略
                    <Badge className="ml-2 bg-purple-500/20 text-purple-300 border-purple-500/30">
                      {guides.length} 篇
                    </Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {guides.sort((a, b) => a.order - b.order).slice(0, 4).map(guide => (
                      <div
                        key={guide.id}
                        onClick={() => { setActiveTab('strategies'); }}
                        className="flex items-center gap-3 p-3 rounded-lg bg-white/5 hover:bg-white/10 cursor-pointer transition-colors border border-white/5"
                      >
                        <Badge className={`${categoryColors[guide.category]} text-white text-xs flex-shrink-0`}>
                          {guide.category}
                        </Badge>
                        <span className="text-sm text-gray-200 flex-1">{guide.title}</span>
                        <svg className="w-4 h-4 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* 快速开始 */}
              <Card className="border-amber-500/20 bg-gradient-to-br from-amber-500/5 to-orange-500/5">
                <CardHeader>
                  <CardTitle className="text-amber-300 text-lg">🚀 快速开始</CardTitle>
                </CardHeader>
                <CardContent>
                  <ol className="space-y-3 text-sm text-gray-300">
                    <li className="flex gap-3">
                      <span className="w-6 h-6 rounded-full bg-amber-500/20 text-amber-300 flex items-center justify-center text-xs flex-shrink-0">1</span>
                      <span>阅读「新手入门」类攻略了解基本操作</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="w-6 h-6 rounded-full bg-amber-500/20 text-amber-300 flex items-center justify-center text-xs flex-shrink-0">2</span>
                      <span>查看地图探索重要地点和资源分布</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="w-6 h-6 rounded-full bg-amber-500/20 text-amber-300 flex items-center justify-center text-xs flex-shrink-0">3</span>
                      <span>按照通关流程逐步推进主线任务</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="w-6 h-6 rounded-full bg-amber-500/20 text-amber-300 flex items-center justify-center text-xs flex-shrink-0">4</span>
                      <span>遇到困难时查阅BOSS攻略和进阶技巧</span>
                    </li>
                  </ol>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* 详细攻略 Tab */}
          <TabsContent value="strategies">
            <StrategyGuideList guides={guides} gameId={game.id} />
          </TabsContent>

          {/* 通关流程 Tab */}
          <TabsContent value="walkthrough">
            <WalkthroughFlow gameId={game.id} />
          </TabsContent>

          {/* 地图探索 Tab */}
          <TabsContent value="maps">
            <GameMapViewer maps={maps} />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

// 主 App 组件
export default function App() {
  const [selectedGame, setSelectedGame] = useState<Game | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // 模拟加载动画
    const timer = setTimeout(() => setIsLoading(false), 1200);
    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <div className="text-center">
          <div className="relative w-20 h-20 mx-auto mb-6">
            <div className="absolute inset-0 rounded-full border-4 border-purple-500/20" />
            <div className="absolute inset-0 rounded-full border-4 border-t-purple-500 animate-spin" />
            <span className="absolute inset-0 flex items-center justify-center text-2xl">🎮</span>
          </div>
          <h2 className="text-2xl font-bold text-white mb-2">游戏攻略中心</h2>
          <p className="text-gray-400">正在加载最新攻略数据...</p>
        </div>
      </div>
    );
  }

  return selectedGame ? (
    <GameDetailPage game={selectedGame} onBack={() => setSelectedGame(null)} />
  ) : (
    <HomePage onSelectGame={setSelectedGame} />
  );
}
