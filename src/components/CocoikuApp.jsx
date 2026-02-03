import React, { useState } from 'react';
import { MapPin, Calendar, Users, Dog, Zap, Car, ChevronLeft, ChevronRight, Heart, Share2, Navigation } from 'lucide-react';

const CocoikuApp = () => {
  const [activeFilters, setActiveFilters] = useState([]);
  const [viewMode, setViewMode] = useState('map'); // 'map' or 'decide'

  const filters = [
    { id: 'kids', label: '子供連れ', icon: Users },
    { id: 'pets', label: 'ペット連れ', icon: Dog },
    { id: 'ev', label: 'EV充電', icon: Zap },
    { id: 'parking', label: '駐車場あり', icon: Car }
  ];

  const sampleEvents = [
    {
      id: 1,
      title: '上山温泉 花まつり',
      date: '2026-02-15',
      location: '上山市',
      image: 'https://images.unsplash.com/photo-1490718720478-364a07a997cd?w=800&h=600&fit=crop',
      tags: ['kids', 'parking'],
      price: '無料',
      distance: '5.2km'
    },
    {
      id: 2,
      title: '鶴岡 雪まつり',
      date: '2026-02-20',
      location: '鶴岡市',
      image: 'https://images.unsplash.com/photo-1548273570-ecda6c52e3d5?w=800&h=600&fit=crop',
      tags: ['kids', 'parking', 'ev'],
      price: '¥500',
      distance: '12.8km'
    },
    {
      id: 3,
      title: '山形ワイナリー見学',
      date: '2026-02-10',
      location: '南陽市',
      image: 'https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?w=800&h=600&fit=crop',
      tags: ['pets', 'parking'],
      price: '¥1,200',
      distance: '8.5km'
    }
  ];

  const toggleFilter = (filterId) => {
    setActiveFilters(prev =>
      prev.includes(filterId)
        ? prev.filter(f => f !== filterId)
        : [...prev, filterId]
    );
  };

  const filteredEvents = sampleEvents.filter(event =>
    activeFilters.length === 0 || activeFilters.every(f => event.tags.includes(f))
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <MapPin className="w-8 h-8 text-green-600" />
              <h1 className="text-2xl font-bold bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
                cocoiku
              </h1>
              <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full">山形</span>
            </div>
            <button className="p-2 hover:bg-gray-100 rounded-full">
              <Navigation className="w-5 h-5 text-gray-600" />
            </button>
          </div>

          {/* Filter Toggles - だれと？ */}
          <div className="mt-4">
            <p className="text-sm text-gray-600 mb-2 font-medium">だれと？</p>
            <div className="flex gap-2 overflow-x-auto pb-2">
              {filters.map(filter => {
                const Icon = filter.icon;
                const isActive = activeFilters.includes(filter.id);
                return (
                  <button
                    key={filter.id}
                    onClick={() => toggleFilter(filter.id)}
                    className={`flex items-center space-x-1 px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                      isActive
                        ? 'bg-green-600 text-white shadow-lg'
                        : 'bg-white text-gray-700 border border-gray-200 hover:border-green-300'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{filter.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </header>

      {/* View Mode Toggle */}
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex gap-2 bg-white rounded-full p-1 w-fit shadow-sm">
          <button
            onClick={() => setViewMode('map')}
            className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
              viewMode === 'map'
                ? 'bg-green-600 text-white'
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            マップ
          </button>
          <button
            onClick={() => setViewMode('decide')}
            className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
              viewMode === 'decide'
                ? 'bg-blue-600 text-white'
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            決める！モード
          </button>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 pb-8">
        {viewMode === 'map' ? (
          <div className="grid lg:grid-cols-2 gap-6">
            {/* Map Area */}
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden h-[600px] lg:sticky lg:top-32">
              <div className="w-full h-full bg-gradient-to-br from-blue-100 to-green-100 flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="w-16 h-16 text-green-600 mx-auto mb-4" />
                  <p className="text-gray-600 font-medium">Mapbox GL JS エリア</p>
                  <p className="text-sm text-gray-500 mt-2">山形県内のイベントをマップで表示</p>
                </div>
              </div>
            </div>

            {/* Events List */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-gray-800">
                  近くのイベント
                  <span className="ml-2 text-sm font-normal text-gray-500">
                    ({filteredEvents.length}件)
                  </span>
                </h2>
              </div>

              {filteredEvents.map(event => (
                <div key={event.id} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow">
                  <div className="flex">
                    <img
                      src={event.image}
                      alt={event.title}
                      className="w-32 h-32 object-cover"
                    />
                    <div className="flex-1 p-4">
                      <div className="flex items-start justify-between">
                        <div>
                          <h3 className="font-bold text-gray-800 mb-1">{event.title}</h3>
                          <div className="flex items-center text-sm text-gray-600 space-x-3">
                            <span className="flex items-center">
                              <Calendar className="w-4 h-4 mr-1" />
                              {event.date}
                            </span>
                            <span className="flex items-center">
                              <MapPin className="w-4 h-4 mr-1" />
                              {event.location}
                            </span>
                          </div>
                        </div>
                        <button className="p-2 hover:bg-gray-100 rounded-full">
                          <Heart className="w-5 h-5 text-gray-400" />
                        </button>
                      </div>
                      <div className="flex items-center justify-between mt-3">
                        <div className="flex gap-2">
                          {event.tags.map(tag => {
                            const filter = filters.find(f => f.id === tag);
                            const Icon = filter?.icon;
                            return Icon && (
                              <div key={tag} className="bg-gray-100 p-1.5 rounded-full">
                                <Icon className="w-3.5 h-3.5 text-gray-600" />
                              </div>
                            );
                          })}
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="text-sm text-gray-500">{event.distance}</span>
                          <span className="text-sm font-semibold text-green-600">{event.price}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          /* 決める！モード */
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-gray-800 mb-2">今日はどこ行く？</h2>
              <p className="text-gray-600">候補を比べて、家族で決めよう！</p>
            </div>

            <div className="relative">
              <div className="overflow-x-auto pb-4">
                <div className="flex gap-6 px-4">
                  {filteredEvents.map(event => (
                    <div key={event.id} className="flex-shrink-0 w-80">
                      <div className="bg-white rounded-2xl shadow-xl overflow-hidden hover:scale-105 transition-transform">
                        <img
                          src={event.image}
                          alt={event.title}
                          className="w-full h-64 object-cover"
                        />
                        <div className="p-6">
                          <h3 className="text-2xl font-bold text-gray-800 mb-3">{event.title}</h3>
                          <div className="space-y-2 mb-4">
                            <div className="flex items-center text-gray-600">
                              <Calendar className="w-5 h-5 mr-2" />
                              <span>{event.date}</span>
                            </div>
                            <div className="flex items-center text-gray-600">
                              <MapPin className="w-5 h-5 mr-2" />
                              <span>{event.location} ({event.distance})</span>
                            </div>
                          </div>
                          <div className="flex gap-2 mb-4">
                            {event.tags.map(tag => {
                              const filter = filters.find(f => f.id === tag);
                              return filter && (
                                <span key={tag} className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm">
                                  {filter.label}
                                </span>
                              );
                            })}
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-2xl font-bold text-green-600">{event.price}</span>
                            <button className="bg-blue-600 text-white px-6 py-3 rounded-full font-medium hover:bg-blue-700 transition-colors">
                              これに決定！
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t mt-12">
        <div className="max-w-7xl mx-auto px-4 py-8 text-center text-sm text-gray-600">
          <p className="mb-2">山形県のイベント情報をAIで自動収集・配信</p>
          <p className="text-xs text-gray-500">広告なし、クリーンなローカル情報体験</p>
        </div>
      </footer>
    </div>
  );
};

export default CocoikuApp;
