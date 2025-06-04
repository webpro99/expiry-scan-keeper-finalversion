
import React from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";

interface SearchSectionProps {
  searchTerm: string;
  setSearchTerm: (value: string) => void;
  isRTL: boolean;
  searchPlaceholder: string;
}

const SearchSection = ({ searchTerm, setSearchTerm, isRTL, searchPlaceholder }: SearchSectionProps) => {
  return (
    <Card className="border-0 shadow-lg bg-white/60 dark:bg-slate-900/60 backdrop-blur-xl rounded-2xl">
      <CardContent className="p-6">
        <div className="relative max-w-2xl mx-auto">
          <Search className={`absolute top-1/2 transform -translate-y-1/2 text-slate-400 h-5 w-5 ${isRTL ? 'right-4' : 'left-4'}`} />
          <Input
            placeholder={searchPlaceholder}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className={`${isRTL ? 'pr-12 pl-4 text-right' : 'pl-12 pr-4 text-left'} py-4 text-lg rounded-2xl border-0 bg-slate-50/50 dark:bg-slate-800/50 focus:ring-2 focus:ring-blue-500/20 shadow-inner`}
          />
        </div>
      </CardContent>
    </Card>
  );
};

export default SearchSection;
