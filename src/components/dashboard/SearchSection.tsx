
import React, { useState } from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Search, Filter, SortDesc, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

interface SearchSectionProps {
  searchTerm: string;
  setSearchTerm: (value: string) => void;
  isRTL: boolean;
  searchPlaceholder: string;
}

const SearchSection = ({ searchTerm, setSearchTerm, isRTL, searchPlaceholder }: SearchSectionProps) => {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <Card className="border-0 shadow-xl bg-white/90 dark:bg-gray-900/90 backdrop-blur-2xl rounded-3xl overflow-hidden">
      <CardContent className="p-6">
        <div className="max-w-4xl mx-auto">
          {/* Search Header */}
          <div className={`flex items-center justify-between mb-6 ${isRTL ? 'flex-row-reverse' : ''}`}>
            <div className={`flex items-center gap-3 ${isRTL ? 'flex-row-reverse' : ''}`}>
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                <Search className="w-5 h-5 text-white" />
              </div>
              <div className={isRTL ? 'text-right' : 'text-left'}>
                <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                  {isRTL ? 'البحث الذكي' : 'Smart Search'}
                </h2>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {isRTL ? 'اعثر على ما تبحث عنه بسرعة' : 'Find what you\'re looking for quickly'}
                </p>
              </div>
            </div>
            
            <div className={`flex items-center gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
              <Button variant="ghost" size="sm" className="h-10 px-4 rounded-2xl hover:bg-gray-100 dark:hover:bg-gray-800">
                <Filter className="w-4 h-4" />
                {!isRTL && <span className="ml-2 text-sm">Filter</span>}
                {isRTL && <span className="mr-2 text-sm">تصفية</span>}
              </Button>
              <Button variant="ghost" size="sm" className="h-10 px-4 rounded-2xl hover:bg-gray-100 dark:hover:bg-gray-800">
                <SortDesc className="w-4 h-4" />
                {!isRTL && <span className="ml-2 text-sm">Sort</span>}
                {isRTL && <span className="mr-2 text-sm">ترتيب</span>}
              </Button>
            </div>
          </div>

          {/* Search Input */}
          <div className="relative group">
            <div className={`absolute top-1/2 transform -translate-y-1/2 z-10 ${isRTL ? 'right-6' : 'left-6'}`}>
              <div className={`w-10 h-10 rounded-2xl flex items-center justify-center transition-all duration-300 ${
                isFocused 
                  ? 'bg-gradient-to-br from-blue-500 to-purple-600 shadow-lg' 
                  : 'bg-gray-100 dark:bg-gray-800'
              }`}>
                <Search className={`w-5 h-5 transition-colors ${
                  isFocused 
                    ? 'text-white' 
                    : 'text-gray-400 dark:text-gray-500'
                }`} />
              </div>
            </div>
            
            <Input
              placeholder={searchPlaceholder}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setIsFocused(false)}
              className={`${isRTL ? 'pr-20 pl-6 text-right' : 'pl-20 pr-6 text-left'} py-6 text-lg rounded-3xl border-0 bg-gray-50/50 dark:bg-gray-800/50 focus:ring-2 focus:ring-blue-500/20 focus:bg-white dark:focus:bg-gray-900 shadow-inner transition-all duration-300 hover:bg-white dark:hover:bg-gray-800`}
            />
            
            {/* Search suggestions indicator */}
            {searchTerm && (
              <div className={`absolute top-1/2 transform -translate-y-1/2 ${isRTL ? 'left-6' : 'right-6'}`}>
                <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-emerald-400 to-emerald-500 flex items-center justify-center animate-pulse">
                  <Sparkles className="w-4 h-4 text-white" />
                </div>
              </div>
            )}
          </div>

          {/* Quick Filters */}
          <div className={`flex flex-wrap gap-2 mt-4 ${isRTL ? 'justify-end' : 'justify-start'}`}>
            {[
              { label: isRTL ? 'منتهية الصلاحية' : 'Expired', color: 'from-red-500 to-pink-500' },
              { label: isRTL ? 'تنتهي قريباً' : 'Expiring Soon', color: 'from-amber-500 to-orange-500' },
              { label: isRTL ? 'صالحة' : 'Valid', color: 'from-emerald-500 to-green-500' },
              { label: isRTL ? 'الكل' : 'All Products', color: 'from-blue-500 to-purple-500' },
            ].map((filter) => (
              <button
                key={filter.label}
                className={`px-4 py-2 rounded-2xl text-sm font-medium transition-all duration-300 hover:scale-105 active:scale-95 bg-gradient-to-r ${filter.color} text-white shadow-lg hover:shadow-xl opacity-80 hover:opacity-100`}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default SearchSection;
