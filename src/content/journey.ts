import type { Journey } from '../types/content'

/**
 * LEARNING JOURNEY. Update this every few weeks and bump `updated` when you do.
 * Move items from `currentlyLearning` to `recentlyExplored` as they settle,
 * and tick goals off with `done: true`.
 */
export const journey: Journey = {
  updated: '2026-12-19',
  currentlyLearning: [
    { title: 'SolidWorks', note: '3D CAD for mechanical design' },
    { title: 'MATLAB', note: 'Modelling, analysis and simulation' },
    { title: 'Python', note: 'Robot control, computer vision and RL tooling' },
    { title: 'Arduino and ESP32', note: 'Firmware and microcontroller projects' },
    { title: 'Wolfram Mathematica', note: 'Symbolic and numerical maths' },
  ],
  recentlyExplored: [
    { title: 'Reinforcement learning for locomotion', note: 'Trained SPOT\'s walking gait with PPO on 4,096 parallel robots in MuJoCo MJX + Brax' },
    { title: 'Hand tracking with MediaPipe', note: 'Turned finger counts into robot commands sent over Wi-Fi UDP' },
    { title: 'Domain randomisation', note: 'Randomised servo torque, speed, delay, backlash and friction so the policy tolerates cheap servos' },
  ],
  developing: [
    { title: 'PCB design in Altium Designer', note: 'Schematic, layout, Gerber and BOM' },
    { title: 'Communication protocols', note: 'I²C and beyond' },
  ],
  topicsOfInterest: [
    'Robotics and automation',
    'Legged robots',
    'Reinforcement learning',
    'Computer vision',
    'Embedded systems',
    'Electronics and circuit design',
    'PCB design',
    'PLC and industrial automation',
    'Sensors and instrumentation',
    'Mechanical design and CAD',
    'Control systems',
    'Internet of Things',
  ],
  goals: [
    { title: 'Run SPOT\'s learned walking policy on the real robot', horizon: 'Next' },
    { title: 'Move SPOT to an on-board camera and Raspberry Pi 5, with no laptop', horizon: 'Next' },
    { title: 'Add a music-reactive dance mode to SPOT', horizon: 'Later' },
  ],
}
