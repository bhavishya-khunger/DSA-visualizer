import Link from "next/link";
import { problems, ProblemSlug } from "@/algorithms";

export default function Home() {
  const problemList = Object.keys(problems) as ProblemSlug[];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 p-6 md:p-12 font-sans">
      <div className="max-w-4xl mx-auto">
        <header className="mb-12 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-4">
            DSA Visualizer
          </h1>
          <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            Interactive, step-by-step visualizations of popular data structures and algorithms. 
            Select a problem below to see how the algorithm executes in real-time.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {problemList.map((slug) => {
            const problem = problems[slug];
            return (
              <Link 
                key={slug} 
                href={`/problems/${slug}`}
                className="group block bg-white dark:bg-slate-900 rounded-2xl p-6 shadow-sm border border-slate-200 dark:border-slate-800 hover:shadow-md hover:border-indigo-300 dark:hover:border-indigo-700 transition-all duration-200"
              >
                <div className="w-12 h-12 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="5 3 19 12 5 21 5 3"/></svg>
                </div>
                <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-2 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                  {problem.title}
                </h2>
                <p className="text-sm text-slate-500 dark:text-slate-400 line-clamp-3">
                  {problem.description}
                </p>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
