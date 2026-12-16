// Everything personal that is not a project lives here.
export const site = {
  name: 'Hafizhuddin Rasyid',
  shortName: 'Hafizhuddin Rasyid',
  headline: 'I design robot grippers, tactile sensors and the mechanisms and electronics around them.',
  intro:
    'Master’s student in Biomechatronics Engineering at National Taiwan University, in the Robot Medical Mechatronics Lab. Before that, electrical engineering at Universitas Indonesia and four years building underwater and surface robots for competition.',
  person: [
    { label: 'Role', value: 'Robotics / mechatronics hardware engineer' },
    { label: 'Study', value: 'M.S. Biomechatronics, NTU, 2025 to 2027' },
    { label: 'Focus', value: 'Tactile grippers, linkage design, embedded integration' },
    { label: 'Available', value: 'Full time from July 2027' },
    { label: 'Based in', value: 'Taipei, open to Singapore, Indonesia, Taiwan' },
    { label: 'Languages', value: 'English (IELTS 7.0), Indonesian, basic Mandarin' },
  ],
  email: 'hafizhuddinrasyid@gmail.com',
  links: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/hafizhuddinrasyid' },
    { label: 'GitHub', href: 'https://github.com/hafizhuddinr' },
  ],
  // Put the PDF in /public with this name. Links to it appear only once the file exists.
  cv: 'Hafizhuddin_Rasyid_CV.pdf',
  // Hero media: a short silent loop (mp4/webm) or an image, in /public. Leave src empty for a placeholder.
  hero: {
    src: '',
    poster: '',
    alt: '',
    hint: '5–8 s silent loop: the gripper closing on a door handle, or the arm plugging in',
  },
};

// Tools, grouped. Only list what you can talk about in an interview.
export const skills = [
  { group: 'Mechanical design', items: 'Autodesk Inventor, Fusion 360, AutoCAD, linkage and transmission design, FDM printing, laser-cut and machined parts' },
  { group: 'Electronics', items: 'Altium Designer, KiCad, EasyEDA, STM32, ESP32, Arduino, RP2040' },
  { group: 'Robotics software', items: 'ROS 2 Humble, micro-ROS, Python, C, OpenCV, AprilTag, YOLO' },
  { group: 'Platforms', items: 'Kinova Gen3, Techman TM5, Dynamixel, Jetson Orin, Pixhawk, RealSense' },
];

export const publications = [
  {
    title: 'ChromaSense: captured-space pattern design and noise-limited scale selection for vision-based tactile sensors',
    authors: 'N. K. Luthfiah, H. Rasyid, et al.',
    venue: 'Submitted to ICRA 2027',
    project: 'chromasense', // links to the project page if that page is public
    href: '',               // paper link once available
  },
];

// Smaller items shown as a list under the main projects.
export const otherWork = [
  { title: 'STM32G474 motor controller board for maxon ESCON2 Nano drives', meta: 'NTU, 2026, concept stopped when the gripper moved to Dynamixel servos' },
  { title: 'App-controlled automatic fish feeder, mechanical and electrical design', meta: 'Ternakin (IoT engineer), 2023 to 2024' },
  { title: 'Monitoring prototype for distributed antenna systems', meta: 'Telkomsel (intern), 2024' },
  { title: 'Aircraft component inspection and repair', meta: 'GMF AeroAsia (intern), 2024' },
  { title: 'Arduino and electronics teaching, line-follower coaching', meta: 'Freelance trainer, 2020 to now' },
];
