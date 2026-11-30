import Header from "@/app/header";
import CoffeeFeedbackForm from "@/components/coffee-feedback-form";

export default function NelliysCoffeeFeedbackPage() {
  return (
    <div className="min-h-screen bg-zinc-50 font-sans dark:bg-black">
      <Header />
      <div className="p-4 sm:p-6">
        <CoffeeFeedbackForm />
      </div>
    </div>
  );
}
