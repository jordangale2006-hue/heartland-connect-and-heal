import { SCHEDULING_URL } from "@/lib/booking";
import { Link } from "react-router-dom";
import { Calendar, Clock, ShieldCheck, Award } from "lucide-react";
import { Button } from "@/components/ui/button";
import providerImage from "@/assets/provider-headshot.png";
import angelaImage from "@/assets/angela-woodman.jpeg.asset.json";
import florenceImage from "@/assets/florence-deuel.jpeg.asset.json";

interface ProviderInfo {
  id: "rebecca" | "angela" | "florence";
  name: string;
  credentials: string;
  image: string;
  imageAlt: string;
  /** Slight zoom to crop letterbox bars from the source photo */
  imageZoom?: boolean;
  specialties: string[];
  availability?: string;
  experience?: string;
}

const providers: ProviderInfo[] = [
  {
    id: "rebecca",
    name: "Rebecca Nabosa",
    credentials: "APRN, PMHNP",
    image: providerImage,
    imageAlt: "Rebecca Nabosa, APRN, PMHNP",
    specialties: ["ADHD", "Anxiety", "Depression", "PTSD", "Substance Use"],
    availability: "Typically books within 5–7 days",
    experience: "16+ years experience",
  },
  {
    id: "angela",
    name: "Angela Woodman",
    credentials: "PMHNP-BC",
    image: angelaImage.url,
    imageAlt:
      "Portrait of Angela Woodman, PMHNP-BC, board-certified psychiatric mental health nurse practitioner",
    imageZoom: true,
    specialties: ["Depression", "Anxiety", "ADHD", "Bipolar Disorder"],
    availability: "Typically books within 5–7 days",
  },
  {
    id: "florence",
    name: "Florence Deuel",
    credentials: "PMHNP-BC",
    image: florenceImage.url,
    imageAlt: "Portrait of Florence Deuel, PMHNP-BC, board-certified psychiatric mental health nurse practitioner",
    specialties: ["Psychiatric Evaluation", "Medication Management", "Crisis Care", "Geriatric Psychiatry"],
    availability: "Typically books within 5–7 days",
  },
];

interface Props {
  /** Optional: filter availability tagline by condition slug for context */
  conditionContext?: string;
  heading?: string;
  subheading?: string;
}

const ProviderCards = ({ heading, subheading }: Props) => {

  return (
    <section className="section-padding">
      <div className="container-narrow mx-auto">
        <div className="text-center mb-12">
          <p className="text-accent font-semibold text-sm uppercase tracking-wider mb-2">Your Providers</p>
          <h2 className="font-heading text-3xl sm:text-4xl font-semibold text-foreground mb-4">
            {heading ?? "Meet our board-certified providers"}
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            {subheading ?? "Compassionate virtual psychiatric care. Florence Deuel provides care in Arizona only."}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 md:auto-rows-fr gap-6 max-w-4xl mx-auto">
          {providers.map((p) => (
            <article
              key={p.id}
              className="bg-card rounded-2xl border border-border/50 shadow-sm overflow-hidden flex flex-col hover:shadow-lg transition-shadow"
            >
              <div className="flex gap-4 p-5 sm:p-6">
                {p.imageZoom ? (
                  <div className="w-24 h-28 sm:w-32 sm:h-36 rounded-xl overflow-hidden shrink-0">
                    <img
                      src={p.image}
                      alt={p.imageAlt}
                      width={160}
                      height={200}
                      loading="lazy"
                      className="w-full h-full object-cover scale-[1.1]"
                    />
                  </div>
                ) : (
                  <img
                    src={p.image}
                    alt={p.imageAlt}
                    width={160}
                    height={200}
                    loading="lazy"
                    className="w-24 h-28 sm:w-32 sm:h-36 rounded-xl object-cover shrink-0"
                  />
                )}
                <div className="flex-1 min-w-0">
                  <h3 className="font-heading text-xl font-semibold text-foreground leading-tight">
                    {p.name}
                  </h3>
                  <p className="text-sm text-muted-foreground">{p.credentials}</p>

                  <div className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-accent">
                    <Award className="h-3.5 w-3.5" />
                    Board-Certified PMHNP
                  </div>

                  {p.availability && (
                    <div className="mt-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium">
                      <Clock className="h-3.5 w-3.5" />
                      {p.availability}
                    </div>
                  )}
                  {p.id === "florence" && (
                    <div className="mt-3">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium">
                        Arizona only
                      </span>
                    </div>
                  )}
                </div>
              </div>

              <div className="px-5 sm:px-6 pb-3">
                <p className="text-xs uppercase tracking-wider text-muted-foreground font-semibold mb-2">
                  {p.id === "florence" ? "Areas of Focus" : "Specialties"}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {p.specialties.map((s) => (
                    <span
                      key={s}
                      className="text-xs px-2 py-1 rounded-md bg-secondary text-foreground"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              <div className="px-5 sm:px-6 pb-5 pt-3 mt-auto flex flex-col sm:flex-row gap-2">
                <Button variant="warmCta" className="flex-1" asChild>
                  <a href={SCHEDULING_URL}>
                    <Calendar className="h-4 w-4 mr-1.5" />
                    Book Appointment
                  </a>
                </Button>
                <Button variant="outlineWarm" className="flex-1" asChild>
                  <Link to={`/about#${p.id}`}>Read Bio</Link>
                </Button>
              </div>
            </article>
          ))}
        </div>

        <p className="mt-6 text-center text-xs text-muted-foreground inline-flex items-center justify-center gap-1.5 w-full">
          <ShieldCheck className="h-3.5 w-3.5 text-primary" />
          HIPAA-secure telehealth · Practice serving Arizona and Iowa; Florence Deuel serves Arizona only
        </p>
      </div>
    </section>
  );
};

export default ProviderCards;
