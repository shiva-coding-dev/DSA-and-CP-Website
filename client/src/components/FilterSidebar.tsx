import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { Search, X } from "lucide-react";
import { difficulties, platforms } from "@/lib/dsa-data";

interface FilterSidebarProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  selectedDifficulties: string[];
  onDifficultyChange: (difficulty: string) => void;
  selectedPlatforms: string[];
  onPlatformChange: (platform: string) => void;
  selectedPath: string;
  onPathChange: (path: string) => void;
  onReset: () => void;
}

export function FilterSidebar({
  searchQuery,
  onSearchChange,
  selectedDifficulties,
  onDifficultyChange,
  selectedPlatforms,
  onPlatformChange,
  selectedPath,
  onPathChange,
  onReset,
}: FilterSidebarProps) {
  const [isOpen, setIsOpen] = useState(false);

  const hasActiveFilters =
    searchQuery ||
    selectedDifficulties.length > 0 ||
    selectedPlatforms.length > 0 ||
    selectedPath;

  return (
    <>
      {/* Mobile Toggle Button */}
      <Button
        variant="outline"
        className="md:hidden mb-4 w-full"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? "Hide Filters" : "Show Filters"}
      </Button>

      {/* Sidebar */}
      <Card
        className={`p-6 h-fit sticky top-4 transition-all duration-300 ${
          isOpen ? "block" : "hidden md:block"
        }`}
      >
        <div className="space-y-6">
          {/* Search */}
          <div>
            <Label className="text-sm font-semibold text-slate-900 mb-2 block">
              Search Resources
            </Label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
              <Input
                placeholder="Search by title..."
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                className="pl-10 h-10 border-slate-200"
              />
            </div>
          </div>

          {/* Learning Path */}
          <div>
            <Label className="text-sm font-semibold text-slate-900 mb-3 block">
              Learning Path
            </Label>
            <div className="space-y-2">
              {[
                { id: "", label: "All Paths" },
                { id: "interview", label: "Interview Prep" },
                { id: "competitive", label: "Competitive Programming" },
                { id: "foundation", label: "Foundation Building" },
              ].map((path) => (
                <div key={path.id} className="flex items-center gap-2">
                  <input
                    type="radio"
                    id={`path-${path.id}`}
                    name="path"
                    value={path.id}
                    checked={selectedPath === path.id}
                    onChange={(e) => onPathChange(e.target.value)}
                    className="w-4 h-4 cursor-pointer"
                  />
                  <Label htmlFor={`path-${path.id}`} className="text-sm cursor-pointer">
                    {path.label}
                  </Label>
                </div>
              ))}
            </div>
          </div>

          {/* Difficulty */}
          <div>
            <Label className="text-sm font-semibold text-slate-900 mb-3 block">
              Difficulty Level
            </Label>
            <div className="space-y-2">
              {difficulties.map((difficulty) => (
                <div key={difficulty} className="flex items-center gap-2">
                  <Checkbox
                    id={`difficulty-${difficulty}`}
                    checked={selectedDifficulties.includes(difficulty)}
                    onCheckedChange={() => onDifficultyChange(difficulty)}
                  />
                  <Label htmlFor={`difficulty-${difficulty}`} className="text-sm cursor-pointer">
                    {difficulty}
                  </Label>
                </div>
              ))}
            </div>
          </div>

          {/* Platform */}
          <div>
            <Label className="text-sm font-semibold text-slate-900 mb-3 block">
              Platform
            </Label>
            <div className="space-y-2">
              {platforms.map((platform) => (
                <div key={platform} className="flex items-center gap-2">
                  <Checkbox
                    id={`platform-${platform}`}
                    checked={selectedPlatforms.includes(platform)}
                    onCheckedChange={() => onPlatformChange(platform)}
                  />
                  <Label htmlFor={`platform-${platform}`} className="text-sm cursor-pointer">
                    {platform}
                  </Label>
                </div>
              ))}
            </div>
          </div>

          {/* Reset Button */}
          {hasActiveFilters && (
            <Button
              variant="outline"
              className="w-full text-slate-700 border-slate-300"
              onClick={() => {
                onReset();
                setIsOpen(false);
              }}
            >
              <X className="w-4 h-4 mr-2" />
              Clear Filters
            </Button>
          )}
        </div>
      </Card>
    </>
  );
}
