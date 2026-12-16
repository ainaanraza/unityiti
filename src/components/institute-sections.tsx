import { useLang } from "@/lib/i18n";
import { LogoRow, type LogoKey } from "@/components/logo-marks";
import { Link } from "@tanstack/react-router";
import { useState, type FormEvent, type ReactNode } from "react";
import { ArrowUpRight, ArrowRight, Check, Download, MapPin, Phone, Mail, X, ChevronLeft, ChevronRight, Clock, Youtube, Instagram, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { institute, courses, facilities, amenities, admissionSteps, admissionRules, documents, disclosure, affiliationOrders, infrastructure, electricSupply, instituteRating, trustCertification, managingCommittee, teachingStaff, officeStaff, supportStaff, trustees, parentOrg, vision, mission, courseGroups, godrejCentre, events, fallbackNotices } from "@/content/institute";
const computer = { url: "/media/files/computer-lab.webp" };
const classroom = { url: "/media/files/classroom.webp" };
const workshop = { url: "/media/files/workshop-demo.webp" };
const sewing = { url: "/media/files/sewing-room.webp" };
const beauty = { url: "/media/files/cosmetology-lab.webp" };
const civil = { url: "/media/files/civil-model.webp" };
const campus = { url: "/media/files/campus-corridor.webp" };
const exhibition = { url: "/media/files/sewing-exhibition.webp" };
const rac = { url: "/media/files/rac-training.webp" };
const prospectus = { url: "/media/files/prospectus.pdf" };
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
export function pageHead(title: string, description: string) {
  return {
    meta: [{
      title: `${title} — Unity ITI Lucknow`
    }, {
      name: "description",
      content: description
    }, {
      property: "og:title",
      content: `${title} — Unity ITI Lucknow`
    }, {
      property: "og:description",
      content: description
    }, {
      property: "og:type",
      content: "website"
    }, {
      name: "twitter:card",
      content: "summary_large_image"
    }]
  };
}
export function PageHeading({
  number,
  title,
  logos,
  showLabels = false,
  children
}: {
  number: string;
  title: string;
  logos?: LogoKey[];
  showLabels?: boolean;
  children: ReactNode;
}) {
  const {
    tr,
  } = useLang();
  return <section className="page-heading wrap"><div className="eyebrow"><span>{number}{tr(" / UNITY ITI")}</span><span>{tr("LUCKNOW, INDIA")}</span></div><div className="page-heading-row"><div><h1>{title}<span className="heading-dot">.</span></h1><p>{children}</p></div>{logos && logos.length > 0 && <LogoRow ids={logos} size="md" showLabel={showLabels} className="page-seals" />}</div></section>;
}
export function SectionHeading({
  label,
  title,
  children
}: {
  label: string;
  title: string;
  children?: ReactNode;
}) {
  return <div className="section-heading"><div><p className="eyebrow">{label}</p><h2>{title}</h2></div>{children}</div>;
}
export function AdmissionBand() {
  const {
    tr,
  } = useLang();
  return <section className="admission-band"><div className="wrap"><p className="eyebrow">{tr("SKILL TODAY, LEAD TOMORROW")}</p><div className="band-content"><h2>{tr("Kaushal Se Rozgaar.")}<br />{tr("Bright Future Banayein.")}</h2><div><p>{tr("Admissions open.")}<br />{tr("Aaiye, apne career ke liye sahi course chunein.")}</p><Button asChild className="site-action"><Link to="/admission" hash="application-form">{tr("Start your admission ")}<ArrowUpRight /></Link></Button></div></div></div></section>;
}
const courseImages: Record<string, string> = {
  electrician: "/media/course-electrician-1600.webp",
  "draughtsman-civil": "/media/course-draughtsman-civil-1600.webp",
  "mechanic-rac": rac.url,
  copa: "/media/course-copa-1600.webp",
  "sewing-technology": "/media/course-sewing-technology-1600.webp",
  "basic-cosmetology": "/media/course-basic-cosmetology-1600.webp"
};
const shortName: Record<string, string> = {
  copa: "Computer Operator & Programming Assistant",
  "mechanic-rac": "Refrigeration & Air Conditioning"
};
export function CourseCards({
  preview = false
}: {
  preview?: boolean;
}) {
  const {
    tr,
    bi
  } = useLang();
  const [filter, setFilter] = useState("all");
  const shown = preview ? courses.slice(0, 3) : courses.filter(t => filter === "all" || t.category === filter);
  return <>{!preview && <div className="filter-bar" role="group" aria-label={tr("Filter courses")}>{[{
        id: "all",
        label: "All courses"
      }, {
        id: "engineering",
        label: "Engineering"
      }, {
        id: "non-engineering",
        label: "Non-engineering"
      }].map(f => <Button key={f.id} variant="ghost" className={filter === f.id ? "selected" : ""} aria-pressed={filter === f.id} onClick={() => setFilter(f.id)}>{tr(f.label)}</Button>)}</div>}
    <div className="course-grid">{shown.map((t, i) => <article className="course-card" key={t.slug}><div className="course-photo"><img src={courseImages[t.slug]} alt={`${bi(t.name)} training at Unity ITI`} loading="lazy" /><span className="photo-label">{t.years} {tr(t.years > 1 ? "YEARS" : "YEAR")}{tr(" · NCVT")}</span><span className="course-code">{t.code}</span></div><div className={`course-info tone-${i % 3}`}><div className="course-title"><h3>{shortName[t.slug] ? tr(shortName[t.slug] ?? "") : bi(t.name)}</h3><Link to="/admission" search={{
              course: t.slug
            }} hash="application-form" className="round-link" aria-label={`Ask about ${bi(t.name)}`}><ArrowUpRight /></Link></div><p>{bi(t.summary)}</p><div className="course-meta"><span>{bi(t.seats.value)}</span><span>{bi(t.eligibility)}</span></div>{!preview && <details><summary>{tr("Course details ")}<ArrowRight size={15} /></summary><h4>{tr("What you’ll learn")}</h4><ul>{t.learn.map(l => <li key={bi(l)}>{bi(l)}</li>)}</ul><h4>{tr("Career paths")}</h4><ul>{t.careers.map(c => <li key={bi(c)}>{bi(c)}</li>)}</ul><p>{tr("NCVT code: ")}{t.ncvtCode}{tr(" · Course fees: to be confirmed by the office.")}</p></details>}</div></article>)}</div></>;
}
export function HomeSections() {
  const {
    tr,
    bi
  } = useLang();
  return <><section className="fact-strip"><div className="wrap"><div><strong>1995</strong><span>{tr("ESTABLISHED IN LUCKNOW")}</span></div><div><strong>06</strong><span>{tr("NCVT-APPROVED COURSES")}</span></div><div><strong>30</strong><span>{tr("WORKSHOPS & CLASSROOMS")}</span></div><div><strong>01</strong><span>{tr("LAKSHYA: AAPKA FUTURE")}</span></div></div></section>
    <section className="section wrap"><SectionHeading label={tr("01 / OUR TRADES")} title={tr("Apne liye sahi course chunein.")}><Link className="text-link" to="/courses">{tr("See all six courses ")}<ArrowUpRight /></Link></SectionHeading><CourseCards preview /></section>
    <section className="about-band"><div className="wrap about-layout"><div className="about-image"><img src="/media/hero-front-1920.webp" alt={tr("Unity Private ITI campus in Lucknow")} loading="lazy" /><span className="image-stamp">{tr("IN LUCKNOW.")}<br />{tr("FOR YOUR FUTURE.")}</span></div><div><p className="eyebrow">{tr("02 / QUALITY EDUCATION · SINCE 1995")}</p><h2>{tr("Hunar Seekhein.")}<br />{tr("Aage Badhein.")}</h2><p>{tr("Since 1995, Unity ITI has helped young people turn interest into a real job skill. Yahan workshops mein aap real tools ke saath, experienced instructors ki guidance mein seekhte hain.")}</p><p>{tr("We are affiliated to NCVT, Government of India, and run by the Tauheedul Muslimeen Trust Foundation Society — building a skilled workforce for a strong nation.")}</p><LogoRow ids={["dgt", "iti"]} size="md" showLabel className="section-seal-block" /><Link className="text-link" to="/about">{tr("Get to know Unity ")}<ArrowUpRight /></Link></div></div></section>
    <section className="section wrap"><SectionHeading label={tr("03 / MODERN INFRASTRUCTURE")} title={tr("Dekhna kam. Kaam zyada.")}><Link className="text-link" to="/facilities">{tr("Explore our facilities ")}<ArrowUpRight /></Link></SectionHeading><div className="feature-photo"><img src={workshop.url} alt={tr("Trainees learning through a practical workshop demonstration")} loading="lazy" /><div><span>{tr("REAL TOOLS. REAL PRACTICE.")}</span><h3>{tr("Jahan theory")}<br />{tr("kaam mein badalti hai.")}</h3></div></div><div className="feature-notes"><div><b>{tr("Quality Education")}</b><p>{tr("Industry-oriented training by experienced instructors in Electrical, RAC, Sewing, Cosmetology, COPA & Civil.")}</p></div><div><b>{tr("Modern Infrastructure")}</b><p>{tr("Well-equipped workshops & advanced laboratories jahan har student ko practical practice milti hai.")}</p></div><div><b>{tr("Better Opportunities & Bright Future")}</b><p>{tr("Enhancing skills for better jobs, self-employment, placement assistance & holistic growth.")}</p></div></div></section>
    <section className="gallery-preview"><div className="wrap"><SectionHeading label={tr("04 / LIFE AT UNITY")} title={tr("Seekhein. Banayein. Judhein.")}><Link className="text-link" to="/gallery">{tr("Visit the gallery ")}<ArrowUpRight /></Link></SectionHeading><div className="preview-photos">{[{
            src: computer.url,
            alt: "Computer lab"
          }, {
            src: exhibition.url,
            alt: "Sewing exhibition"
          }, {
            src: civil.url,
            alt: "Civil drafting model"
          }].map(p => <Link to="/gallery" key={p.src}><img src={p.src} alt={tr(p.alt)} loading="lazy" /><span>{tr(p.alt)}<ArrowUpRight /></span></Link>)}</div></div></section>
    <section className="section wrap notice-section"><div><p className="eyebrow">{tr("05 / NOTICE BOARD")}</p><h2>{tr("Unity ki")} <br />{tr("latest updates.")}</h2></div><div>{fallbackNotices.map(n => <article className="notice" key={n.id}><span>{tr("ADMISSIONS")}</span><h3>{bi(n.title)}</h3><p>{bi(n.body)}</p><Link className="text-link" to="/admission">{tr("Admission details ")}<ArrowRight /></Link></article>)}</div></section><AdmissionBand /></>;
}
export function AboutPage() {
  const {
    tr,
    bi
  } = useLang();
  return <><PageHeading number="01" title={tr("About Unity ITI")} logos={["dgt", "skill-india"]}>{tr("Hunar se rozgaar tak — building bright futures in Lucknow since 1995.")}</PageHeading><section className="section wrap about-layout"><img className="editorial-photo" src="/media/hero-front-1920.webp" alt={tr("Unity ITI institute building")} /><div><p className="eyebrow">{tr("OUR STORY / SINCE 1995")}</p><h2>{tr("Seekhein Hunar.")}<br />{tr("Kholein Career Ke Raaste.")}</h2><p>{tr("Unity Pvt. ITI started in 1995 in Husainabad, Lucknow, and got Government (NCVT) approval in 1996. Yahan 1-year aur 2-year ke 6 practical courses karaye jaate hain jahan students real tools ke saath kaam seekhte hain.")}</p><p>{bi(parentOrg.body[0])}</p><p>{bi(parentOrg.body[1])}</p></div></section><section className="purpose-band"><div className="wrap purpose-grid"><div><p className="eyebrow">{tr("OUR VISION")}</p><h2>{bi(vision)}</h2><LogoRow ids={["skill-india"]} size="md" showLabel className="section-seal-block" /></div><div><p className="eyebrow">{tr("OUR MISSION")}</p>{mission.map((m, i) => <p className="numbered-copy" key={bi(m)}><span>0{i + 1}</span>{bi(m)}</p>)}</div></div></section><section className="section wrap"><SectionHeading label={tr("WHY CHOOSE UNITY")} title={tr("Students ke liye best learning environment.")} /><div className="feature-notes"><div><b>{tr("NCVT & Govt. Recognized")}</b><p>{tr("Sabhi 6 courses official NCVT syllabus par based hain — aapka certificate poore India aur abroad mein valid hai.")}</p></div><div><b>{tr("Real Workshop Practice")}</b><p>{tr("Sirf theory nahi — machines, wiring boards, computers aur salon stations par experienced teachers ke saath daily practical.")}</p></div><div><b>{tr("Job & Self-Employment Help")}</b><p>{tr("Industry jobs, apprenticeships, Godrej service-centre training aur apna khud ka kaam start karne ki poori guidance.")}</p></div></div></section><AdmissionBand /></>;
}
export function CoursesPage() {
  const {
    tr,
    bi
  } = useLang();
  return <><PageHeading number="02" title={tr("Apna Course Chunein")} logos={["dgt", "iti", "nielit"]}>{tr("6 NCVT-approved courses (1-year & 2-year) — jahan zyada time workshop mein practical training par diya jaata hai.")}</PageHeading><section className="section wrap"><CourseCards /></section><section className="short-course-band"><div className="wrap"><SectionHeading label={tr("MORE WAYS TO LEARN")} title={tr("Short Courses. Kaam Ke Skills.")}><LogoRow ids={["nielit"]} size="md" showLabel /></SectionHeading><div className="short-course-grid">{courseGroups.map(g => <div key={g.id}><h3>{bi(g.title)}</h3>{g.note && <p>{bi(g.note)}</p>}<ul>{g.courses.map(c => <li key={bi(c.name)}><span>{bi(c.name)}</span><b>{c.months}{tr(" months")}</b></li>)}</ul></div>)}</div><p className="small-copy">{tr("Kaun-se short courses chal rahe hain aur unki fees kya hai, yeh jaanne ke liye office mein call karein.")}</p></div></section><section className="section wrap about-layout"><img className="editorial-photo" src={rac.url} alt={tr("Refrigeration and air conditioning practical training")} /><div><p className="eyebrow">{tr("TRAINING THAT LEADS TO WORK")}</p><h2>{bi(godrejCentre.title)}</h2>{godrejCentre.body.map(p => <p key={bi(p)}>{bi(p)}</p>)}<LogoRow ids={["skill-india"]} size="md" showLabel className="section-seal-block" /><Link className="text-link" to="/contact">{tr("Is course ke baare mein poochein ")}<ArrowUpRight /></Link></div></section><AdmissionBand /></>;
}
const facilityPhotos = [workshop.url, rac.url, computer.url, sewing.url, beauty.url, civil.url];
export function FacilitiesPage() {
  const {
    tr,
    bi
  } = useLang();
  return <><PageHeading number="03" title={tr("Workshops & Facilities")} logos={["iti"]}>{tr("Practical practice ke liye modern labs, real tools aur students ko support karne wala campus.")}</PageHeading><section className="section wrap"><div className="facility-grid">{facilities.map((f, i) => <article key={bi(f.title)}><img src={facilityPhotos[i % facilityPhotos.length]} alt={bi(f.title)} loading="lazy" /><span className="eyebrow">0{i + 1}{tr(" / PRACTICAL LEARNING")}</span><h3>{bi(f.title)}</h3><p>{bi(f.body)}</p></article>)}</div></section><section className="purpose-band"><div className="wrap"><SectionHeading label={tr("BEYOND THE WORKSHOP")} title={tr("A campus jo har step par support kare.")} /><div className="amenities-grid">{amenities.map((a, i) => <div key={bi(a.title)}><span>0{i + 1}</span><h3>{bi(a.title)}</h3><p>{bi(a.body)}</p></div>)}</div></div></section><AdmissionBand /></>;
}
const photos = [{
  src: workshop.url,
  title: "Learning in the workshop",
  category: "Workshops"
}, {
  src: computer.url,
  title: "The computer lab",
  category: "Workshops"
}, {
  src: exhibition.url,
  title: "Sewing exhibition",
  category: "Campus life"
}, {
  src: civil.url,
  title: "Ideas taking shape",
  category: "Projects"
}, {
  src: beauty.url,
  title: "Cosmetology in practice",
  category: "Workshops"
}, {
  src: campus.url,
  title: "A walk through campus",
  category: "Campus life"
}, {
  src: sewing.url,
  title: "Crafting with confidence",
  category: "Workshops"
}, {
  src: classroom.url,
  title: "Inside the classroom",
  category: "Campus life"
}, {
  src: rac.url,
  title: "Refrigeration training",
  category: "Workshops"
}, {
  src: "/media/hero-front-1920.webp",
  title: "Welcome to Unity ITI",
  category: "Campus life"
}];
export function GalleryPage() {
  const {
    tr,
    bi
  } = useLang();
  const [filter, setFilter] = useState("All photos");
  const [active, setActive] = useState<number | null>(null);
  const shown = photos.filter(p => filter === "All photos" || p.category === filter);
  const photo = active === null ? undefined : shown[active];
  return <><PageHeading number="04" title={tr("Life at Unity")}>{tr("Hamari workshops, campus life aur students ke banaye projects ki ek jhalak.")}</PageHeading><section className="section wrap"><div className="filter-bar" role="group" aria-label={tr("Filter gallery")}>{["All photos", "Workshops", "Projects", "Campus life"].map(f => <Button variant="ghost" key={f} className={filter === f ? "selected" : ""} aria-pressed={filter === f} onClick={() => {
          setFilter(f);
          setActive(null);
        }}>{tr(f)}</Button>)}</div><div className="gallery-grid">{shown.map((p, i) => <Button variant="ghost" className="gallery-item" key={p.src} onClick={() => setActive(i)} aria-label={tr(p.title)}><img src={p.src} alt={tr(p.title)} loading="lazy" /><span>{tr(p.title)}<ArrowUpRight /></span></Button>)}</div></section><section className="gallery-preview"><div className="section wrap"><SectionHeading label={tr("TOGETHER AT UNITY")} title={tr("Sirf classroom nahi, ek family.")} /><div className="feature-notes">{events.map(e => <div key={bi(e.title)}><h3>{bi(e.title)}</h3><p>{bi(e.body)}</p></div>)}</div></div></section><Dialog open={active !== null} onOpenChange={v => {
      if (!v) setActive(null);
    }}><DialogContent className="photo-dialog"><DialogTitle>{photo ? tr(photo.title) : ""}</DialogTitle><DialogDescription>{photo ? tr(photo.category) : ""}{tr(" · Unity ITI Lucknow")}</DialogDescription>{photo && <img src={photo.src} alt={tr(photo.title)} />}<div className="lightbox-controls"><Button variant="outline" size="icon" aria-label={tr("Previous photo")} onClick={() => setActive(a => ((a ?? 0) - 1 + shown.length) % shown.length)}><ChevronLeft /></Button><span>{(active ?? 0) + 1} / {shown.length}</span><Button variant="outline" size="icon" aria-label={tr("Next photo")} onClick={() => setActive(a => ((a ?? 0) + 1) % shown.length)}><ChevronRight /></Button></div></DialogContent></Dialog></>;
}
export function AdmissionPage({
  selectedCourse = ""
}: {
  selectedCourse?: string;
}) {
  const {
    tr,
    bi
  } = useLang();
  const [draft, setDraft] = useState(false);
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const body = `Name: ${form.get("name")}\nPhone: ${form.get("phone")}\nEmail: ${form.get("email")}\nCourse: ${form.get("course")}\n\n${form.get("message")}`;
    window.location.href = `mailto:${institute.emailAddress}?subject=${encodeURIComponent("Admission enquiry — Unity ITI")}&body=${encodeURIComponent(body)}`;
    setDraft(true);
  }
  return <><PageHeading number="05" title={tr("Admission Open")} logos={["dgt", "iti"]}>{tr("Admissions open hain. Apna course chunein, hamari team se milein aur apna pehla step lein.")}</PageHeading><section className="section wrap admission-layout"><div><p className="eyebrow">{tr("THE ADMISSION PROCESS")}</p><h2>{tr("Bas 5 easy steps.")}</h2><div className="steps">{admissionSteps.map((s, i) => <article key={bi(s.title)}><span>0{i + 1}</span><div><h3>{bi(s.title)}</h3><p>{bi(s.body)}</p></div></article>)}</div><Button asChild variant="outline" className="site-action"><a href={prospectus.url} target="_blank" rel="noreferrer"><Download />{tr(" Download prospectus")}</a></Button></div><div id="application-form" className="enquiry-form"><p className="eyebrow">{tr("LET’S TALK ABOUT YOUR NEXT STEP")}</p><h3>{tr("Admission enquiry")}</h3><p>{tr("Apne sawaal direct admissions office ko email karein.")}</p><form onSubmit={submit}><label>{tr("Full name")}<input name="name" autoComplete="name" required placeholder={tr("Your full name")} /></label><div className="form-row"><label>{tr("Phone number")}<input type="tel" name="phone" autoComplete="tel" required pattern="[+0-9 ()-]{10,18}" placeholder={tr("Your mobile number")} /></label><label>{tr("Email")}<input type="email" name="email" autoComplete="email" required placeholder={tr("Your email address")} /></label></div><label>{tr("Which course?")}<select name="course" defaultValue={selectedCourse} required><option value="">{tr("Choose a course")}</option>{courses.map(t => <option key={t.slug} value={t.slug}>{bi(t.name)}</option>)}<option value="short-course">{tr("Short-term course")}</option></select></label><label>{tr("Your message")}<textarea name="message" rows={4} placeholder={tr("What would you like to know?")} /></label><Button className="site-action" type="submit">{tr("Open email enquiry ")}<ArrowUpRight /></Button>{draft && <p role="status">{tr("Your email draft is ready. Send it from your email app to complete your enquiry, or email uitioffice@gmail.com directly.")}</p>}</form><a className="text-link" href="tel:+917522826222"><Phone size={16} />{tr(" Prefer to call? +91 75228 26222")}</a></div></section><section className="purpose-band"><div className="wrap admission-layout"><div><p className="eyebrow">{tr("BEFORE YOU VISIT")}</p><h2>{tr("Yeh documents")}<br />{tr("saath laayein.")}</h2></div><ul className="document-list">{documents.map(d => <li key={bi(d)}><Check size={18} />{bi(d)}</li>)}</ul></div></section><section className="section wrap"><SectionHeading label={tr("GOOD TO KNOW")} title={tr("Admission Rules & Guidelines.")} /><div className="rules-list">{admissionRules.map(r => <details key={bi(r.title)}><summary>{bi(r.title)}<ArrowRight size={18} /></summary><p>{bi(r.body)}</p></details>)}</div></section></>;
}
export function DisclosurePage() {
  const {
    tr,
    bi
  } = useLang();
  return <>
    <PageHeading number="06" title={tr("Open & accountable")} logos={["dgt", "skill-india", "iti", "nielit"]} showLabels>{tr("Official information for students, parents and government inspectors.")}</PageHeading>

    <section className="section wrap">
      <SectionHeading label={tr("OFFICIAL INSTITUTE INFORMATION")} title={tr("Mandatory disclosure.")} />
      <dl className="fact-list disclosure-list">{disclosure.map(d => <div key={bi(d.label)}><dt>{bi(d.label)}</dt><dd>{d.fact.pending ? tr("To be confirmed") : bi(d.fact.value)}</dd></div>)}</dl>
      <a className="text-link after-table" href={institute.misVerifyUrl} target="_blank" rel="noreferrer">{tr("Verify on NCVT MIS ")}<ArrowUpRight /></a>
    </section>

    <section className="purpose-band">
      <div className="wrap">
        <SectionHeading label={tr("NCVT AFFILIATION")} title={tr("Courses, units and orders.")}><LogoRow ids={["dgt", "iti"]} size="md" showLabel /></SectionHeading>
        <div className="table-scroll">
          <table>
            <caption>{tr("Affiliation orders for Unity Private ITI")}</caption>
            <thead><tr><th>{tr("Course")}</th><th>{tr("Units")}</th><th>{tr("Shift")}</th><th>{tr("Seats / unit")}</th><th>{tr("Seats")}</th><th>{tr("Affiliation order")}</th></tr></thead>
            <tbody>{affiliationOrders.map(a => <tr key={bi(a.trade)}><th>{bi(a.trade)}</th><td>{a.units}</td><td>{a.shift}</td><td>{a.seatsPerUnit}</td><td>{a.seats}</td><td>{a.order}</td></tr>)}</tbody>
          </table>
        </div>
      </div>
    </section>

    <section className="section wrap">
      <SectionHeading label={tr("TRUST & GRADING")} title={tr("Society registration & ratings.")} />
      <div className="disclosure-split">
        <dl className="fact-list">{trustCertification.map(t => <div key={bi(t.label)}><dt>{bi(t.label)}</dt><dd>{t.value}</dd></div>)}</dl>
        <dl className="fact-list">{instituteRating.map(r => <div key={bi(r.label)}><dt>{bi(r.label)}</dt><dd>{r.value}</dd></div>)}</dl>
      </div>
    </section>

    <section className="short-course-band">
      <div className="wrap">
        <SectionHeading label={tr("MANAGEMENT & PARENT BODY")} title={tr("Managing committee & trustees.")} />
        <div className="people-grid">{managingCommittee.map(p => <div key={p.name}><span>{bi(p.role)}</span><h3>{p.name}</h3>{p.phone && <p className="person-meta">{p.phone}</p>}{p.email && <p className="person-meta">{p.email}</p>}</div>)}</div>
        <details className="wide-details">
          <summary>{tr("Chairman and members of parent body (")}{trustees.length}) <ArrowRight /></summary>
          <div className="table-scroll">
            <table>
              <thead><tr><th>{tr("Name")}</th><th>{tr("Father’s name")}</th><th>{tr("Post held")}</th><th>{tr("Address")}</th><th>{tr("Govt. ID")}</th></tr></thead>
              <tbody>{trustees.map(t => <tr key={t.name}><th>{t.name}</th><td>{t.fatherName}</td><td>{bi(t.role)}</td><td>{t.address}</td><td>{t.govtId}</td></tr>)}</tbody>
            </table>
          </div>
        </details>
      </div>
    </section>

    <section className="section wrap">
      <SectionHeading label={tr("OUR TEAM")} title={tr("Staff information.")} />
      <details className="wide-details" open>
        <summary>{tr("Teaching staff (")}{teachingStaff.length}) <ArrowRight /></summary>
        <div className="table-scroll">
          <table>
            <thead><tr><th>{tr("Name")}</th><th>{tr("Role / course")}</th><th>{tr("Qualification")}</th><th>{tr("Joining date")}</th><th>{tr("Status")}</th></tr></thead>
            <tbody>{teachingStaff.map(p => <tr key={p.name}><th>{p.name}</th><td>{bi(p.role)} · {bi(p.trade)}</td><td>{p.qualification}{p.cti ? ` · ${p.cti}` : ""}</td><td>{p.doj}</td><td>{p.employment}</td></tr>)}</tbody>
          </table>
        </div>
      </details>
      <details className="wide-details">
        <summary>{tr("Office / ministerial staff (")}{officeStaff.length}) <ArrowRight /></summary>
        <div className="table-scroll">
          <table>
            <thead><tr><th>{tr("Name")}</th><th>{tr("Role")}</th><th>{tr("Qualification")}</th><th>{tr("Department")}</th><th>{tr("Joining date")}</th></tr></thead>
            <tbody>{officeStaff.map(p => <tr key={p.name}><th>{p.name}</th><td>{bi(p.role)}</td><td>{p.qualification}</td><td>{bi(p.dept)}</td><td>{p.doj}</td></tr>)}</tbody>
          </table>
        </div>
      </details>
      <details className="wide-details">
        <summary>{tr("Supporting staff (")}{supportStaff.length}) <ArrowRight /></summary>
        <div className="table-scroll">
          <table>
            <thead><tr><th>{tr("Name")}</th><th>{tr("Role")}</th><th>{tr("Joining date")}</th></tr></thead>
            <tbody>{supportStaff.map(p => <tr key={p.name}><th>{p.name}</th><td>{bi(p.role)}</td><td>{p.doj}</td></tr>)}</tbody>
          </table>
        </div>
      </details>
    </section>

    <section className="purpose-band">
      <div className="wrap">
        <SectionHeading label={tr("INFRASTRUCTURE & POWER")} title={tr("Building, workshops & electric supply.")} />
        <div className="disclosure-split">
          <dl className="fact-list">{infrastructure.map(f => <div key={bi(f.label)}><dt>{bi(f.label)}</dt><dd>{f.value}</dd></div>)}</dl>
          <dl className="fact-list">{electricSupply.map(e => <div key={bi(e.label)}><dt>{bi(e.label)}</dt><dd>{e.value}</dd></div>)}</dl>
        </div>
      </div>
    </section>
  </>;
}
const YOUTUBE_CHANNEL_URL = "https://www.youtube.com/channel/UCibkfQW3GQWJYmm8nEvt13g";
const INSTAGRAM_URL = "https://www.instagram.com/unity_iti/";

const youtubeVideos = [
  { id: "S4LBpemroGE", title: "How Does a Water Sensor Work? — Smart Tech Demo", tag: "Practical Demo" },
  { id: "1mxMuQaMA9s", title: "Getting to Know the Parts of a Computer! | Unity ITI", tag: "COPA Lab" },
  { id: "QlgWOFp4vS8", title: "Who’s Controlling the Temperature? Meet the Thermostat!", tag: "RAC Workshop" },
  { id: "7Y2nHJRP8n4", title: "Fridge Not Cooling? Appliance Troubleshooting with Godrej Disha", tag: "Godrej Disha" },
  { id: "KIY5VUAv-94", title: "What Is COPA? — Computer Course Explained", tag: "Courses" },
  { id: "JwtZEY971IM", title: "How Does a DC Motor Actually Work?", tag: "Electrician" },
];

const instaHighlights = [
  { img: workshop.url, title: "Live Workshop Practice & Tool Training", tag: "Reels · @unity_iti" },
  { img: exhibition.url, title: "Kaushal Utsav & Student Exhibitions", tag: "Campus Life · @unity_iti" },
  { img: computer.url, title: "COPA & Computer Lab Sessions", tag: "Students · @unity_iti" },
];

export function SocialPage() {
  const { tr } = useLang();
  return (
    <>
      <PageHeading number="08" title={tr("Social Media")} logos={["skill-india", "iti"]}>
        {tr("Hamare YouTube videos, workshop demos aur Instagram reels & campus updates ek jagah dekhein.")}
      </PageHeading>

      <section className="section wrap">
        <div className="social-channel-grid">
          <article className="social-channel-card is-yt">
            <div className="social-channel-top">
              <span className="social-icon-pill is-yt"><Youtube size={20} aria-hidden="true" /></span>
              <span className="social-handle">{tr("Official YouTube Channel")}</span>
            </div>
            <h3>{tr("Unity ITI YouTube")}</h3>
            <p>{tr("Practical workshop demos, Electrician & RAC concepts, COPA classes, aur Godrej Disha training videos.")}</p>
            <Button asChild className="site-action">
              <a href={YOUTUBE_CHANNEL_URL} target="_blank" rel="noreferrer">
                {tr("Visit YouTube Channel ")}
                <ArrowUpRight />
              </a>
            </Button>
          </article>

          <article className="social-channel-card is-ig">
            <div className="social-channel-top">
              <span className="social-icon-pill is-ig"><Instagram size={20} aria-hidden="true" /></span>
              <span className="social-handle">@unity_iti</span>
            </div>
            <h3>{tr("Unity ITI on Instagram")}</h3>
            <p>{tr("Daily campus reels, Kaushal Utsav highlights, student achievements aur admission updates.")}</p>
            <Button asChild className="site-action is-blue">
              <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer">
                {tr("Open @unity_iti Instagram ")}
                <ArrowUpRight />
              </a>
            </Button>
          </article>
        </div>
      </section>

      <section className="purpose-band">
        <div className="wrap">
          <SectionHeading label={tr("YOUTUBE VIDEOS")} title={tr("Workshops & lessons in action.")}>
            <a className="text-link" href={YOUTUBE_CHANNEL_URL} target="_blank" rel="noreferrer">
              {tr("Watch all on YouTube ")}
              <ArrowUpRight />
            </a>
          </SectionHeading>
          <div className="social-video-grid">
            {youtubeVideos.map((v) => (
              <article className="social-video-card" key={v.id}>
                <div className="social-iframe-wrap">
                  <iframe
                    src={`https://www.youtube-nocookie.com/embed/${v.id}`}
                    title={v.title}
                    loading="lazy"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
                <div className="social-video-body">
                  <span className="social-video-tag">{tr(v.tag)}</span>
                  <h3>{v.title}</h3>
                  <a
                    className="text-link"
                    href={`https://www.youtube.com/watch?v=${v.id}`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {tr("Open on YouTube ")}
                    <ArrowUpRight />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section wrap">
        <SectionHeading label={tr("INSTAGRAM · @UNITY_ITI")} title={tr("Reels & campus moments.")}>
          <a className="text-link" href={INSTAGRAM_URL} target="_blank" rel="noreferrer">
            {tr("Follow @unity_iti ")}
            <ArrowUpRight />
          </a>
        </SectionHeading>
        <div className="social-insta-grid">
          {instaHighlights.map((item) => (
            <a
              key={item.title}
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noreferrer"
              className="social-insta-card"
            >
              <img src={item.img} alt={tr(item.title)} loading="lazy" />
              <div className="social-insta-overlay" />
              <span className="social-insta-play" aria-hidden="true">
                <Play size={18} fill="currentColor" />
              </span>
              <div className="social-insta-foot">
                <span>{tr(item.tag)}</span>
                <b>{tr(item.title)}</b>
              </div>
            </a>
          ))}
        </div>
      </section>

      <AdmissionBand />
    </>
  );
}

export function ContactPage() {
  const {
    tr,
    bi
  } = useLang();
  return <><PageHeading number="07" title={tr("Baat Karein (Contact)")}>{tr("Husainabad mein hamara campus visit karein, ya admissions team se phone/email par connect karein.")}</PageHeading><section className="section wrap contact-layout"><div><div className="contact-block"><MapPin /><div><span className="eyebrow">{tr("FIND US")}</span><h3>{tr("Unity College Campus")}</h3><p>{bi(institute.address)}<br />{bi(institute.landmark)}</p><a className="text-link" href={institute.mapUrl} target="_blank" rel="noreferrer">{tr("Get directions ")}<ArrowUpRight /></a></div></div><div className="contact-block"><Phone /><div><span className="eyebrow">{tr("CALL US")}</span><p><a href="tel:+917522826222">{tr("Admissions: +91 75228 26222")}</a><br /><a href="tel:+917752802281">{tr("Office: +91 77528 02281")}</a></p></div></div><div className="contact-block"><Mail /><div><span className="eyebrow">{tr("EMAIL US")}</span><p><a href={`mailto:${institute.emailAddress}`}>{institute.emailAddress}</a></p></div></div><div className="contact-block"><Clock /><div><span className="eyebrow">{tr("OFFICE HOURS")}</span><p>{bi(institute.hours)}</p></div></div></div><div><img className="contact-photo" src="/media/hero-front-1920.webp" alt={tr("Unity ITI front entrance")} /><iframe className="campus-map" src={institute.mapEmbed} title={tr("Unity ITI campus location in Husainabad, Lucknow")} loading="lazy" referrerPolicy="no-referrer-when-downgrade" /></div></section><AdmissionBand /></>;
}