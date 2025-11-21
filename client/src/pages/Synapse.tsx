import { useState } from "react";
import { motion } from "framer-motion";
import { Brain, Lightbulb, BookOpen, RefreshCw, Star, ArrowRight } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import synapseHero from "@assets/generated_images/glowing_warm_neural_connections_representing_language_learning.png";

export default function Synapse() {
  const [progress, setProgress] = useState(32);

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <div className="p-6 md:p-12 max-w-7xl mx-auto space-y-8">
      <div className="relative rounded-3xl overflow-hidden bg-card border border-border/50 min-h-[200px] md:min-h-[280px] flex items-center">
        <img 
          src={synapseHero} 
          alt="Synapse Background" 
          className="absolute inset-0 w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent" />
        
        <div className="relative z-10 p-8 md:p-12 max-w-2xl">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-primary/20 rounded-lg text-primary">
              <Brain className="w-6 h-6" />
            </div>
            <span className="text-sm font-bold tracking-widest uppercase text-primary">The Synapse</span>
          </div>
          <h1 className="text-3xl md:text-5xl font-serif font-bold mb-4">Strengthen Your Connections</h1>
          <p className="text-lg text-muted-foreground mb-6">
            Daily micro-lessons to expand your vocabulary, master grammar, and build communication confidence.
          </p>
          <div className="flex items-center gap-4">
            <div className="flex-1 max-w-xs">
              <div className="flex justify-between text-sm mb-2">
                <span className="font-medium">Daily Goal</span>
                <span className="text-muted-foreground">3/5 Lessons</span>
              </div>
              <Progress value={60} className="h-2" />
            </div>
          </div>
        </div>
      </div>

      <motion.div 
        variants={container}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {/* Card 1: Word of the Day */}
        <motion.div variants={item} className="md:col-span-2">
          <Card className="h-full bg-gradient-to-br from-card to-card/50 border-border/50 shadow-sm hover:shadow-md transition-all cursor-pointer group">
            <CardContent className="p-8 flex flex-col md:flex-row gap-8 items-start md:items-center">
              <div className="flex-1">
                <Badge variant="outline" className="mb-4 border-primary/20 text-primary bg-primary/5">Word of the Day</Badge>
                <h2 className="text-4xl font-serif font-bold mb-2 group-hover:text-primary transition-colors">Serendipity</h2>
                <p className="text-xl font-serif italic text-muted-foreground mb-4">/ˌser.ənˈdɪp.ə.ti/</p>
                <p className="text-lg leading-relaxed">
                  The occurrence and development of events by chance in a happy or beneficial way. "A fortunate mistake."
                </p>
              </div>
              <div className="w-full md:w-auto flex flex-col gap-3 min-w-[200px]">
                <div className="p-4 rounded-xl bg-secondary/30 border border-secondary">
                  <p className="text-xs font-bold uppercase text-secondary-foreground mb-1">Origin</p>
                  <p className="text-sm">Coined by Horace Walpole in 1754.</p>
                </div>
                <Button className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  Practice Usage <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Card 2: Quick Quiz */}
        <motion.div variants={item}>
          <Card className="h-full bg-primary text-primary-foreground border-none shadow-lg">
            <CardContent className="p-8 flex flex-col justify-between h-full">
              <div>
                <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center mb-6">
                  <Lightbulb className="w-5 h-5" />
                </div>
                <h3 className="text-2xl font-serif font-bold mb-2">Grammar Flash</h3>
                <p className="text-primary-foreground/80 mb-6">
                  Quick check: Which sentence uses the Oxford Comma correctly?
                </p>
              </div>
              <Button variant="secondary" className="w-full bg-white text-primary hover:bg-white/90">
                Start Quiz
              </Button>
            </CardContent>
          </Card>
        </motion.div>

        {/* Card 3: Did You Know */}
        <motion.div variants={item}>
          <Card className="h-full hover:border-primary/50 transition-colors">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-muted-foreground" />
                Did You Know?
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground leading-relaxed mb-4">
                The word "Goodbye" is actually a contraction of the phrase "God be with ye" used in the 16th century.
              </p>
              <Button variant="outline" size="sm" className="w-full">Read More Origins</Button>
            </CardContent>
          </Card>
        </motion.div>

        {/* Card 4: Synonyms */}
        <motion.div variants={item}>
          <Card className="h-full hover:border-primary/50 transition-colors">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <RefreshCw className="w-5 h-5 text-muted-foreground" />
                Synonym Swap
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3 mb-4">
                <div className="flex justify-between items-center p-2 rounded-lg bg-muted/50">
                  <span className="line-through text-muted-foreground">Happy</span>
                  <ArrowRight className="w-4 h-4 text-muted-foreground/50" />
                  <span className="font-medium text-primary">Ecstatic</span>
                </div>
                <div className="flex justify-between items-center p-2 rounded-lg bg-muted/50">
                  <span className="line-through text-muted-foreground">Sad</span>
                  <ArrowRight className="w-4 h-4 text-muted-foreground/50" />
                  <span className="font-medium text-primary">Melancholy</span>
                </div>
              </div>
              <Button variant="outline" size="sm" className="w-full">Expand Vocabulary</Button>
            </CardContent>
          </Card>
        </motion.div>

        {/* Card 5: Achievements */}
        <motion.div variants={item}>
          <Card className="h-full hover:border-primary/50 transition-colors">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Star className="w-5 h-5 text-muted-foreground" />
                Achievements
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-3 gap-2 text-center">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="flex flex-col items-center gap-1">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center ${i === 1 ? 'bg-yellow-100 text-yellow-600' : 'bg-muted text-muted-foreground'}`}>
                      <Star className="w-5 h-5 fill-current" />
                    </div>
                    <span className="text-xs font-medium text-muted-foreground">Level {i}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

      </motion.div>
    </div>
  );
}
