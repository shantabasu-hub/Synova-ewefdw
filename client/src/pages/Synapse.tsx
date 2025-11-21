import { useState } from "react";
import { motion } from "framer-motion";
import { Brain, Lightbulb, BookOpen, RefreshCw, Star, ArrowRight, X } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { useTranslations } from "@/hooks/use-translations";
import { getWordTranslation } from "@/lib/translations";
import synapseHero from "@assets/generated_images/glowing_warm_neural_connections_representing_language_learning.png";

const WORD_DATA = [
  { word: 'Serendipity', origin: 'Coined by Horace Walpole in 1754, from the Persian fairy tale "The Three Princes of Serendip"', usage: 'It was pure serendipity that we met at the café.' },
  { word: 'Ephemeral', origin: 'From Greek "ephemeros" meaning lasting only a day', usage: 'The beauty of cherry blossoms is ephemeral, lasting only a few weeks.' },
  { word: 'Mellifluous', origin: 'From Latin "mel" (honey) and "fluere" (to flow)', usage: 'Her mellifluous voice captivated the entire audience.' },
];

const SYNONYMS = [
  { old: 'Happy', new: 'Ecstatic', definition: 'Intensely or overwhelmingly happy' },
  { old: 'Sad', new: 'Melancholy', definition: 'Thoughtfully sad or reflective' },
  { old: 'Angry', new: 'Incensed', definition: 'Extremely angry and outraged' },
  { old: 'Tired', new: 'Fatigued', definition: 'Exhausted from physical or mental effort' },
  { old: 'Big', new: 'Colossal', definition: 'Extraordinarily large' },
];

const GRAMMAR_QUESTIONS = [
  {
    question: 'Which sentence uses the Oxford Comma correctly?',
    options: [
      'I like apples, oranges and bananas.',
      'I like apples, oranges, and bananas.',
      'I like, apples oranges, and bananas.',
    ],
    correct: 1,
    explanation: 'The Oxford comma (also called serial comma) is the comma before "and" in a list. Always use it for clarity!'
  },
  {
    question: 'Choose the correct sentence:',
    options: [
      'Their going to the store.',
      'They\'re going to the store.',
      'There going to the store.',
    ],
    correct: 1,
    explanation: 'They\'re is the contraction of "they are". Their is possessive, and there refers to a place.'
  },
  {
    question: 'Which is grammatically correct?',
    options: [
      'She don\'t like pizza.',
      'She doesn\'t like pizza.',
      'She do not like pizza.',
    ],
    correct: 1,
    explanation: 'With third person singular (she, he, it), use "doesn\'t" not "don\'t".'
  },
];

const ORIGINS = [
  'The word "Goodbye" is actually a contraction of "God be with ye" used in the 16th century.',
  'The word "Breakfast" comes from the act of "breaking" your overnight "fast".',
  'The word "Sandwich" comes from the 4th Earl of Sandwich who ate meat between bread while gambling.',
  '"Awkward" comes from the Old Norse word meaning "turned the wrong way".',
  'The word "Nerd" was possibly invented by Dr. Seuss in his 1950 book "If I Ran the Zoo".',
];

export default function Synapse() {
  const { t, language } = useTranslations();
  const [currentWordIdx, setCurrentWordIdx] = useState(0);
  const [openDialog, setOpenDialog] = useState<string | null>(null);
  const [quizAnswers, setQuizAnswers] = useState<number[]>([]);
  const [quizScore, setQuizScore] = useState(0);
  const [currentSynonymIdx, setCurrentSynonymIdx] = useState(0);
  const [achievements, setAchievements] = useState([true, false, false]);
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [quizComplete, setQuizComplete] = useState(false);

  const currentWord = WORD_DATA[currentWordIdx];
  const currentQuestion = GRAMMAR_QUESTIONS[currentQuestionIdx];
  const currentSynonym = SYNONYMS[currentSynonymIdx];

  const handleQuizAnswer = (idx: number) => {
    if (idx === currentQuestion.correct) {
      setQuizScore(quizScore + 1);
    }
    const newAnswers = [...quizAnswers, idx];
    setQuizAnswers(newAnswers);
    
    if (newAnswers.length === GRAMMAR_QUESTIONS.length) {
      setQuizComplete(true);
    } else {
      setTimeout(() => {
        setCurrentQuestionIdx(currentQuestionIdx + 1);
        setSelectedAnswer(null);
      }, 1000);
    }
  };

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
          <h1 className="text-3xl md:text-5xl font-serif font-bold mb-4">{t('synapse.title')}</h1>
          <p className="text-lg text-muted-foreground mb-6">
            {t('synapse.subtitle')}
          </p>
          <div className="flex items-center gap-4">
            <div className="flex-1 max-w-xs">
              <div className="flex justify-between text-sm mb-2">
                <span className="font-medium">{t('synapse.dailyGoal')}</span>
                <span className="text-muted-foreground">3/5 {t('synapse.lessons')}</span>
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
        {/* Word of the Day */}
        <motion.div variants={item} className="md:col-span-2">
          <Card className="h-full bg-gradient-to-br from-card to-card/50 border-border/50 shadow-sm hover:shadow-md transition-all cursor-pointer group">
            <CardContent className="p-8 flex flex-col md:flex-row gap-8 items-start md:items-center">
              <div className="flex-1">
                <Badge variant="outline" className="mb-4 border-primary/20 text-primary bg-primary/5">{t('synapse.wordOfDay')}</Badge>
                <h2 className="text-4xl font-serif font-bold mb-2 group-hover:text-primary transition-colors">{currentWord.word}</h2>
                <p className="text-lg text-muted-foreground mb-4">
                  An interesting word you should know
                </p>
                <p className="text-base leading-relaxed mb-4">
                  {currentWord.word} - a word full of character and meaning
                </p>
              </div>
              <div className="w-full md:w-auto flex flex-col gap-3 min-w-[200px]">
                <Button 
                  variant="outline"
                  onClick={() => setOpenDialog('origin')}
                >
                  {t('synapse.readMoreOrigins')} <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
                <Button 
                  onClick={() => setOpenDialog('usage')}
                  className="group-hover:bg-primary group-hover:text-primary-foreground transition-colors"
                >
                  {t('synapse.practiceUsage')} <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
                <Button 
                  variant="ghost"
                  size="sm"
                  onClick={() => setCurrentWordIdx((currentWordIdx + 1) % WORD_DATA.length)}
                >
                  Next Word →
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Grammar Quiz */}
        <motion.div variants={item}>
          <Card className="h-full bg-primary text-primary-foreground border-none shadow-lg">
            <CardContent className="p-8 flex flex-col justify-between h-full">
              <div>
                <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center mb-6">
                  <Lightbulb className="w-5 h-5" />
                </div>
                <h3 className="text-2xl font-serif font-bold mb-2">{t('synapse.grammarFlash')}</h3>
                <p className="text-primary-foreground/80 mb-6">
                  Test your grammar knowledge with quick, fun questions!
                </p>
              </div>
              <Button 
                variant="secondary" 
                className="w-full bg-white text-primary hover:bg-white/90"
                onClick={() => {
                  setCurrentQuestionIdx(0);
                  setQuizAnswers([]);
                  setQuizScore(0);
                  setQuizComplete(false);
                  setSelectedAnswer(null);
                  setOpenDialog('quiz');
                }}
              >
                Start Quiz
              </Button>
            </CardContent>
          </Card>
        </motion.div>

        {/* Did You Know */}
        <motion.div variants={item}>
          <Card className="h-full hover:border-primary/50 transition-colors">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-muted-foreground" />
                {t('synapse.didYouKnow')}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground leading-relaxed mb-4">
                {ORIGINS[Math.floor(Math.random() * ORIGINS.length)]}
              </p>
              <Button 
                variant="outline" 
                size="sm" 
                className="w-full"
                onClick={() => setOpenDialog('origins')}
              >
                {t('synapse.readMoreOrigins')}
              </Button>
            </CardContent>
          </Card>
        </motion.div>

        {/* Synonym Swap */}
        <motion.div variants={item}>
          <Card className="h-full hover:border-primary/50 transition-colors">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <RefreshCw className="w-5 h-5 text-muted-foreground" />
                {t('synapse.synonymSwap')}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3 mb-4">
                <div className="flex justify-between items-center p-3 rounded-lg bg-muted/50">
                  <span className="line-through text-muted-foreground font-medium">{currentSynonym.old}</span>
                  <ArrowRight className="w-4 h-4 text-muted-foreground/50" />
                  <span className="font-bold text-primary">{currentSynonym.new}</span>
                </div>
                <p className="text-sm text-muted-foreground italic">{currentSynonym.definition}</p>
              </div>
              <Button 
                variant="outline" 
                size="sm" 
                className="w-full"
                onClick={() => setCurrentSynonymIdx((currentSynonymIdx + 1) % SYNONYMS.length)}
              >
                {t('synapse.expandVocabulary')} →
              </Button>
            </CardContent>
          </Card>
        </motion.div>

        {/* Achievements */}
        <motion.div variants={item}>
          <Card className="h-full hover:border-primary/50 transition-colors">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Star className="w-5 h-5 text-muted-foreground" />
                {t('synapse.achievements')}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-3 gap-2 text-center">
                {achievements.map((unlocked, i) => (
                  <div key={i} className="flex flex-col items-center gap-1">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center ${unlocked ? 'bg-yellow-100 text-yellow-600' : 'bg-muted text-muted-foreground opacity-50'}`}>
                      <Star className="w-5 h-5 fill-current" />
                    </div>
                    <span className="text-xs font-medium text-muted-foreground">Level {i + 1}</span>
                  </div>
                ))}
              </div>
              <p className="text-xs text-muted-foreground text-center mt-4">
                Complete lessons to unlock achievements!
              </p>
            </CardContent>
          </Card>
        </motion.div>
      </motion.div>

      {/* Origin Dialog */}
      <Dialog open={openDialog === 'origin'} onOpenChange={(open) => setOpenDialog(open ? 'origin' : null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{currentWord.word} - Origin Story</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <p className="text-base leading-relaxed">{currentWord.origin}</p>
            <p className="text-sm text-muted-foreground italic">
              Learning where words come from helps you remember them better!
            </p>
          </div>
          <DialogFooter>
            <Button onClick={() => setOpenDialog(null)}>Close</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Usage Dialog */}
      <Dialog open={openDialog === 'usage'} onOpenChange={(open) => setOpenDialog(open ? 'usage' : null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Practice Using "{currentWord.word}"</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="bg-muted/50 p-4 rounded-lg">
              <p className="text-sm font-medium text-muted-foreground mb-2">Example:</p>
              <p className="text-base italic font-serif">"{currentWord.usage}"</p>
            </div>
            <p className="text-sm text-muted-foreground">
              Try to use this word in a sentence about something that happened to you by chance!
            </p>
          </div>
          <DialogFooter>
            <Button onClick={() => setOpenDialog(null)}>Got it!</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Quiz Dialog */}
      <Dialog open={openDialog === 'quiz'} onOpenChange={(open) => setOpenDialog(open ? 'quiz' : null)}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>{t('synapse.grammarFlash')}</DialogTitle>
          </DialogHeader>
          
          {!quizComplete ? (
            <div className="space-y-4">
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-medium text-muted-foreground">
                  Question {currentQuestionIdx + 1}/{GRAMMAR_QUESTIONS.length}
                </span>
                <Progress value={(currentQuestionIdx / GRAMMAR_QUESTIONS.length) * 100} className="w-24 h-1" />
              </div>
              
              <h3 className="text-lg font-semibold">{currentQuestion.question}</h3>
              
              <div className="space-y-2">
                {currentQuestion.options.map((option, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      setSelectedAnswer(idx);
                      setTimeout(() => handleQuizAnswer(idx), 300);
                    }}
                    className={`w-full p-3 text-left rounded-lg border-2 transition-all ${
                      selectedAnswer === idx
                        ? idx === currentQuestion.correct
                          ? 'border-green-500 bg-green-50'
                          : 'border-red-500 bg-red-50'
                        : 'border-border hover:border-primary bg-card'
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="space-y-4 text-center py-8">
              <div className="text-5xl font-bold text-primary mb-4">
                {quizScore}/{GRAMMAR_QUESTIONS.length}
              </div>
              <p className="text-xl font-semibold">
                {quizScore === GRAMMAR_QUESTIONS.length ? '🎉 Perfect!' : quizScore >= 2 ? '😊 Great job!' : '💪 Keep practicing!'}
              </p>
              <p className="text-muted-foreground">
                {quizScore === GRAMMAR_QUESTIONS.length 
                  ? 'You\'re a grammar master! 🌟'
                  : `You got ${quizScore} out of ${GRAMMAR_QUESTIONS.length} correct. Try again!`}
              </p>
              <Button 
                onClick={() => {
                  setOpenDialog(null);
                  setCurrentQuestionIdx(0);
                  setQuizAnswers([]);
                  setQuizScore(0);
                  setQuizComplete(false);
                }}
                className="w-full"
              >
                Close Quiz
              </Button>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Origins List Dialog */}
      <Dialog open={openDialog === 'origins'} onOpenChange={(open) => setOpenDialog(open ? 'origins' : null)}>
        <DialogContent className="max-w-2xl max-h-[600px] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Word Origins</DialogTitle>
          </DialogHeader>
          <div className="space-y-3">
            {ORIGINS.map((origin, idx) => (
              <div key={idx} className="p-3 bg-muted/50 rounded-lg">
                <p className="text-sm">{origin}</p>
              </div>
            ))}
          </div>
          <DialogFooter>
            <Button onClick={() => setOpenDialog(null)}>Close</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
