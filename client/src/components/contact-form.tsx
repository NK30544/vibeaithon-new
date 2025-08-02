import { useState } from "react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Bell } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { insertNewsletterSubscriberSchema, type InsertNewsletterSubscriber } from "@shared/schema";

const areasOfInterest = [
  "Machine Learning",
  "Natural Language Processing",
  "Computer Vision",
  "Robotics",
  "AI Ethics",
  "Deep Learning",
  "Data Science",
  "Generative AI"
];

const experienceLevels = [
  { value: "beginner", label: "Beginner (0-1 years)" },
  { value: "intermediate", label: "Intermediate (2-5 years)" },
  { value: "advanced", label: "Advanced (5+ years)" },
  { value: "expert", label: "Expert/Professional" }
];

const teamSizes = [
  { value: "solo", label: "Solo (Just me)" },
  { value: "2-3", label: "Small team (2-3 people)" },
  { value: "4-5", label: "Medium team (4-5 people)" },
  { value: "6+", label: "Large team (6+ people)" }
];

const hackathonExperience = [
  { value: "none", label: "This will be my first" },
  { value: "1-2", label: "1-2 hackathons" },
  { value: "3-5", label: "3-5 hackathons" },
  { value: "5+", label: "5+ hackathons (I'm a veteran!)" }
];

export default function ContactForm() {
  const [agreed, setAgreed] = useState(false);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const form = useForm<InsertNewsletterSubscriber>({
    resolver: zodResolver(insertNewsletterSubscriberSchema),
    defaultValues: {
      fullName: "",
      email: "",
      experienceLevel: undefined,
      areasOfInterest: [],
      projectIdeas: "",
      phoneNumber: "",
      organization: "",
      role: "",
      githubProfile: "",
      linkedinProfile: "",
      teamSize: undefined,
      previousHackathons: undefined,
    },
  });

  const subscribeMutation = useMutation({
    mutationFn: async (data: InsertNewsletterSubscriber) => {
      return await apiRequest("POST", "/api/newsletter/subscribe", data);
    },
    onSuccess: () => {
      toast({
        title: "Registration Complete!",
        description: "Welcome to VibeAIthon! You'll receive exclusive updates and early access.",
      });
      form.reset();
      setAgreed(false);
      // Invalidate the newsletter count query to update the subscriber count
      queryClient.invalidateQueries({ queryKey: ["/api/newsletter/count"] });
    },
    onError: (error: any) => {
      const message = error.message || "Registration failed. Please try again.";
      toast({
        title: "Registration failed",
        description: message,
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: InsertNewsletterSubscriber) => {
    if (!agreed) {
      toast({
        title: "Agreement required",
        description: "Please agree to receive email updates before subscribing.",
        variant: "destructive",
      });
      return;
    }
    subscribeMutation.mutate(data);
  };

  const handleInterestChange = (interest: string, checked: boolean) => {
    const currentInterests = form.getValues("areasOfInterest");
    if (checked) {
      form.setValue("areasOfInterest", [...currentInterests, interest]);
    } else {
      form.setValue("areasOfInterest", currentInterests.filter(i => i !== interest));
    }
  };

  return (
    <section id="contact" className="py-20 bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
            Register Your Interest
          </h2>
          <p className="text-xl text-gray-600">
            Join the vibe<span className="text-red-500">AI</span>thon community! Complete your registration to secure early access, exclusive updates, and insider information about this revolutionary AI hackathon.
          </p>
        </motion.div>
        
        <motion.div 
          className="bg-white rounded-3xl shadow-2xl p-8 md:p-12"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <FormField
                  control={form.control}
                  name="fullName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-sm font-medium text-gray-700">Full Name</FormLabel>
                      <FormControl>
                        <Input 
                          placeholder="Enter your full name" 
                          className="form-input" 
                          {...field} 
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-sm font-medium text-gray-700">Email Address</FormLabel>
                      <FormControl>
                        <Input 
                          type="email"
                          placeholder="Enter your email" 
                          className="form-input" 
                          {...field} 
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              
              <div className="grid md:grid-cols-2 gap-6">
                <FormField
                  control={form.control}
                  name="phoneNumber"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-sm font-medium text-gray-700">Phone Number (Optional)</FormLabel>
                      <FormControl>
                        <Input 
                          placeholder="Your phone number" 
                          className="form-input" 
                          {...field} 
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="organization"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-sm font-medium text-gray-700">Organization/Company (Optional)</FormLabel>
                      <FormControl>
                        <Input 
                          placeholder="Where do you work/study?" 
                          className="form-input" 
                          {...field} 
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <FormField
                  control={form.control}
                  name="role"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-sm font-medium text-gray-700">Your Role (Optional)</FormLabel>
                      <FormControl>
                        <Input 
                          placeholder="e.g., Software Engineer, Student, Data Scientist" 
                          className="form-input" 
                          {...field} 
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="experienceLevel"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-sm font-medium text-gray-700">Experience Level</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger className="form-input">
                            <SelectValue placeholder="Select your experience level" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {experienceLevels.map((level) => (
                            <SelectItem key={level.value} value={level.value}>
                              {level.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <FormField
                  control={form.control}
                  name="githubProfile"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-sm font-medium text-gray-700">GitHub Profile (Optional)</FormLabel>
                      <FormControl>
                        <Input 
                          placeholder="https://github.com/yourusername" 
                          className="form-input" 
                          {...field} 
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="linkedinProfile"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-sm font-medium text-gray-700">LinkedIn Profile (Optional)</FormLabel>
                      <FormControl>
                        <Input 
                          placeholder="https://linkedin.com/in/yourprofile" 
                          className="form-input" 
                          {...field} 
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <FormField
                  control={form.control}
                  name="teamSize"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-sm font-medium text-gray-700">Preferred Team Size (Optional)</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger className="form-input">
                            <SelectValue placeholder="How do you prefer to work?" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {teamSizes.map((size) => (
                            <SelectItem key={size.value} value={size.value}>
                              {size.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="previousHackathons"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-sm font-medium text-gray-700">Hackathon Experience (Optional)</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger className="form-input">
                            <SelectValue placeholder="How many hackathons have you done?" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {hackathonExperience.map((exp) => (
                            <SelectItem key={exp.value} value={exp.value}>
                              {exp.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              
              <div>
                <FormLabel className="text-sm font-medium text-gray-700 mb-4 block">Areas of Interest</FormLabel>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {areasOfInterest.map((interest) => (
                    <label key={interest} className="flex items-center">
                      <Checkbox
                        onCheckedChange={(checked) => handleInterestChange(interest, checked as boolean)}
                        className="mr-2"
                      />
                      <span className="text-sm text-gray-700">{interest}</span>
                    </label>
                  ))}
                </div>
                {form.formState.errors.areasOfInterest && (
                  <p className="text-sm text-red-500 mt-2">
                    {form.formState.errors.areasOfInterest.message}
                  </p>
                )}
              </div>
              
              <FormField
                control={form.control}
                name="projectIdeas"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-sm font-medium text-gray-700">
                      Tell us about your AI project ideas (Optional)
                    </FormLabel>
                    <FormControl>
                      <Textarea 
                        rows={4}
                        placeholder="Share your innovative AI concepts or what you hope to build..." 
                        className="form-input" 
                        {...field} 
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <div className="flex items-center">
                <Checkbox
                  checked={agreed}
                  onCheckedChange={setAgreed}
                  className="mr-2"
                />
                <label className="text-sm text-gray-600">
                  I agree to receive email updates about VibeAIthon and related AI innovation events
                </label>
              </div>
              
              <Button 
                type="submit" 
                disabled={subscribeMutation.isPending}
                className="w-full btn-gradient text-white py-4 px-8 rounded-xl font-semibold text-lg shadow-lg"
                size="lg"
              >
                <Bell className="mr-2 h-5 w-5" />
                {subscribeMutation.isPending ? "Registering..." : "Complete Registration & Get Notified"}
              </Button>
            </form>
          </Form>
        </motion.div>
      </div>
    </section>
  );
}
