// Skill map. One entry per skill; `parent` nests a tool under a skill (e.g. Inventor under CAD).
// level: null = not rated yet. Rate with the rubric below and only claim 3+ when `usedIn` points at a project on this site.
// usedIn: project ids (file names in src/content/projects) or a free-text place for things without a page.

export const skillsPage = {
  publish: 'public' as 'draft' | 'public', // 'public' adds the page to the live site and the nav
};

export const rubric = [
  { level: 1, name: 'Aware', text: 'I know what it is for; courses or tutorials only' },
  { level: 2, name: 'Beginner', text: 'Used it with guidance, or in one personal project' },
  { level: 3, name: 'Proficient', text: 'Use it on my own; shipped it in a project or job' },
  { level: 4, name: 'Advanced', text: 'Designed with it across several projects; can teach it' },
  { level: 5, name: 'Expert', text: 'The person others come to for it' },
];

export const disciplines = [
  { id: 'mech', name: 'Mechanical', text: 'Designing and building physical parts, mechanisms and enclosures' },
  { id: 'elec', name: 'Electrical', text: 'Microcontrollers, sensors, actuators, power and wiring' },
  { id: 'soft', name: 'Software', text: 'Robot software, perception and embedded code' },
  { id: 'sys', name: 'Systems', text: 'Integration, platforms, documentation and leading teams' },
] as const;

export type DisciplineId = (typeof disciplines)[number]['id'];
export interface Skill {
  id: string;
  name: string;
  discipline: DisciplineId;
  parent?: string;
  level: number | null;
  usedIn: string[];
  note?: string;
}

export const skills: Skill[] = [
  // Mechanical
  { id: 'cad', name: 'CAD', discipline: 'mech', level: null, usedIn: ['delta-tactile-gripper', 'ugv-autonomous-charging', 'greenhouse-drone', 'amv-ui'] },
  { id: 'inventor', name: 'Autodesk Inventor', discipline: 'mech', parent: 'cad', level: null, usedIn: ['delta-tactile-gripper', 'ugv-autonomous-charging', 'amv-ui'] },
  { id: 'fusion', name: 'Fusion 360', discipline: 'mech', parent: 'cad', level: null, usedIn: [] },
  { id: 'autocad', name: 'AutoCAD', discipline: 'mech', parent: 'cad', level: null, usedIn: ['amv-ui'] },
  { id: 'mechanisms', name: 'Mechanism and linkage design', discipline: 'mech', level: null, usedIn: ['delta-tactile-gripper', 'ugv-autonomous-charging'] },
  { id: 'underactuated', name: 'Underactuated fingers', discipline: 'mech', parent: 'mechanisms', level: null, usedIn: ['delta-tactile-gripper'] },
  { id: 'toolchanger', name: 'Tool-changer style couplings', discipline: 'mech', parent: 'mechanisms', level: null, usedIn: ['ugv-autonomous-charging'] },
  { id: 'enclosures', name: 'Waterproof enclosures', discipline: 'mech', level: null, usedIn: ['amv-ui'] },
  { id: 'fabrication', name: 'Prototyping and fabrication', discipline: 'mech', level: null, usedIn: ['delta-tactile-gripper', 'ugv-autonomous-charging', 'greenhouse-drone', 'amv-ui'] },
  { id: 'fdm', name: 'FDM 3D printing', discipline: 'mech', parent: 'fabrication', level: null, usedIn: ['delta-tactile-gripper', 'ugv-autonomous-charging', 'greenhouse-drone', 'amv-ui'] },
  { id: 'lasercut', name: 'Laser-cut plate parts', discipline: 'mech', parent: 'fabrication', level: null, usedIn: ['delta-tactile-gripper'] },
  { id: 'rigs', name: 'Test rigs and fixtures', discipline: 'mech', level: null, usedIn: ['greenhouse-drone'] },
  { id: 'cooling', name: 'Cooling and airflow', discipline: 'mech', level: null, usedIn: ['ugv-autonomous-charging'] },

  // Electrical
  { id: 'mcu', name: 'Microcontrollers', discipline: 'elec', level: null, usedIn: ['ugv-autonomous-charging', 'delta-tactile-gripper', 'amv-ui'] },
  { id: 'esp32', name: 'ESP32', discipline: 'elec', parent: 'mcu', level: null, usedIn: ['ugv-autonomous-charging'] },
  { id: 'stm32', name: 'STM32', discipline: 'elec', parent: 'mcu', level: null, usedIn: ['Motor controller board (2026)'] },
  { id: 'rp2040', name: 'RP2040', discipline: 'elec', parent: 'mcu', level: null, usedIn: ['delta-tactile-gripper'] },
  { id: 'arduino', name: 'Arduino', discipline: 'elec', parent: 'mcu', level: null, usedIn: ['amv-ui', 'Freelance trainer'] },
  { id: 'pcb', name: 'PCB design', discipline: 'elec', level: null, usedIn: ['delta-tactile-gripper', 'Motor controller board (2026)'] },
  { id: 'kicad', name: 'KiCad', discipline: 'elec', parent: 'pcb', level: null, usedIn: [] },
  { id: 'altium', name: 'Altium Designer', discipline: 'elec', parent: 'pcb', level: null, usedIn: [] },
  { id: 'sensors', name: 'Sensors', discipline: 'elec', level: null, usedIn: ['delta-tactile-gripper', 'ugv-autonomous-charging'] },
  { id: 'force', name: 'Force sensors and load cells', discipline: 'elec', parent: 'sensors', level: null, usedIn: ['delta-tactile-gripper', 'greenhouse-drone'] },
  { id: 'current', name: 'Current sensing', discipline: 'elec', parent: 'sensors', level: null, usedIn: ['ugv-autonomous-charging'] },
  { id: 'actuators', name: 'Actuators', discipline: 'elec', level: null, usedIn: ['delta-tactile-gripper', 'amv-ui'] },
  { id: 'dynamixel', name: 'Dynamixel servos', discipline: 'elec', parent: 'actuators', level: null, usedIn: ['delta-tactile-gripper'] },
  { id: 'thrusters', name: 'Thrusters and ESCs', discipline: 'elec', parent: 'actuators', level: null, usedIn: ['amv-ui'] },
  { id: 'interlock', name: 'Safety interlocks and mains switching', discipline: 'elec', level: null, usedIn: ['ugv-autonomous-charging'] },
  { id: 'wiring', name: 'Wiring and harnessing', discipline: 'elec', level: null, usedIn: ['ugv-autonomous-charging', 'delta-tactile-gripper'] },

  // Software
  { id: 'ros2', name: 'ROS 2', discipline: 'soft', level: null, usedIn: ['delta-tactile-gripper', 'ugv-autonomous-charging', 'greenhouse-drone'] },
  { id: 'microros', name: 'micro-ROS', discipline: 'soft', parent: 'ros2', level: null, usedIn: ['delta-tactile-gripper'] },
  { id: 'python', name: 'Python', discipline: 'soft', level: null, usedIn: ['ugv-autonomous-charging', 'chromasense'] },
  { id: 'cpp', name: 'C / C++ (embedded)', discipline: 'soft', level: null, usedIn: ['ugv-autonomous-charging'] },
  { id: 'vision', name: 'Computer vision', discipline: 'soft', level: null, usedIn: ['ugv-autonomous-charging', 'chromasense'] },
  { id: 'opencv', name: 'OpenCV', discipline: 'soft', parent: 'vision', level: null, usedIn: ['ugv-autonomous-charging', 'chromasense'] },
  { id: 'apriltag', name: 'AprilTag', discipline: 'soft', parent: 'vision', level: null, usedIn: ['ugv-autonomous-charging'] },
  { id: 'yolo', name: 'YOLO and Roboflow', discipline: 'soft', parent: 'vision', level: null, usedIn: ['ugv-autonomous-charging'] },
  { id: 'vio', name: 'Visual-inertial odometry', discipline: 'soft', level: null, usedIn: ['greenhouse-drone'] },
  { id: 'linux', name: 'Linux (Ubuntu)', discipline: 'soft', level: null, usedIn: ['greenhouse-drone', 'delta-tactile-gripper'] },

  // Systems
  { id: 'integration', name: 'Integration and bring-up', discipline: 'sys', level: null, usedIn: ['delta-tactile-gripper', 'ugv-autonomous-charging', 'greenhouse-drone'] },
  { id: 'arms', name: 'Robot arms', discipline: 'sys', level: null, usedIn: ['delta-tactile-gripper', 'ugv-autonomous-charging'] },
  { id: 'tm5', name: 'Techman TM5', discipline: 'sys', parent: 'arms', level: null, usedIn: ['ugv-autonomous-charging'] },
  { id: 'kinova', name: 'Kinova Gen3', discipline: 'sys', parent: 'arms', level: null, usedIn: ['delta-tactile-gripper'] },
  { id: 'jetson', name: 'NVIDIA Jetson', discipline: 'sys', level: null, usedIn: ['delta-tactile-gripper', 'greenhouse-drone', 'chromasense'] },
  { id: 'pixhawk', name: 'Pixhawk and QGroundControl', discipline: 'sys', level: null, usedIn: ['greenhouse-drone'] },
  { id: 'depthcams', name: 'Depth cameras and LiDAR', discipline: 'sys', level: null, usedIn: ['greenhouse-drone', 'delta-tactile-gripper', 'ugv-autonomous-charging'] },
  { id: 'writing', name: 'Technical writing', discipline: 'sys', level: null, usedIn: ['chromasense'] },
  { id: 'leading', name: 'Leading a team', discipline: 'sys', level: null, usedIn: ['amv-ui'] },
  { id: 'teaching', name: 'Teaching', discipline: 'sys', level: null, usedIn: ['Freelance trainer'] },
];
