import { useState, useMemo } from "react";
import { resources, learningPaths } from "@/lib/dsa-data";
import { ResourceCard } from "@/components/ResourceCard";
import { FilterSidebar } from "@/components/FilterSidebar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowRight, BookOpen, Zap, Target } from "lucide-react";

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDifficulties, setSelectedDifficulties] = useState<string[]>([]);
  const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>([]);
  const [selectedPath, setSelectedPath] = useState("");

  // Filter resources based on all criteria
  const filteredResources = useMemo(() => {
    return resources.filter((resource) => {
      const matchesSearch =
        resource.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        resource.description.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesDifficulty =
        selectedDifficulties.length === 0 || selectedDifficulties.includes(resource.difficulty);

      const matchesPlatform =
        selectedPlatforms.length === 0 || selectedPlatforms.includes(resource.platform);

      const matchesPath = !selectedPath || resource.learningPath === selectedPath;

      return matchesSearch && matchesDifficulty && matchesPlatform && matchesPath;
    });
  }, [searchQuery, selectedDifficulties, selectedPlatforms, selectedPath]);

  const handleDifficultyChange = (difficulty: string) => {
    setSelectedDifficulties((prev) =>
      prev.includes(difficulty) ? prev.filter((d) => d !== difficulty) : [...prev, difficulty]
    );
  };

  const handlePlatformChange = (platform: string) => {
    setSelectedPlatforms((prev) =>
      prev.includes(platform) ? prev.filter((p) => p !== platform) : [...prev, platform]
    );
  };

  const handleReset = () => {
    setSearchQuery("");
    setSelectedDifficulties([]);
    setSelectedPlatforms([]);
    setSelectedPath("");
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section
        className="relative py-20 md:py-32 overflow-hidden"
        style={{
          backgroundImage: `url('https://d2xsxph8kpxj0f.cloudfront.net/310519663644731433/kfGfXfVqaShZe7eXmtRk22/dsa-hero-bg-6iYqzgYZ8upSyPcCKKceek.webp')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-white/95 to-white/80"></div>
        <div className="relative container mx-auto px-4">
          <div className="max-w-2xl">
            <h1 className="text-5xl md:text-6xl font-bold text-slate-900 mb-6 leading-tight">
              Master Data Structures & Algorithms
            </h1>
            <p className="text-xl text-slate-700 mb-8 leading-relaxed">
              A comprehensive roadmap to learn DSA through LeetCode and Codeforces. Choose your path,
              follow the structured learning plan, and build the skills to crack interviews or win
              competitive programming contests.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button
                size="lg"
                className="bg-indigo-600 hover:bg-indigo-700 text-white"
                onClick={() => document.getElementById("resources")?.scrollIntoView({ behavior: "smooth" })}
              >
                Explore Resources <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-slate-300 text-slate-700"
              >
                Learn More
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Learning Paths Overview */}
      <section className="py-16 md:py-24 bg-slate-50">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-slate-900 mb-4 text-center">Choose Your Learning Path</h2>
          <p className="text-center text-slate-600 mb-12 max-w-2xl mx-auto">
            Whether you're preparing for interviews, competing in programming contests, or building
            strong fundamentals, we have a structured roadmap for you.
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            {learningPaths.map((path) => (
              <Card key={path.id} className="p-8 hover:shadow-lg transition-shadow">
                <div
                  className={`w-12 h-12 rounded-lg mb-4 flex items-center justify-center ${
                    path.color === "indigo"
                      ? "bg-indigo-100"
                      : path.color === "purple"
                        ? "bg-purple-100"
                        : "bg-amber-100"
                  }`}
                >
                  {path.id === "interview" && (
                    <Target className={`w-6 h-6 ${path.color === "indigo" ? "text-indigo-600" : ""}`} />
                  )}
                  {path.id === "competitive" && (
                    <Zap className={`w-6 h-6 ${path.color === "purple" ? "text-purple-600" : ""}`} />
                  )}
                  {path.id === "foundation" && (
                    <BookOpen className={`w-6 h-6 ${path.color === "amber" ? "text-amber-600" : ""}`} />
                  )}
                </div>
                <h3 className="text-xl font-semibold text-slate-900 mb-2">{path.name}</h3>
                <p className="text-slate-600">{path.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Resources Section */}
      <section id="resources" className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">
            Curated Learning Resources
          </h2>
          <p className="text-slate-600 mb-12">
            {filteredResources.length} resource{filteredResources.length !== 1 ? "s" : ""} found
          </p>

          <div className="grid lg:grid-cols-4 gap-8">
            {/* Sidebar */}
            <div className="lg:col-span-1">
              <FilterSidebar
                searchQuery={searchQuery}
                onSearchChange={setSearchQuery}
                selectedDifficulties={selectedDifficulties}
                onDifficultyChange={handleDifficultyChange}
                selectedPlatforms={selectedPlatforms}
                onPlatformChange={handlePlatformChange}
                selectedPath={selectedPath}
                onPathChange={setSelectedPath}
                onReset={handleReset}
              />
            </div>

            {/* Resources Grid */}
            <div className="lg:col-span-3">
              {filteredResources.length > 0 ? (
                <div className="grid md:grid-cols-2 gap-6">
                  {filteredResources.map((resource) => (
                    <ResourceCard key={resource.id} resource={resource} />
                  ))}
                </div>
              ) : (
                <Card className="p-12 text-center">
                  <BookOpen className="w-12 h-12 text-slate-300 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-slate-900 mb-2">No resources found</h3>
                  <p className="text-slate-600 mb-6">
                    Try adjusting your filters or search query to find what you're looking for.
                  </p>
                  <Button
                    variant="outline"
                    onClick={handleReset}
                    className="border-slate-300 text-slate-700"
                  >
                    Clear Filters
                  </Button>
                </Card>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-indigo-600">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-white mb-4">Ready to Start Your DSA Journey?</h2>
          <p className="text-indigo-100 text-lg mb-8 max-w-2xl mx-auto">
            Choose a resource above and start solving problems today. Consistency is key to mastering
            DSA. Good luck!
          </p>
          <Button
            size="lg"
            className="bg-white text-indigo-600 hover:bg-slate-50"
          >
            Get Started <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </div>
      </section>
    </div>
  );
}
