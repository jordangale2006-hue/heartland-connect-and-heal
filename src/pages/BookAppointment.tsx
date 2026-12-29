import { Phone, Mail, ExternalLink } from "lucide-react";
import SEO from "@/components/SEO";
import InsurancesAccepted from "@/components/InsurancesAccepted";
import { SCHEDULING_URL } from "@/lib/booking";

const BookAppointment = () => (
  <main>
    <SEO
      title="Book Online Psychiatry in Arizona & Iowa"
      description="Book a secure online psychiatry visit in Arizona or Iowa directly through our scheduler. Review state-specific insurance options below."
      path="/book"
    />
    <section className="section-padding">
      <div className="container-narrow mx-auto">
        <iframe
          src={SCHEDULING_URL}
          title="Book Appointment — OptiMantra scheduler"
          className="w-full h-[800px] sm:h-[900px] bg-card rounded-2xl border border-border/50 shadow-sm"
        />
        <div className="mt-4 text-center">
          <a href={SCHEDULING_URL} className="inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground font-medium px-6 py-3 rounded-full hover:bg-primary/90 transition-colors">
            Book Appointment <ExternalLink className="h-4 w-4" />
          </a>
        </div>
        <h1 className="font-heading text-3xl sm:text-4xl font-bold text-foreground mt-12 mb-6">Book Online Psychiatry in Arizona or Iowa</h1>
        <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-card rounded-2xl border border-border/50 p-6">
                <h3 className="font-heading font-semibold text-foreground mb-4">Prefer to Call?</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  We're happy to help you schedule over the phone. Don't hesitate to reach out.
                </p>
                <div className="space-y-3">
                  <a href="tel:+15205955709" className="flex items-center gap-2 text-sm text-primary hover:text-accent transition-colors">
                    <Phone className="h-4 w-4" /> +1 (520) 595-5709
                  </a>
                  <a href="mailto:infor@heartlandmhservices.com" className="flex items-center gap-2 text-sm text-primary hover:text-accent transition-colors">
                    <Mail className="h-4 w-4" /> infor@heartlandmhservices.com
                  </a>
                </div>
              </div>

              <div className="bg-primary/5 rounded-2xl p-6">
                <h3 className="font-heading font-semibold text-foreground mb-3">What to Expect</h3>
                <ul className="space-y-3 text-sm text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="w-5 h-5 rounded-full bg-primary/20 text-primary text-xs flex items-center justify-center shrink-0 mt-0.5 font-semibold">1</span>
                    Select your service and preferred time
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-5 h-5 rounded-full bg-primary/20 text-primary text-xs flex items-center justify-center shrink-0 mt-0.5 font-semibold">2</span>
                    Complete the online booking form
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-5 h-5 rounded-full bg-primary/20 text-primary text-xs flex items-center justify-center shrink-0 mt-0.5 font-semibold">3</span>
                    Receive confirmation and intake forms via email
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-5 h-5 rounded-full bg-primary/20 text-primary text-xs flex items-center justify-center shrink-0 mt-0.5 font-semibold">4</span>
                    Attend your session via secure telehealth
                  </li>
                </ul>
              </div>
        </div>
      </div>
    </section>
    <InsurancesAccepted />
  </main>
);

export default BookAppointment;
