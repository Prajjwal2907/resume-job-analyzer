import Hero from "../components/hero";
import Card from "../components/card";

export default function Home() {
  return (
    <section className="bg-blue-50 py-16 px-6">
      <Hero headline="Welcome to Resume-Job Analyser" subheadline="Analyze your resume and find the best job matches" ctatext="Get Started" ctalink="/login" image="/hero-image.jpg" /> 
      <div className = "text-center text-2xl font-bold text-slate-900">Features</div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-6 mt-8"> 
        <Card title="Resume Analysis" description="AI-powered analysis of your resume against job descriptions." actionText="Learn More" actionLink="/resume-analysis" />
        <Card title="Job Search" description="Find best job matches that match your skills." actionText="Learn More" actionLink="/card2" />
        <Card title="Application Tracking" description="Keep track of jobs that you wish to apply to." actionText="Learn More" actionLink="/card3" />
      </div>
    </section>
  );
}
