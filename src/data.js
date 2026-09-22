/* ============================================================
   DATA — all portfolio content lives here
   ============================================================ */

export const LINKS = {
  github:    'https://github.com/swayam687',
  linkedin:  'https://www.linkedin.com/in/swayam-jain-826b993a9',
  email:     'swayam1of1@gmail.com',

  // TODO: replace with your real handle
  instagram: 'https://www.instagram.com/swayam_jain3?stkn=aWo5YzBwN2Nhd2do'
};

/* ------------------------------------------------------------
   ABOUT — used by the Notes app window
   ------------------------------------------------------------ */
export const ABOUT = {
  name: 'Swayam Jain',
  tagline: '2nd year B.Tech · Data Science',
  photo: '/assets/profile.jpg',
  bio:
    "Hi, I'm Swayam — a second-year B.Tech student exploring software, data, and the web. I like building things that actually get used: a catalogue site for a family business, a goal-tracking tool, and whatever I learn next.",
  skills: ['Java', 'Python', 'JavaScript', 'SQL', 'DSA', 'Git']
};

/* ------------------------------------------------------------
   PROJECTS
   ------------------------------------------------------------ */
export const PROJECTS = [
  {
    id: 'raincoat',
    label: 'RAINCOAT\nCATALOGUE',
    thumb: '/assets/thumb-raincoat.png',
    x: 22, y: 28,
    size: 'wide',
    title: 'Raincoat Catalogue',
    category: 'Web Development',
    year: '2026',
    role: 'Design & Development',
    type: 'Web Application',
    description:
      "A catalogue website built for my uncle's raincoat and jacket wholesale business — so customers can browse the entire range without needing a printed list. Built from scratch with plain HTML, CSS, and JavaScript, and deployed on Vercel.",
    stack: ['HTML', 'CSS', 'JavaScript'],
    live: 'https://raincoat-website.vercel.app',
    gallery: ['/assets/thumb-raincoat.png']
  },
  {
    id: 'grid',
    label: '9X9\nSUCCESS GRID',
    thumb: '/assets/thumb-grid.png',
    x: 78, y: 62,
    size: 'wide',
    title: '9×9 Success Grid',
    category: 'Productivity Tool',
    year: '2026',
    role: 'Design & Development',
    type: 'Web Application',
    description:
      'A goal-structuring web tool based on the famous 9×9 success-grid method — designed to help users break big goals into 9 pillars, 9 stages, and 81 concrete action points. Built as a single-page app with persistent local storage.',
    stack: ['HTML', 'CSS', 'JavaScript'],
    live: 'https://9x9success-grid.vercel.app',
    gallery: ['/assets/thumb-grid.png']
  },

  /* ---------- PLACEHOLDERS ---------- */
  { id:'p1',  label:'PROJECT 03', x: 58, y: 20, size: 'square',
    title:'Project 03', category:'Coming Soon', year:'2026', role:'—',
    type:'—', description:'This project is currently being built.',
    stack:[], gallery:[] },
  { id:'p2',  label:'PROJECT 04', x: 82, y: 30, size: 'square',
    title:'Project 04', category:'Coming Soon', year:'2026', role:'—',
    type:'—', description:'This project is currently being built.',
    stack:[], gallery:[] },
  { id:'p3',  label:'PROJECT 05', x: 40, y: 18, size: 'square',
    title:'Project 05', category:'Coming Soon', year:'2026', role:'—',
    type:'—', description:'This project is currently being built.',
    stack:[], gallery:[] },
  { id:'p4',  label:'PROJECT 06', x: 14, y: 52, size: 'square',
    title:'Project 06', category:'Coming Soon', year:'2026', role:'—',
    type:'—', description:'This project is currently being built.',
    stack:[], gallery:[] },
  { id:'p5',  label:'PROJECT 07', x: 36, y: 72, size: 'square',
    title:'Project 07', category:'Coming Soon', year:'2026', role:'—',
    type:'—', description:'This project is currently being built.',
    stack:[], gallery:[] },
  { id:'p6',  label:'PROJECT 08', x: 62, y: 78, size: 'square',
    title:'Project 08', category:'Coming Soon', year:'2026', role:'—',
    type:'—', description:'This project is currently being built.',
    stack:[], gallery:[] },
  { id:'p7',  label:'PROJECT 09', x: 88, y: 74, size: 'square',
    title:'Project 09', category:'Coming Soon', year:'2026', role:'—',
    type:'—', description:'This project is currently being built.',
    stack:[], gallery:[] },
  { id:'p8',  label:'PROJECT 10', x: 30, y: 46, size: 'square',
    title:'Project 10', category:'Coming Soon', year:'2026', role:'—',
    type:'—', description:'This project is currently being built.',
    stack:[], gallery:[] },
  { id:'p9',  label:'PROJECT 11', x: 50, y: 56, size: 'square',
    title:'Project 11', category:'Coming Soon', year:'2026', role:'—',
    type:'—', description:'This project is currently being built.',
    stack:[], gallery:[] },
  { id:'p10', label:'PROJECT 12', x: 70, y: 44, size: 'square',
    title:'Project 12', category:'Coming Soon', year:'2026', role:'—',
    type:'—', description:'This project is currently being built.',
    stack:[], gallery:[] },
  { id:'p11', label:'PROJECT 13', x: 8,  y: 76, size: 'square',
    title:'Project 13', category:'Coming Soon', year:'2026', role:'—',
    type:'—', description:'This project is currently being built.',
    stack:[], gallery:[] }
];

/* ------------------------------------------------------------
   DOCK APPS
   ------------------------------------------------------------ */
export const DOCK_APPS = [
  { id:'github',    label:'GitHub',    src:'/assets/dock/github.png',    w:40, h:40 },
  { id:'linkedin',  label:'LinkedIn',  src:'/assets/dock/linkedin.png',  w:41, h:40 },
  { id:'mail',      label:'Mail',      src:'/assets/dock/mail.avif',     w:41, h:40 },

  { divider: true },

  { id:'notes',     label:'Notes',     src:'/assets/dock/notes.avif',    w:41, h:40 },
  { id:'gallery',   label:'Gallery',   src:'/assets/dock/gallery.avif',  w:41, h:40 },

  { divider: true },

  { id:'instagram', label:'Instagram', src:'/assets/dock/instagram.avif', w:41, h:40 },
  { id:'mail2',     label:'Retro',     src:'/assets/dock/mail.avif',     w:41, h:40 },

  { divider: true },

  { id:'bin',       label:'Bin',       src:'/assets/dock/bin.avif',      w:35, h:45 }
];

/* ------------------------------------------------------------
   WALLPAPERS — used by the clock right-click menu
   Add files to `public/wallpapers/` with these exact names.
   The first entry is the default and can't be removed.
   ------------------------------------------------------------ */
export const WALLPAPERS = [
  { id: 'anime-ascii', label: 'batman (default)', src: '/assets/background.jpg' },
  { id: 'wp-01',       label: 'Aurora moon',                src: '/wallpapers/wp-01.jpg' },
  { id: 'wp-02',       label: 'YVL',       src: '/wallpapers/wp-02.jpg' },
  { id: 'wp-03',       label: 'Gradient Mesh(vouge)',         src: '/wallpapers/wp-03.jpg' },
  { id: 'wp-04',       label: 'Chainsaw man..',            src: '/wallpapers/wp-04.png' },
  { id: 'wp-05',       label: 'mac',           src: '/wallpapers/wp-05.jpg' },
  { id: 'wp-06',       label: 'CN tower',             src: '/wallpapers/wp-06.jpg' },
  { id: 'wp-07',       label: 'king',          src: '/wallpapers/wp-07.jpg' },
  { id: 'wp-08',       label: 'DIE LIT',          src: '/wallpapers/wp-08.jpg' },
  { id: 'wp-09',       label: 'ICE man',                src: '/wallpapers/wp-09.jpg' }
];

/* ------------------------------------------------------------
   GALLERY APP — photos shown when you click the Gallery
   dock icon at the bottom.
   Put files in public/assets/gallery/ and list them here.
   `caption` is optional (shows as a tooltip on hover).
   ------------------------------------------------------------ */
export const GALLERY_PHOTOS = [
  { src: '/assets/gallery/photo-01.jpg',  },
  { src: '/assets/gallery/photo-02.avif',  },
  { src: '/assets/gallery/photo-03.jpg', span: 2 },  // ← wide   caption: 'Trip with friends',
  { src: '/assets/gallery/photo-04.jpg' },
  { src: '/assets/gallery/photo-05.jpg',  },
  { src: '/assets/gallery/photo-06.jpg',  },  
  { src: '/assets/gallery/photo-07.jpg' },
  { src: '/assets/gallery/photo-08.jpg' },
  { src: '/assets/gallery/photo-09.jpg', },
  { src: '/assets/gallery/photo-10.jpg',  },
  { src: '/assets/gallery/photo-11.jpg', span: 2  }, // ← wide
  { src: '/assets/gallery/photo-12.jpg' },
  { src: '/assets/gallery/photo-13.jpg', span: 2  }, // ← wide
  { src: '/assets/gallery/photo-14.jpg', span: 2 },  // ← wide
  { src: '/assets/gallery/photo-15.jpg' },
  { src: '/assets/gallery/photo-16.jpg' },
  { src: '/assets/gallery/photo-17.jpg' },
  { src: '/assets/gallery/photo-18.jpg' },
  { src: '/assets/gallery/photo-19.jpeg', span: 2 },
  { src: '/assets/gallery/photo-20.jpeg' },
  { src: '/assets/gallery/photo-21.jpeg' },
  { src: '/assets/gallery/photo-22.jpeg', span: 2 },
  { src: '/assets/gallery/photo-23.jpeg', span: 2 },
  { src: '/assets/gallery/photo-24.jpeg' },
  { src: '/assets/gallery/photo-25.jpeg' },
  { src: '/assets/gallery/photo-26.jpeg' },
  { src: '/assets/gallery/photo-27.jpeg', span: 2},
  { src: '/assets/gallery/photo-28.jpeg' },
  { src: '/assets/gallery/photo-29.jpeg', span: 2},
  { src: '/assets/gallery/photo-30.jpeg' },
];

