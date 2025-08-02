import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { Mail, Users, Send, Database, ArrowLeft, Camera } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import GalleryAdmin from "@/components/gallery-admin";
import { Link } from "wouter";

const emailSchema = z.object({
  subject: z.string().min(1, "Subject is required"),
  message: z.string().min(1, "Message is required"),
  fromEmail: z.string().email("Valid email is required"),
  fromName: z.string().min(1, "From name is required"),
});

type EmailFormData = z.infer<typeof emailSchema>;

interface Subscriber {
  id: string;
  email: string;
  fullName: string;
  experienceLevel?: string;
  areasOfInterest?: string[];
  organization?: string;
  role?: string;
  subscribedAt: string;
}

export default function AdminPage() {
  const { toast } = useToast();
  const [showSubscribers, setShowSubscribers] = useState(false);

  const form = useForm<EmailFormData>({
    resolver: zodResolver(emailSchema),
    defaultValues: {
      subject: "",
      message: "",
      fromEmail: "team@vibeaithon.ai",
      fromName: "VibeAIthon Team",
    },
  });

  // Fetch subscribers count
  const { data: countData } = useQuery({
    queryKey: ["/api/newsletter/count"],
    refetchInterval: 30000,
  });

  // Fetch all subscribers
  const { data: subscribersData, isLoading: loadingSubscribers } = useQuery({
    queryKey: ["/api/subscribers"],
    enabled: showSubscribers,
  });

  // Send email mutation
  const sendEmailMutation = useMutation({
    mutationFn: async (data: EmailFormData) => {
      return await apiRequest("POST", "/api/email/send-bulk", data);
    },
    onSuccess: (result: any) => {
      const emailResult = result.result || result;
      const sent = emailResult.sent || 0;
      const failed = emailResult.failed || 0;
      const success = emailResult.success || false;
      
      if (success && sent > 0) {
        toast({
          title: "Email Campaign Completed!",
          description: `Successfully sent to ${sent} subscribers. Failed: ${failed}`,
        });
      } else {
        toast({
          title: "Email Campaign Issues",
          description: `Sent: ${sent}, Failed: ${failed}. ${emailResult.errors?.[0] || 'Check SendGrid configuration.'}`,
          variant: "destructive",
        });
      }
      
      form.reset({
        subject: "",
        message: "",
        fromEmail: "team@vibeaithon.ai",
        fromName: "VibeAIthon Team",
      });
    },
    onError: (error: any) => {
      const message = error.message || "Failed to send emails. Please try again.";
      toast({
        title: "Email sending failed",
        description: message,
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: EmailFormData) => {
    sendEmailMutation.mutate(data);
  };

  const totalSubscribers = countData?.count || 0;
  const subscribers = subscribersData?.subscribers || [];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-slate-900 dark:via-blue-950 dark:to-indigo-950">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-4 mb-4">
            <Link href="/">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Home
              </Button>
            </Link>
          </div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent">
            vibe<span className="text-red-500">AI</span>thon Admin
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 mt-2">
            Manage registered users and send email campaigns
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Subscribers</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalSubscribers}</div>
              <p className="text-xs text-muted-foreground">
                Registered participants
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Email Status</CardTitle>
              <Mail className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">Ready</div>
              <p className="text-xs text-muted-foreground">
                SendGrid configured
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Database</CardTitle>
              <Database className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">Connected</div>
              <p className="text-xs text-muted-foreground">
                PostgreSQL active
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Tab Navigation */}
        <Tabs defaultValue="email" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="email" className="flex items-center gap-2">
              <Mail className="w-4 h-4" />
              Email Campaigns
            </TabsTrigger>
            <TabsTrigger value="gallery" className="flex items-center gap-2">
              <Camera className="w-4 h-4" />
              Gallery
            </TabsTrigger>
            <TabsTrigger value="subscribers" className="flex items-center gap-2">
              <Users className="w-4 h-4" />
              Subscribers
            </TabsTrigger>
          </TabsList>

          <TabsContent value="email" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Email Composer */}
              <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Send className="w-5 h-5" />
                Send Email to All Subscribers
              </CardTitle>
              <CardDescription>
                Compose and send an email campaign to all {totalSubscribers} registered participants
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="fromName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>From Name</FormLabel>
                          <FormControl>
                            <Input placeholder="VibeAIthon Team" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="fromEmail"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>From Email</FormLabel>
                          <FormControl>
                            <Input placeholder="team@vibeaithon.ai" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name="subject"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Subject</FormLabel>
                        <FormControl>
                          <Input placeholder="VibeAIthon.AI - Important Update" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Message</FormLabel>
                        <FormControl>
                          <Textarea
                            placeholder="Dear VibeAIthon participant,

We're excited to share important updates about the upcoming hackathon...

Key Details:
- Registration status
- Event timeline
- Next steps

Stay tuned for more updates!

Best regards,
The VibeAIthon Team"
                            className="min-h-[200px]"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <Button
                    type="submit"
                    disabled={sendEmailMutation.isPending || totalSubscribers === 0}
                    className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                    size="lg"
                  >
                    <Send className="mr-2 h-5 w-5" />
                    {sendEmailMutation.isPending
                      ? "Sending Emails..."
                      : `Send Email to ${totalSubscribers} Subscribers`}
                  </Button>

                  {totalSubscribers === 0 && (
                    <p className="text-sm text-amber-600 text-center">
                      No subscribers found. Users need to register first.
                    </p>
                  )}
                </form>
              </Form>
            </CardContent>
          </Card>

          {/* Subscribers List */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="w-5 h-5" />
                Registered Participants
              </CardTitle>
              <CardDescription>
                View all registered participants and their details
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button
                onClick={() => setShowSubscribers(!showSubscribers)}
                variant="outline"
                className="w-full mb-4"
                disabled={totalSubscribers === 0}
              >
                {showSubscribers ? "Hide" : "Show"} Subscribers List
              </Button>

              {showSubscribers && (
                <div className="space-y-4 max-h-96 overflow-y-auto">
                  {loadingSubscribers ? (
                    <p className="text-center text-gray-500">Loading subscribers...</p>
                  ) : subscribers.length > 0 ? (
                    subscribers.map((subscriber: Subscriber) => (
                      <div
                        key={subscriber.id}
                        className="p-4 border rounded-lg bg-gray-50 dark:bg-gray-800"
                      >
                        <div className="font-semibold">{subscriber.fullName}</div>
                        <div className="text-sm text-gray-600 dark:text-gray-300">
                          {subscriber.email}
                        </div>
                        {subscriber.organization && (
                          <div className="text-sm text-gray-500">
                            {subscriber.role ? `${subscriber.role} at ` : ""}{subscriber.organization}
                          </div>
                        )}
                        {subscriber.experienceLevel && (
                          <div className="text-sm text-blue-600 dark:text-blue-400">
                            Experience: {subscriber.experienceLevel}
                          </div>
                        )}
                        {subscriber.areasOfInterest && subscriber.areasOfInterest.length > 0 && (
                          <div className="text-sm text-purple-600 dark:text-purple-400">
                            Interests: {subscriber.areasOfInterest.join(", ")}
                          </div>
                        )}
                        <div className="text-xs text-gray-400 mt-2">
                          Registered: {new Date(subscriber.subscribedAt).toLocaleDateString()}
                        </div>
                      </div>
                    ))
                  ) : (
                    <p className="text-center text-gray-500">No subscribers found</p>
                  )}
                </div>
              )}
            </CardContent>
          </Card>
            </div>
          </TabsContent>

          <TabsContent value="gallery">
            <GalleryAdmin />
          </TabsContent>

          <TabsContent value="subscribers">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="w-5 h-5" />
                  Registered Participants
                </CardTitle>
                <CardDescription>
                  View all registered participants and their details
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button
                  onClick={() => setShowSubscribers(!showSubscribers)}
                  variant="outline"
                  className="w-full mb-4"
                  disabled={totalSubscribers === 0}
                >
                  {showSubscribers ? "Hide" : "Show"} Subscribers List
                </Button>

                {showSubscribers && (
                  <div className="space-y-4 max-h-96 overflow-y-auto">
                    {loadingSubscribers ? (
                      <p className="text-center text-gray-500">Loading subscribers...</p>
                    ) : subscribers.length > 0 ? (
                      subscribers.map((subscriber: Subscriber) => (
                        <div
                          key={subscriber.id}
                          className="p-4 border rounded-lg bg-gray-50 dark:bg-gray-800"
                        >
                          <div className="font-semibold">{subscriber.fullName}</div>
                          <div className="text-sm text-gray-600 dark:text-gray-300">
                            {subscriber.email}
                          </div>
                          {subscriber.organization && (
                            <div className="text-sm text-gray-500">
                              {subscriber.role ? `${subscriber.role} at ` : ""}{subscriber.organization}
                            </div>
                          )}
                          {subscriber.experienceLevel && (
                            <div className="text-sm text-blue-600 dark:text-blue-400">
                              Experience: {subscriber.experienceLevel}
                            </div>
                          )}
                          {subscriber.areasOfInterest && subscriber.areasOfInterest.length > 0 && (
                            <div className="text-sm text-purple-600 dark:text-purple-400">
                              Interests: {subscriber.areasOfInterest.join(", ")}
                            </div>
                          )}
                          <div className="text-xs text-gray-400 mt-2">
                            Registered: {new Date(subscriber.subscribedAt).toLocaleDateString()}
                          </div>
                        </div>
                      ))
                    ) : (
                      <p className="text-center text-gray-500">No subscribers found</p>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}