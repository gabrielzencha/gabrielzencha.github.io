// Single source of truth for news. The homepage "Recent Highlights" marquee
// and the News page timeline are both built from this list (newest first).
//
// To add news: put a new entry at the top. Fields:
//   date   : shown in the date chip, e.g. "Dec 2026"
//   icon   : a Font Awesome icon name, e.g. "fa-award" (https://fontawesome.com/icons)
//   tag    : label on the News page; one of Publication, Award, Teaching, Service, Conference, Career
//   title  : short headline
//   text   : one or two sentences (HTML allowed)
//   links  : optional buttons, [{ label: "Paper", href: "..." }]
//   home   : set to false to keep an item off the homepage marquee

window.NEWS = [
  {
    date: "Dec 2026",
    icon: "fa-user-check",
    tag: "Service",
    title: "Reviewer, EACL 2027 SRW",
    text: "Started reviewing for the <strong>EACL 2027 Student Research Workshop</strong>."
  },
  {
    date: "Oct 2026",
    icon: "fa-chalkboard-teacher",
    tag: "Teaching",
    title: "Teaching at DIT, Senegal",
    text: "Taught <em>Explainability and Interpretability of Machine Learning Systems</em> at the <strong>Dakar Institute of Technology</strong> and gave a seminar on data-efficient &amp; resource-constrained AI in Africa.",
    links: [{ label: "Website", href: "https://dit.sn/" }]
  },
  {
    date: "Oct 2026",
    icon: "fa-award",
    tag: "Award",
    title: "EMNLP 2026 Outstanding Reviewer",
    text: "Recognized as an <strong>Outstanding Reviewer</strong> at <strong>EMNLP 2026</strong>.",
    links: [{ label: "Read more", href: "blog/emnlp-2026-outstanding-reviewer.html" }]
  },
  {
    date: "Sep 2026",
    icon: "fa-microphone-lines",
    tag: "Publication",
    title: "AfriVox-v2 at Interspeech 2026",
    text: "<em>AfriVox-v2</em>, a domain-verticalized benchmark for in-the-wild African speech recognition, published at <strong>Interspeech 2026</strong>.",
    links: [
      { label: "DOI", href: "https://doi.org/10.21437/Interspeech.2026-3140" },
      { label: "Data", href: "https://huggingface.co/datasets/intronhealth/afrivox-v2" }
    ]
  },
  {
    date: "2026",
    icon: "fa-file-alt",
    tag: "Publication",
    title: "Fidel in IJDAR · AfriSwitch preprint",
    text: "<em>Fidel</em>, a large-scale Amharic OCR dataset, accepted to <strong>IJDAR</strong>. <em>AfriSwitch</em> preprint released.",
    links: [
      { label: "Fidel DOI", href: "https://doi.org/10.1007/s10032-026-00593-7" },
      { label: "AfriSwitch DOI", href: "https://doi.org/10.48550/arXiv.2608.26434" }
    ]
  },
  {
    date: "Dec 2025",
    icon: "fa-comments",
    tag: "Conference",
    title: "IJCNLP–AACL 2025",
    text: "Gave an oral presentation (main) and two posters (main + Findings) at <strong>IJCNLP–AACL 2025</strong>.",
    links: [
      { label: "Main DOI", href: "https://doi.org/10.18653/v1/2025.ijcnlp-long.190" },
      { label: "Findings DOI", href: "https://doi.org/10.18653/v1/2025.findings-ijcnlp.127" }
    ]
  },
  {
    date: "Oct 2025",
    icon: "fa-eye",
    tag: "Conference",
    title: "ICCV 2025 Workshops",
    text: "Presented <em>TSANet</em> (unified face attack detection) at the <strong>ICCV 2025</strong> workshops in Honolulu, Hawaii.",
    links: [{ label: "DOI", href: "https://doi.org/10.1109/ICCVW69036.2025.00347" }]
  },
  {
    date: "Fall 2025",
    icon: "fa-person-chalkboard",
    tag: "Teaching",
    title: "Guest lecture at CMU",
    text: "Lectured on <em>Time-to-Predict Rare Events</em> in CMU's Machine Learning for Signal Processing course."
  },
  {
    date: "May 2025",
    icon: "fa-briefcase",
    tag: "Career",
    title: "Joined Intron Health",
    text: "Joined <strong>Intron Health</strong> as a Research Scientist working on African speech recognition."
  },
  {
    date: "Apr 2025",
    icon: "fa-scale-balanced",
    tag: "Publication",
    title: "ICLR 2025 Workshop",
    text: "Work on quantifying and mitigating selection bias in LLMs presented at an <strong>ICLR 2025</strong> workshop.",
    links: [{ label: "OpenReview", href: "https://openreview.net/forum?id=pndOF7p9iw" }]
  },
  {
    date: "Dec 2024",
    icon: "fa-tower-broadcast",
    tag: "Conference",
    title: "IEEE Globecom 2024",
    text: "Presented <em>QMOS</em> (LLMs for telecom QA) as an oral at the <strong>IEEE Globecom 2024</strong> workshops.",
    links: [{ label: "DOI", href: "https://doi.org/10.1109/GCWkshp64532.2024.11100592" }]
  }
];
