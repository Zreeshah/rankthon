const clients = [
  { name: "MARFOUR Law", domain: "marfrourlaw.com" },
  { name: "Eternal Wigs", domain: "eternalwigs.com" },
  { name: "The Blacksheep", domain: "theblacksheep.community" },
  { name: "Navigent AI", domain: "navigentai.com" },
  { name: "Levantage AI", domain: "levantage.ai" },
  { name: "Pollack Peacebuilding", domain: "pollackpeacebuilding.com" },
  { name: "Entour Brand", domain: "entourbrand.com" },
  { name: "Virteva", domain: "virteva.com" },
  { name: "Nest Content", domain: "nestcontent.com" },
  { name: "Be Cool Refrigeration", domain: "becoolrefrigeration.co.uk" },
  { name: "Aircon Ultra", domain: "airconultra.co.uk" },
  { name: "Bumblez", domain: "bumblez.uk" },
  { name: "Noble Approach", domain: "nobleapproach.co.uk" },
  { name: "CBDfx UK", domain: "cbdfx.co.uk" },
  { name: "CBD.co", domain: "cbd.co" },
  { name: "Agency Hub", domain: "agencyhub.com" },
  { name: "Doctor Nir", domain: "doctornir.com" },
  { name: "One Planet Migration Law", domain: "oneplanetmigrationlaw.com.au" },
  { name: "HM Trial", domain: "hmtrial.com" },
  { name: "Nash Bio", domain: "nashbio.com" },
  { name: "Abraham Watkins", domain: "abrahamwatkins.com" },
  { name: "Holly Day Spa", domain: "hollydayspa.com" },
  { name: "JP Cannon Law Firm", domain: "jpcannonlawfirm.com" },
  { name: "Skillern Firm", domain: "skillernfirm.com" },
  { name: "Hilder Law", domain: "hilderlaw.com" },
  { name: "Stone Crab", domain: "stonecrab.com" },
  { name: "Hot Rod Hardware", domain: "hotrodhardware.com" },
  { name: "Route Three Digital", domain: "routethreedigital.com" },
  { name: "Jansan Hero", domain: "jansanhero.com" },
  { name: "Roomzzz", domain: "roomzzz.com" },
];

const ClientCard = ({ name, domain }: { name: string; domain: string }) => (
  <a
    href={`https://${domain}`}
    target="_blank"
    rel="noopener noreferrer"
    className="group flex h-[60px] min-w-[200px] items-center gap-3 rounded-xl border border-border bg-card/80 px-4 transition-all hover:border-primary/30 hover:bg-card hover:shadow-md"
  >
    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-muted">
      <img
        alt={`${name} logo`}
        loading="lazy"
        decoding="async"
        width={24}
        height={24}
        className="h-6 w-6 object-contain opacity-60 transition-opacity group-hover:opacity-100"
        src={`https://www.google.com/s2/favicons?domain=${domain}&sz=64`}
      />
    </div>
    <div className="min-w-0">
      <p className="truncate text-sm font-semibold text-foreground">{name}</p>
      <p className="truncate text-[11px] text-muted-foreground">{domain}</p>
    </div>
  </a>
);

const ClientBanner = () => {
  // Duplicate for seamless loop
  const allClients = [...clients, ...clients];

  return (
    <section className="overflow-hidden border-b border-border py-10">
      <div className="container mb-6">
        <p className="text-center text-sm font-semibold uppercase tracking-widest text-primary">
          Trusted by Businesses Worldwide
        </p>
      </div>
      <div className="relative">
        {/* Fade edges */}
        <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-20 bg-gradient-to-r from-background to-transparent" />
        <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-20 bg-gradient-to-l from-background to-transparent" />
        <div className="flex animate-scroll items-center gap-5">
          {allClients.map((client, i) => (
            <ClientCard key={`${client.domain}-${i}`} name={client.name} domain={client.domain} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ClientBanner;
