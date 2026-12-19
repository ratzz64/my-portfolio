import type { SkillGroup } from '../types/content'

/**
 * SKILLS, grouped by category. No percentages or star ratings on purpose:
 * let your projects show the depth instead. `note` says where it was used.
 * `icon` must be a name registered in src/lib/icons.ts
 * (code, cpu, zap, bot, wrench, pcb, factory, gauge, cog, brain).
 */
export const skillGroups: SkillGroup[] = [
  {
    id: 'languages',
    title: 'Programming languages',
    icon: 'code',
    items: [{ name: 'C' }, { name: 'C++', note: 'Arduino, ESP32' }, { name: 'Python', note: 'SPOT' }, { name: 'MATLAB' }, { name: 'Assembly' }, { name: 'MySQL' }],
  },
  {
    id: 'embedded',
    title: 'Embedded systems',
    icon: 'cpu',
    items: [
      { name: 'ESP32 / ESP32-S3', note: 'SPOT' },
      { name: 'Arduino' },
      { name: 'ATtiny85' },
      { name: 'I²C', note: 'PCA9685, MPU6050' },
      { name: 'Servo control', note: '12 × MG996R' },
      { name: 'Sensors and actuators' },
    ],
  },
  {
    id: 'electronics',
    title: 'Electronics and PCB',
    icon: 'zap',
    items: [
      { name: 'Altium Designer' },
      { name: 'Schematic capture' },
      { name: 'PCB layout' },
      { name: 'Gerber and BOM outputs' },
      { name: 'Tinkercad Circuits' },
      { name: 'Analog and digital electronics' },
    ],
  },
  {
    id: 'robotics',
    title: 'Robotics and automation',
    icon: 'bot',
    items: [{ name: 'Quadruped robots', note: 'SPOT' }, { name: 'Control systems' }, { name: 'PLC' }, { name: 'Ladder logic' }, { name: 'Industrial automation' }],
  },
  {
    id: 'ai',
    title: 'Robot learning and vision',
    icon: 'brain',
    items: [
      { name: 'Reinforcement learning (PPO)', note: 'SPOT' },
      { name: 'MuJoCo MJX' },
      { name: 'Brax' },
      { name: 'MediaPipe hand tracking', note: 'SPOT' },
      { name: 'OpenCV' },
    ],
  },
  {
    id: 'tools',
    title: 'Engineering tools',
    icon: 'wrench',
    items: [{ name: 'Git and GitHub' }, { name: 'Linux' }, { name: 'MATLAB' }, { name: 'Arduino IDE' }, { name: '3D printing', note: 'SPOT frame' }],
  },
]
