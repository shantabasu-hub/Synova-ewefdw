import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Mic, MessageSquare, Music, Globe, Sparkles, ArrowRight, Brain, Activity } from "lucide-react";
import heroImage from "@assets/generated_images/warm_organic_abstract_shapes_representing_human_voice_and_connection.png";

export default function Welcome() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-blue-50 to-cyan-100 flex flex-col font-sans selection:bg-primary/20">
      {/* Navigation */}
      <nav className="container mx-auto px-6 py-6 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
            <Sparkles className="w-4 h-4 text-primary-foreground" />
          </div>
          <span className="text-xl font-serif font-semibold tracking-tight text-foreground">
            Synova
          </span>
        </div>
        <div className="flex items-center gap-4">
           <Link href="/app">
             <Button variant="ghost" className="font-medium hover:bg-secondary/50">
               Launch App
             </Button>
           </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="flex-1 container mx-auto px-6 pt-12 pb-24 md:pt-24 md:pb-32">
        <div className="grid md:grid-cols-2 gap-12 md:gap-24 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="inline-flex items-center px-3 py-1 rounded-full bg-secondary text-secondary-foreground text-sm font-medium">
                <span className="w-2 h-2 rounded-full bg-primary mr-2 animate-pulse" />
                Restoring Human Connection
              </div>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif font-medium leading-[1.1] text-foreground">
                Your Voice, <br />
                <span className="text-primary italic">Authentically</span> Yours.
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed max-w-xl">
                A fast, expressive communication tool designed to bring warmth, humor, and personality back into conversation.
              </p>
            </div>

            <div className="flex flex-wrap gap-4">
              <Link href="/app">
                <Button size="lg" className="rounded-full h-14 px-8 text-lg shadow-lg shadow-primary/20 hover:shadow-primary/30 transition-all">
                  Get Started <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <Button size="lg" variant="outline" className="rounded-full h-14 px-8 text-lg border-2 hover:bg-secondary/30">
                Learn More
              </Button>
            </div>

            <div className="pt-8 flex items-center gap-8 text-muted-foreground">
              <div className="flex -space-x-4">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="w-10 h-10 rounded-full border-2 border-background bg-muted overflow-hidden flex items-center justify-center">
                    <img 
                      src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${i * 123}&backgroundColor=ffdfbf`}
                      alt="User"
                      className="w-full h-full"
                    />
                  </div>
                ))}
              </div>
              <p className="text-sm font-medium">Trusted by beta testers worldwide</p>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-r from-primary/20 to-secondary/20 rounded-[2rem] blur-3xl -z-10 opacity-70" />
            <div className="relative rounded-[2rem] overflow-hidden shadow-2xl border border-white/20 aspect-[4/5] md:aspect-square">
              <img 
                src={heroImage} 
                alt="Abstract representation of voice and connection" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              <div className="absolute bottom-8 left-8 right-8 text-white">
                <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-4 mb-4 transform transition-transform hover:scale-105 cursor-default">
                  <div className="flex items-center gap-3 mb-2">
                    <MessageSquare className="w-4 h-4 text-primary-foreground" />
                    <span className="text-xs font-medium uppercase tracking-wider opacity-80">Instant Response</span>
                  </div>
                  <p className="font-serif text-lg">"Haha, that's actually hilarious! <span className="inline-block animate-bounce">😂</span>"</p>
                </div>
                <div className="flex gap-2 flex-wrap">
                  <span className="px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-xs border border-white/10">EchoSync™</span>
                  <span className="px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-xs border border-white/10">The Synapse</span>
                  <span className="px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-xs border border-white/10">Sound Effects</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Features Grid */}
        <div className="mt-32 grid md:grid-cols-3 gap-8">
          <Card className="bg-card/50 border-none shadow-sm hover:shadow-md transition-all hover:-translate-y-1 group">
            <CardContent className="p-8 space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                <Mic className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-serif font-semibold">EchoSync™ Personalization</h3>
              <p className="text-muted-foreground leading-relaxed">
                Adjust pitch, tone, and choose natural voices that feel like you. No more robotic speech.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-card/50 border-none shadow-sm hover:shadow-md transition-all hover:-translate-y-1 group">
            <CardContent className="p-8 space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-secondary flex items-center justify-center text-secondary-foreground group-hover:bg-secondary/80 transition-colors">
                <Music className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-serif font-semibold">Expressive Sound Board</h3>
              <p className="text-muted-foreground leading-relaxed">
                Laugh, sigh, or giggle. Use non-verbal cues to convey emotion and humor instantly.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-card/50 border-none shadow-sm hover:shadow-md transition-all hover:-translate-y-1 group">
            <CardContent className="p-8 space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-orange-100 flex items-center justify-center text-orange-600 group-hover:bg-orange-200 transition-colors">
                <Brain className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-serif font-semibold">The Synapse</h3>
              <p className="text-muted-foreground leading-relaxed">
                Expand your vocabulary and confidence with daily micro-lessons and grammar facts.
              </p>
            </CardContent>
          </Card>

           <Card className="bg-card/50 border-none shadow-sm hover:shadow-md transition-all hover:-translate-y-1 group">
            <CardContent className="p-8 space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-blue-100 flex items-center justify-center text-blue-600 group-hover:bg-blue-200 transition-colors">
                <Activity className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-serif font-semibold">LED Wearable</h3>
              <p className="text-muted-foreground leading-relaxed">
                Visual cues on your wearable device to signal intent before you even speak.
              </p>
            </CardContent>
          </Card>

           <Card className="bg-card/50 border-none shadow-sm hover:shadow-md transition-all hover:-translate-y-1 group">
            <CardContent className="p-8 space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-purple-100 flex items-center justify-center text-purple-600 group-hover:bg-purple-200 transition-colors">
                <Globe className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-serif font-semibold">Multi-Language Support</h3>
              <p className="text-muted-foreground leading-relaxed">
                Communicate naturally in the language you are most comfortable with, without barriers.
              </p>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
