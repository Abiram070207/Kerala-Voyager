
"use client";

import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { getKeralaTravelNews } from '@/ai/flows/ai-news-fetcher';
import { motion } from 'framer-motion';
import { Newspaper, Calendar, Globe } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';

type NewsArticle = {
  title: string;
  summary: string;
  source: string;
  publishedDate: string;
};

export default function NewsPage() {
  const [articles, setArticles] = useState<NewsArticle[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchNews = async () => {
      setIsLoading(true);
      try {
        const response = await getKeralaTravelNews();
        // Sort articles by date, most recent first
        const sortedArticles = response.articles.sort(
            (a, b) => new Date(b.publishedDate).getTime() - new Date(a.publishedDate).getTime()
        );
        setArticles(sortedArticles);
      } catch (err) {
        setError('Failed to fetch news. Please try again later.');
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };
    fetchNews();
  }, []);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <div className="p-4 md:p-8">
      <Card className="mb-8 bg-card/80 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="font-headline text-3xl">Kerala Travel News</CardTitle>
          <CardDescription>
            The latest news, updates, and events for tourists in Kerala, powered by AI.
          </CardDescription>
        </CardHeader>
      </Card>

      {isLoading && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {[...Array(4)].map((_, i) => (
            <Card key={i}>
              <CardHeader>
                <Skeleton className="h-6 w-3/4" />
                <Skeleton className="h-4 w-full mt-2" />
              </CardHeader>
              <CardContent>
                <Skeleton className="h-4 w-1/2" />
              </CardContent>
              <CardFooter className="flex gap-4">
                <Skeleton className="h-4 w-1/4" />
                <Skeleton className="h-4 w-1/4" />
              </CardFooter>
            </Card>
          ))}
        </div>
      )}

      {error && (
        <Card className="text-center p-8 border-destructive/50 bg-destructive/10">
          <Newspaper className="mx-auto h-16 w-16 text-destructive mb-4" />
          <h2 className="text-2xl font-headline font-semibold mb-2 text-destructive">{error}</h2>
        </Card>
      )}

      {!isLoading && !error && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {articles.map((article, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="h-full flex flex-col">
                <CardHeader>
                  <CardTitle className="font-headline text-xl">{article.title}</CardTitle>
                </CardHeader>
                <CardContent className="flex-grow">
                  <CardDescription>{article.summary}</CardDescription>
                </CardContent>
                <CardFooter className="text-xs text-muted-foreground flex flex-wrap gap-x-4 gap-y-2">
                    <div className="flex items-center gap-2">
                        <Globe className="h-4 w-4" />
                        <span>{article.source}</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4" />
                        <span>{formatDate(article.publishedDate)}</span>
                    </div>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
