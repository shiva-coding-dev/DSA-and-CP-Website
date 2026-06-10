import { Resource } from "@/lib/dsa-data";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ExternalLink, BookOpen } from "lucide-react";

interface ResourceCardProps {
  resource: Resource;
}

export function ResourceCard({ resource }: ResourceCardProps) {
  const difficultyColors = {
    Beginner: "bg-emerald-100 text-emerald-800",
    Intermediate: "bg-amber-100 text-amber-800",
    Advanced: "bg-rose-100 text-rose-800",
  };

  const platformColors = {
    LeetCode: "bg-orange-100 text-orange-800",
    Codeforces: "bg-blue-100 text-blue-800",
    Other: "bg-slate-100 text-slate-800",
  };

  const stageLabels = {
    1: "Stage 1: Basics",
    2: "Stage 2: Foundation",
    3: "Stage 3: Intermediate",
    4: "Stage 4: Advanced",
    5: "Stage 5: Expert",
  };

  return (
    <Card className="h-full flex flex-col hover:shadow-lg transition-shadow duration-200 border-slate-200">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1">
            <CardTitle className="text-lg font-semibold text-slate-900">{resource.title}</CardTitle>
            <CardDescription className="text-sm text-slate-600 mt-1">
              {stageLabels[resource.stage]}
            </CardDescription>
          </div>
          {resource.problemCount && (
            <div className="flex items-center gap-1 bg-indigo-50 px-2 py-1 rounded text-sm font-medium text-indigo-700">
              <BookOpen className="w-4 h-4" />
              {resource.problemCount}
            </div>
          )}
        </div>
      </CardHeader>

      <CardContent className="flex-1 flex flex-col gap-4">
        <p className="text-sm text-slate-700 leading-relaxed">{resource.description}</p>

        <div className="flex flex-wrap gap-2">
          <Badge className={difficultyColors[resource.difficulty]}>
            {resource.difficulty}
          </Badge>
          <Badge className={platformColors[resource.platform]}>
            {resource.platform}
          </Badge>
        </div>

        {resource.topics && resource.topics.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {resource.topics.slice(0, 3).map((topic) => (
              <span
                key={topic}
                className="text-xs bg-slate-100 text-slate-700 px-2 py-1 rounded"
              >
                {topic}
              </span>
            ))}
            {resource.topics.length > 3 && (
              <span className="text-xs bg-slate-100 text-slate-700 px-2 py-1 rounded">
                +{resource.topics.length - 3} more
              </span>
            )}
          </div>
        )}

        <Button
          asChild
          className="w-full mt-auto bg-indigo-600 hover:bg-indigo-700 text-white"
        >
          <a href={resource.link} target="_blank" rel="noopener noreferrer">
            <ExternalLink className="w-4 h-4 mr-2" />
            View Resource
          </a>
        </Button>
      </CardContent>
    </Card>
  );
}
