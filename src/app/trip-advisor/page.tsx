import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ItineraryGenerator } from '@/components/ItineraryGenerator';
import { BudgetPlanner } from '@/components/BudgetPlanner';

export default function TripAdvisoryPage() {
  return (
    <div className="p-4 md:p-8">
      <Card className="mb-8 bg-card/80 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="font-headline text-3xl">Trip Advisor</CardTitle>
          <CardDescription>
            Your AI-powered tools for planning the perfect Kerala adventure.
          </CardDescription>
        </CardHeader>
      </Card>
      <Tabs defaultValue="itinerary">
        <div className="flex justify-center mb-6">
            <TabsList>
                <TabsTrigger value="itinerary">Detailed Itinerary</TabsTrigger>
                <TabsTrigger value="budget-plan">Quick Budget Plan</TabsTrigger>
            </TabsList>
        </div>
        <TabsContent value="itinerary">
          <Card>
            <CardHeader>
              <CardTitle>AI Itinerary Generator</CardTitle>
              <CardDescription>
                Let our AI craft the perfect Kerala journey for you. Just tell us what you're looking for!
              </CardDescription>
            </CardHeader>
            <CardContent>
                <ItineraryGenerator />
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="budget-plan">
          <Card>
             <CardHeader>
                <CardTitle>AI Budget Planner</CardTitle>
                <CardDescription>
                    Get a personalized travel plan that matches your budget without compromising on the experience.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <BudgetPlanner />
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
